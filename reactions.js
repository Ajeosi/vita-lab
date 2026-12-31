(() => {
const endpoint="https://vita-lab-reactions.lilaccashew.chatgpt.site/api/reactions";
const labels={helpful:"도움이 됐어요", learned:"새롭게 알았어요", more:"더 알고 싶어요"};
const hint="여러 개를 고를 수 있어요. 다시 누르면 취소됩니다.";
const pending=new Map();
function reactionIcon(kind) {
  const icons = {
    helpful: `
      <path d="M2 10h6V9h2V7h1V5h1V2h4v1h1v5h4v1h1v5h-1v3h-1v3h-2v1H8v1H2Z"/>
      <path fill="#157b92" d="M3 11h4v10H3z"/>
      <path fill="#82e6dc" d="M3 11h4v1H4v5H3z"/>
      <path fill="#fff" d="M4 18h2v2H4z"/>
      <path fill="#ffcc71" d="M9 10h2V8h1V6h1V3h2v1h1v3h-1v2h5v1h1v3h-1v3h-1v3h-2v1H9z"/>
      <path fill="#fff1bb" d="M9 10h2V8h1V6h1V3h1v4h-1v2h-1v2H9z"/>
      <path fill="#d37935" d="M9 19h8v1H9zm7-7h5v1h-5zm0 3h4v1h-4zm0 3h3v1h-3z"/>`,
    learned: `
      <path d="M11 0h2v3h-2zM3 3h2v1h1v2H4V5H3zm16 0h2v2h-1v1h-2V4h1zM0 10h3v2H0zm21 0h3v2h-3z"/>
      <path d="M9 4h6v1h2v2h2v7h-2v2h-1v5h-2v2h-4v-2H8v-5H7v-2H5V7h2V5h2z"/>
      <path fill="#ffdf53" d="M9 5h6v1h1v2h2v5h-2v2h-1v2H9v-2H8v-2H6V8h2V6h1z"/>
      <path fill="#ed9630" d="M17 8h1v5h-2v2h-1v2H9v-2h5v-2h2v-2h1z"/>
      <path fill="#fffde1" d="M8 8h1V7h3v1h-2v1H9v2H8z"/>
      <path d="M9 12h2v1h2v-1h2v2h-2v3h-2v-3H9z"/>
      <path fill="#b2dcf0" d="M9 18h6v2H9zm2 3h2v1h-2z"/>`,
    more: `
      <path d="M1 6h2V3h6v1h2v1h2V4h2V3h6v3h2v14h-8v1H9v-1H1z"/>
      <path fill="#198398" d="M2 7h1v10h6v1h2v1H2zm20 0h-1v10h-6v1h-2v1h9z"/>
      <path fill="#fff8dc" d="M4 4h5v1h2v12H9v-1H4zm16 0h-5v1h-2v12h2v-1h5z"/>
      <path fill="#57728d" d="M5 7h4v1H5zm0 3h5v1H5zm0 3h3v1H5zm9-3h5v1h-5zm0 3h4v1h-4z"/>
      <path fill="#c4423b" d="M16 4h3v5h-1V8h-1v1h-1z"/>`
  };
  if (typeof icons[kind] !== 'string') return '';
  return `<svg class="reactIcon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" shape-rendering="crispEdges" fill="#162e50">${icons[kind]}</svg>`;
}

// Each article gets its own random value only when the reader interacts.
function tokenFor(post,create){
  const key="vita:reaction:"+post;
  let token;
  try{
    token=localStorage.getItem(key);
    if(/^[0-9a-f]{32}$/.test(token))return token;
    if(!create)return null;
    token=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join("");
    localStorage.setItem(key,token);
    if(localStorage.getItem(key)!==token)throw Error("storage");
    return token;
  }catch{
    if(create)throw Error("storage");
    return null;
  }
}

async function fetchTotals(post,change){
  const token=tokenFor(post,!!change);
  const options={mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",
    signal:AbortSignal.timeout(10000)};
  if(token){
    options.method="POST";
    options.body=JSON.stringify({token,...change});
  }
  const res=await fetch(endpoint+"?post="+encodeURIComponent(post),options);
  if(!res.ok)throw Error(String(res.status));
  const result=await res.json();
  if(result.post!==post || !Array.isArray(result.mine) ||
     Object.keys(labels).some(k=>!Number.isSafeInteger(result.counts?.[k])||result.counts[k]<0))
    throw Error("response");
  return result;
}

class ArticleReactions extends HTMLElement {
  connectedCallback(){
    this.post=this.getAttribute('post');
    this.innerHTML=`<section aria-labelledby="reactTitle">
      <h2 id="reactTitle">이 글이 도움이 되셨나요?</h2>
      <div class="reactChoices">${Object.entries(labels).map(([kind,label])=>`
        <button type="button" class="reactChoice" data-kind="${kind}" aria-pressed="false" aria-disabled="true">
          ${reactionIcon(kind)}<span>${label}</span><span class="reactTotal">–</span>
        </button>`).join('')}</div>
      <div class="reactStatus"><span role="status" aria-live="polite"></span>
        <button type="button" class="reactAgain" hidden>다시 불러오기</button>
      </div>
    </section>`;
    this.buttons=Array.from(this.querySelectorAll(".reactChoice"));
    this.status=this.querySelector('[role="status"]');
    this.retry=this.querySelector('.reactAgain');
    this.retry.onclick=()=>this.refresh();
    this.buttons.forEach(button=>button.onclick=()=>{
      if(!this.ready||this.busy)return;
      const change={kind:button.dataset.kind,selected:button.getAttribute("aria-pressed")!=="true"};
      this.refresh(change);
    });
    this.onVisible=()=>{if(!document.hidden&&!this.busy)this.refresh()};
    this.onSync=e=>{if(e.key==="vita:updated:"+this.post)this.onVisible()};
    document.addEventListener("visibilitychange",this.onVisible);
    window.addEventListener("storage",this.onSync);
    this.refresh();
  }

  disconnectedCallback(){
    document.removeEventListener("visibilitychange",this.onVisible);
    window.removeEventListener("storage",this.onSync);
  }

  async refresh(change){
    if(this.busy)return;
    this.busy=true;
    const post=this.post;
    this.retry.hidden=true;
    this.buttons.forEach(b=>b.setAttribute("aria-disabled","true"));
    this.status.textContent=change?"공감을 저장하고 있어요.":"공감 수를 불러오고 있어요.";
    try{
      if(pending.has(post))await pending.get(post).catch(()=>{});
      const run=()=>fetchTotals(post,change);
      const request=change&&navigator.locks?navigator.locks.request("vita:"+post,run):run();
      if(change)pending.set(post,request);
      let result;
      try{result=await request}finally{if(pending.get(post)===request)pending.delete(post)}
      if(change)try{localStorage.setItem("vita:updated:"+post,String(Date.now()))}catch{}
      if(!this.isConnected)return;
      for(const b of this.buttons){
        const kind=b.dataset.kind, total=result.counts[kind].toLocaleString("ko-KR");
        b.setAttribute("aria-pressed",String(result.mine.includes(kind)));
        b.setAttribute("aria-label",labels[kind]+", 공감 "+total+"개");
        b.querySelector(".reactTotal").textContent=total;
      }
      this.ready=true;
      this.status.textContent=change?(change.selected?"공감해 주셔서 감사합니다. 다시 누르면 취소됩니다.":"공감을 취소했습니다."):hint;
    }catch(error){
      if(!this.isConnected)return;
      this.ready=false;
      this.status.textContent=error.message==="storage"?"공감하려면 이 브라우저에서 사이트 데이터 저장을 허용해 주세요.":
        error.message==="429"?"요청이 많습니다. 잠시 후 다시 시도해 주세요.":
        change?"저장 여부를 확인하지 못했습니다.":"공감 수를 불러오지 못했습니다.";
      this.retry.hidden=false;
    }finally{
      this.busy=false;
      if(this.isConnected)this.buttons.forEach(b=>b.setAttribute("aria-disabled",String(!this.ready)));
    }
  }
}
customElements.define("vita-reactions",ArticleReactions);
})();
