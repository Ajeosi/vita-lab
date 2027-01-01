# VITA LAB 홈페이지 관리

[웹 편집기](https://app.pagescms.org/github/Ajeosi/vita-lab) · [홈페이지](https://ajeosi.github.io/vita-lab/) · [배포 상태](https://github.com/Ajeosi/vita-lab/actions)

## 다른 컴퓨터에서 편집하기

1. 위의 웹 편집기를 열고 **Sign in with GitHub**로 로그인합니다. 프로젝트를 고르는 화면에서는 **Ajeosi/vita-lab**을 선택합니다.
2. 왼쪽에서 수정할 메뉴를 엽니다. 목록에서 기존 항목을 펼쳐 수정하거나 **Add item**으로 추가합니다. 왼쪽 손잡이를 끌면 순서가 바뀝니다. 삭제할 때는 항목 옆 **⋯**에서 **Remove item**을 선택합니다.
3. **Save**를 누르면 저장 내역이 GitHub에 남고 홈페이지가 갱신됩니다. [변경 내역](https://github.com/Ajeosi/vita-lab/commits/main/)에서 저장을 확인할 수 있습니다. 배포에는 몇 분이 걸릴 수 있습니다.

공용 컴퓨터에서는 작업을 마친 뒤 Pages CMS와 GitHub 양쪽에서 로그아웃하세요.

### 첫 화면과 연구 분야

- [첫 화면](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/home)에서 수조 위 제목과 부제, 연구실 이름과 소속, 소개, 바로가기 문구와 최근 논문 영역 제목을 수정합니다. 수조 위 제목에 `VITA LAB`을 입력하면 기존 로고가 보입니다. 이름과 소속은 연락처에도 반영됩니다.
- [연구 분야](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/research)에서 분야를 추가하거나 순서를 바꾸면 첫 화면에도 반영됩니다. 분야별로 이름, 아이콘, 질문, 설명과 원문 주소를 입력합니다. 기존 주소 끝부분은 유지하세요. 새 분야는 이 칸을 비우면 분야명이 주소로 쓰입니다. 분야 수를 바꾸면 소개 글의 숫자도 확인하세요.
- 연구실 소개나 연구 분야 소개를 비우고 저장하면 해당 문단이 사라집니다. 바로가기 문구를 바꿔도 연결 주소는 유지됩니다.

### 메뉴와 자료 관리

- [홈페이지 메뉴](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/menu)에서 여덟 화면의 순서를 정합니다. 메뉴를 숨기면 바로가기와 검색 결과에서도 빠집니다. 내 연구실은 아이콘을 숨겨도 홈 버튼으로 열립니다. 지운 메뉴를 복구하려면 목록에 추가하고 연결할 화면을 다시 선택하세요.
- [학습자료](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/resources)에서 제목, 설명, 아이콘, 바로가기 문구를 정합니다. [관련 링크](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/links)에는 사이트 이름과 주소를 입력합니다. 외부 주소는 `https://`로 시작해야 합니다.
- [연락처](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/contact)에서 연구책임자, 이메일, 전화번호, 국문·영문 주소와 하단 링크를 관리합니다. 비운 항목은 표시되지 않습니다.
- 연구 분야, 학습자료, 관련 링크, 메뉴 모두 **홈페이지에 표시**를 꺼 두었다가 다시 켤 수 있습니다. 숨긴 항목도 공개 저장소와 파일에 남습니다. 공개할 수 있는 내용만 입력하세요.

### 논문

발행일은 2026.05.22, 2026.05 또는 2026처럼 입력하세요. 홈페이지에는 날짜순으로 정렬되며, 최신 논문 세 편이 첫 화면에 나옵니다. PubMed 번호를 입력하면 원문 정보로 연결됩니다. 번호가 없으면 DOI를 사용하고, 둘 다 없으면 제목으로 PubMed를 검색합니다. 중복 등록을 피하려면 먼저 [논문 목록](https://ajeosi.github.io/vita-lab/#publication)에서 DOI나 제목으로 찾아보세요.

### 구성원

직책이나 연구 분야를 수정할 수 있습니다. 졸업한 분은 구분을 **이전 구성원**으로 변경하면 사진과 이력이 유지됩니다. 사진을 비우면 물고기 그림이 나옵니다. 업로드는 8MB 이내 JPG, PNG, WebP를 지원합니다.

사진은 업로드하는 즉시 공개될 수 있습니다. 공개에 동의한 자료만 사용하세요. 목록에서 사진을 바꿔도 이전 파일과 변경 이력이 저장소에 남을 수 있습니다.

### 망막 블로그

일반 독자에게는 [망막 블로그](https://ajeosi.github.io/vita-lab/blog/) 주소를 공유하세요. **주소 복사**는 현재 보고 있는 목록 또는 글의 주소를 복사합니다. 홈페이지의 수조 아래에는 발행일이 가장 최근인 두 글이 나옵니다.

새 글은 기존처럼 `blog.json`에 저장합니다. GitHub Pages가 글 목록, [RSS](https://ajeosi.github.io/vita-lab/blog/feed.xml), [사이트맵](https://ajeosi.github.io/vita-lab/sitemap.xml)을 갱신합니다. 첫 두 글과 자동 발행하는 주간 글은 본문이 포함된 `/vita-lab/blog/글주소/`에서 열립니다. 편집기에서 직접 추가한 글은 `/vita-lab/blog/?post=글주소`로 열립니다. 홈페이지 메뉴에서 망막 블로그 표시를 끄면 목록과 구독 피드에서도 글이 숨겨집니다.

공개된 새 글은 [검색 알림 실행 내역](https://github.com/Ajeosi/vita-lab/actions/workflows/notify-search.yml)에서 확인할 수 있습니다. 새 주소와 피드를 확인한 뒤 Google WebSub에 RSS 변경을, 네이버 IndexNow에 블로그 목록과 새 글 주소를 알립니다. 검색 노출 시점은 검색엔진이 결정합니다. **Run workflow**는 발송 없이 공개 상태만 점검합니다. 전송 실패 시 해당 실행에서 **Re-run failed jobs**로 실패한 작업만 다시 시도하세요.

[블로그 연재](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/series)에서 연재 이름, 고유 코드(예시 `retina-news`), 아이콘을 지정하고 저장하세요. [망막 블로그](https://app.pagescms.org/github/Ajeosi/vita-lab/main/file/blog)에서 새 글의 연재를 선택합니다. 목록이 갱신되지 않으면 저장한 뒤 새로고침하세요.

연재 이름과 순서는 바꿀 수 있습니다. 연재 코드는 글을 연결하는 값이므로 유지하세요. 연재를 삭제하려면 먼저 글을 다른 연재로 옮기세요. 남아 있는 글은 홈페이지에서 마지막에 별도로 묶어 보여 줍니다. 매주 자동으로 글을 올리는 연재는 기존 `aging`과 `circuit` 두 개입니다.

연재를 선택하고 제목, 발행일, 글 주소, 요약을 입력합니다. 새 주소는 `aging-2027-01-04`처럼 중복되지 않게 정하세요. 기존 글은 주소를 바꾸면 공유한 링크가 끊어집니다. 저장한 글은 날짜와 관계없이 바로 배포됩니다.

본문에 소제목별로 내용을 넣고 문단은 빈 줄로 나눕니다. **연구와 자료**에 원문을 순서대로 추가하고 본문에 `[1]`, `[2]`처럼 번호를 넣으세요. 저장 후 [망막 블로그](https://ajeosi.github.io/vita-lab/#blog)에서 글과 연결된 원문을 확인합니다.

## 관리 파일

Pages CMS의 입력 양식과 각 메뉴의 JSON 파일은 `.pages.yml`에서 연결합니다. 사진은 `portraits/`에 저장합니다. [편집 안내](https://ajeosi.github.io/vita-lab/editor.html)에서 웹 편집기를 여실 수 있습니다.
