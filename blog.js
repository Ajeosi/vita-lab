const seriesNames={aging:'황반변성과 노화',circuit:'망막 회로와 광유전학'};
function normalizePost(row){
 const clean=x=>typeof x==='string'?x.trim():'', array=x=>Array.isArray(x)?x:[];
 const {series,slug,date}=row||{};
 if(!Object.hasOwn(seriesNames,series)||typeof slug!=='string'||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)
    ||typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||!clean(row.title))return null;
 const sections=array(row.sections).map(s=>({heading:clean(s?.heading),body:clean(s?.body)})).filter(s=>s.body);
 const sources=array(row.sources).map(s=>{
  try{
   const url=new URL(clean(s.url));
   if(url.protocol==='https:'&&!url.username&&!url.password)return {label:clean(s.label)||url.hostname,url:url.href};
  }catch{}
  return null;
 });
 return {series,slug,date,title:clean(row.title),summary:clean(row.summary),sections,sources};
}

function makeJournal(data,{esc,ext,heading}){
 const posts=data.filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date));
 const find=slug=>posts.find(p=>p.slug===slug);
 const isIntro=p=>p.slug===p.series+'-start';
 const link=p=>'#blog/'+p.slug;
 const meta=p=>`<div class="postMeta"><span>${isIntro(p)?'첫 글':'연재'}</span><time datetime="${p.date}">${p.date.replaceAll('-','.')}</time></div>`;
 const fontButton=`<button class="raised smallBtn textSize" data-act="size"><span class="enlarge">큰 글씨</span><span class="restore">기본 글씨</span></button>`;
 const note=`<p class="postNote">연구를 쉽게 풀어 쓴 글입니다. 개인에게 맞는 검사와 치료는 담당 안과 전문의와 상의하세요.</p>`;
 async function showIntro(element){
  try{
   const response=await fetch('./blog-intro.json',{cache:'no-cache'});
   if(!response.ok)return;
   const data=await response.json();
   const intro=typeof data?.intro==='string'?data.intro.trim():'';
   if(intro&&element.isConnected){
    element.textContent=intro;
    element.hidden=false;
   }
  }catch{ /* The optional introduction must not block the article list. */ }
 }
 function archive(){
  return heading('blog','Retina Blog',false,fontButton)+`<div class="retinaBlog">
   <p class="blogIntro" data-blog-intro hidden></p>
   <div class="columns">${Object.entries(seriesNames).map(([id,name])=>{
    const list=posts.filter(p=>p.series===id);
    const first=list.find(isIntro);
    return `<section class="series ${id}"><h2>${icon(id==='aging'?'fish':'vision',32)}${name}</h2>
      ${list.length>1&&first?`<a class="firstLink" href="${link(first)}">첫 글부터 읽기 »</a>`:''}
      ${list.map(p=>`<a class="postRow" href="${link(p)}">
       ${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="readMore">글 읽기 »</span>
      </a>`).join('')||'<p class="info">글 목록이 비어 있습니다.</p>'}</section>`;
   }).join('')}</div>${note}</div>`;
 }
 function article(p){
  const cite=text=>esc(text).replace(/\[(\d+)\]/g,(n,i)=>{
   const s=p.sources[Number(i)-1];
   return s?ext(s.url,`<span class="refText">출처 </span>${n}`,'citation'):n;
  });
  const next=posts.find(q=>q.series===p.series&&q!==p)||posts.find(q=>q!==p);
  return `<article class="retinaBlog reading ${p.series}">
    <nav class="blogIntro"><a href="#blog">« 망막 블로그</a>${fontButton}</nav>
    <header><div class="seriesName">${seriesNames[p.series]}</div>
     <h1>${esc(p.title)}</h1>${meta(p)}<p class="takeaway">${esc(p.summary)}</p></header>
    ${p.sections.map(({heading,body},i)=>`<section class="prose"><h2>${esc(heading)}</h2>${body.split(/\n\s*\n/).map(t=>`<p>${cite(t)}</p>`).join('')}
     ${!i&&isIntro(p)?retinaFigure(p.series):''}</section>`).join('')}
    <vita-reactions post="${p.slug}"></vita-reactions>
    <section class="bibliography"><h2>연구와 자료</h2><ol>${p.sources.map(s=>`<li>${s?ext(s.url,esc(s.label)+' ↗'):'출처 링크 확인 중'}</li>`).join('')}</ol></section>
    ${note}
    <footer>${next?`<span>함께 읽기 · ${seriesNames[next.series]}</span><a href="${link(next)}">${esc(next.title)} »</a>`:''}
      <a class="allPosts" href="#blog">« 전체 글 보기</a></footer></article>`;
 }
 return {
  showIntro,
  render:slug=>find(slug)?article(find(slug)):archive(),
  title:slug=>find(slug)?.title,
  terms:()=>posts.map(p=>['blog/'+p.slug,p.title,'망막 블로그 · '+seriesNames[p.series]+' · '+p.date,
   p.series==='aging'?'dry AMD GA ECM 브루크막':'optogenetics RP synapse',
   p.summary,...p.sections.map(s=>s.heading+' '+s.body)])
 };
}
