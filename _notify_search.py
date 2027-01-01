"""Announce new public VITA LAB posts after GitHub Pages finishes publishing."""
import json
import os
import re
import subprocess
import time
from html import unescape
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET


SITE = "https://ajeosi.github.io/vita-lab/"
BLOG = SITE + "blog/"
FEED = BLOG + "feed.xml"
HUB = "https://pubsubhubbub.appspot.com/"
NAVER = "https://searchadvisor.naver.com/indexnow"
# Public IndexNow proof, scoped to this project, not a login credential.
KEY = "fc395db806164ceba154a0daa5a8fcf3"
PROOF = SITE + KEY + ".txt"
WORKFLOW = ".github/workflows/notify-search.yml"


def published(posts, menu):
    entry = next((m for m in menu["items"] if m["page"] == "망막 블로그"), None)
    if not entry or entry.get("visible") is False:
        return {}
    result = {}
    for post in posts:
        slug = post["slug"]
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug) or slug in result:
            raise ValueError("Invalid or repeated blog slug")
        result[slug] = post
    return result


def get(url):
    req = Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "VITA-LAB-Publish/1"})
    with urlopen(req, timeout=12) as response:
        if response.status != 200 or response.url != url:
            raise ValueError("Unexpected response from " + url)
        return response.read().decode("utf-8-sig")


def check(ok, message):
    if not ok:
        raise ValueError(message)


def live_urls(posts, target):
    live = published(json.loads(get(SITE + "blog.json")), json.loads(get(SITE + "menu.json")))
    check(all(live.get(s) == p for s, p in posts.items()), "Blog data not live")
    locations = {n.text for n in ET.fromstring(get(SITE + "sitemap.xml")).findall("{*}url/{*}loc")}
    check(BLOG in locations, "Blog missing from sitemap")
    channel = ET.fromstring(get(FEED)).find("channel")
    check(channel is not None, "Missing RSS channel")
    links = {n.get("rel"): n.get("href") for n in channel.findall("{http://www.w3.org/2005/Atom}link")}
    check(links.get("self") == FEED and links.get("hub") == HUB, "Feed links not ready")
    items = {n.findtext("link"): n.findtext("title") for n in channel.findall("item")}
    index = get(BLOG)
    urls = []
    for slug, post in posts.items():
        fixed = BLOG + slug + "/"
        url = fixed if fixed in locations else BLOG + "?post=" + slug
        check(url in locations and 'href="' + url.removeprefix("https://ajeosi.github.io") + '"' in index,
              "Article not yet linked: " + slug)
        if len(items) < 40 or slug in sorted(live, key=lambda k: live[k]["date"], reverse=True)[:40]:
            check(items.get(url) == post["title"], "RSS not ready: " + slug)
        html = get(url)
        check('data-open="true"' in html and 'content="noindex"' not in html, "Article hidden")
        if url == fixed:
            check(f'rel="canonical" href="{url}"' in html and
                  post["title"] in unescape(html), "Article not ready: " + slug)
        urls.append(url)
    if target == "naver":
        check(get(PROOF).strip() == KEY, "IndexNow proof missing")
    return urls


def notify(target, urls):
    if target == "naver":
        data = {"host": "ajeosi.github.io", "key": KEY, "keyLocation": PROOF, "urlList": [BLOG, *urls]}
        req = Request(NAVER, json.dumps(data).encode(), {"Content-Type": "application/json; charset=utf-8"})
    else:
        data = urlencode({"hub.mode": "publish", "hub.url": FEED})
        req = Request(HUB, data.encode(), {"Content-Type": "application/x-www-form-urlencoded"})
    for attempt in range(3):
        try:
            with urlopen(req, timeout=20) as response:
                valid = (200, 202) if target == "naver" else (200, 202, 204)
                check(response.url == req.full_url and response.status in valid, "Unexpected response")
                note = " (key verification pending)" if target == "naver" and response.status == 202 else ""
                print(f"{target} notification HTTP {response.status}{note}")
                return
        except OSError as exc:
            if attempt == 2 or (isinstance(exc, HTTPError) and exc.code < 500 and exc.code != 429):
                raise
            time.sleep(30 * (attempt + 1))


def main():
    target = os.environ["TARGET"]
    check(target in ("google", "naver"), "Unknown service")
    posts = published(*(json.loads(Path(f).read_text(encoding="utf-8-sig")) for f in ("blog.json", "menu.json")))
    if not posts:
        print("Blog hidden or empty. No notifications.")
        return
    send = False
    selected = {}
    if os.environ.get("GITHUB_EVENT_NAME") == "push":
        before = os.environ["BEFORE"]
        check(re.fullmatch("[0-9a-f]{40}", before) and int(before, 16), "Missing previous commit")
        def old(name):
            return json.loads(subprocess.check_output(["git", "show", before + ":" + name]))
        prior = published(old("blog.json"), old("menu.json"))
        selected = {k: p for k, p in posts.items() if k not in prior}
        # Announce the newly linked feed once at installation, without resending old URLs to Naver.
        installed = not subprocess.check_output(["git", "ls-tree", before, "--", WORKFLOW])
        if not selected and not installed:
            print("No new public articles. No notifications.")
            return
        send = bool(selected) or (installed and target == "google")
    if not selected:
        selected = dict(sorted(posts.items(), key=lambda pair: pair[1]["date"], reverse=True)[:2])
    deadline = time.monotonic() + 600
    while True:
        try:
            urls = live_urls(selected, target)
            break
        except (OSError, ValueError, ET.ParseError) as exc:
            if time.monotonic() >= deadline:
                raise
            print("Waiting for Pages:", exc, flush=True)
            time.sleep(20)
    print("Public URLs verified:", *urls)
    if send:
        notify(target, urls)
    else:
        print("Preflight only. No notifications.")


if __name__ == "__main__":
    main()
