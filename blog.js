function normalizePost(row){
 const clean=x=>typeof x==='string'?x.trim():'', array=x=>Array.isArray(x)?x:[];
 const {slug,date,series}=row||{};
 const validSlug=value=>typeof value==='string'&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);
 if(!validSlug(series)||series.length>80||!validSlug(slug)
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

// Stable public links work independently of the laboratory desktop and its hash routes.
function readerLink(slug=''){
 const base='/vita-lab/blog/';
 if(!slug)return base;
 return base+(['aging-start','circuit-start'].includes(slug)?slug+'/':'?post='+encodeURIComponent(slug));
}

function makeJournal(data,{esc,ext,heading,series,reader=false}){
 const defaults=[
  {id:'aging',name:'황반변성과 노화',icon:'fish'},
  {id:'circuit',name:'망막 회로와 광유전학',icon:'vision'}
 ];
 const groups=new Map();
 for(const group of Array.isArray(series)?series:defaults){
  if(!group?.id||!group.name||groups.has(group.id))continue;
  groups.set(group.id,group);
 }
 // A removed category must not orphan existing articles or break their links.
 function resolve(key){
  const group=groups.get(key);
  if(group)return group;
  const saved=defaults.find(g=>g.id===key)||{id:key,name:key,icon:'blog'};
  groups.set(key,saved);
  return saved;
 }
 const posts=data.filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date))
  .map(p=>({...p,group:resolve(p.series)}));
 const hasFigure=id=>id==='aging'||id==='circuit';
 const tone=id=>hasFigure(id)?id:'extraSeries';
 const find=slug=>posts.find(p=>p.slug===slug);
 const isIntro=p=>p.slug===p.group.id+'-start';
 const link=p=>reader?readerLink(p.slug):'#blog/'+p.slug;
 const indexUrl=reader?readerLink():'#blog';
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
   <div class="columns">${[...groups.values()].map(group=>{
    const list=posts.filter(p=>p.group===group);
    const first=list.find(isIntro);
    return `<section class="series ${tone(group.id)}"><h2>${icon(group.icon,32)}${esc(group.name)}</h2>
      ${list.length>1&&first?`<a class="firstLink" href="${link(first)}">첫 글부터 읽기 »</a>`:''}
      ${list.map(p=>`<a class="postRow" href="${link(p)}">
       ${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="readMore">글 읽기 »</span>
      </a>`).join('')||'<p class="info">글 목록이 비어 있습니다.</p>'}</section>`;
   }).join('')||'<p class="info">글 목록이 비어 있습니다.</p>'}</div>${note}</div>`;
 }
 function article(p){
  const cite=text=>esc(text).replace(/\[(\d+)\]/g,(n,i)=>{
   const s=p.sources[Number(i)-1];
   return s?ext(s.url,`<span class="refText">출처 </span>${n}`,'citation'):n;
  });
  const next=posts.find(q=>q.group===p.group&&q!==p)||posts.find(q=>q!==p);
  return `<article class="retinaBlog reading ${tone(p.group.id)}">
    ${reader?'':`<nav class="blogIntro"><a href="#blog">« 망막 블로그</a>${fontButton}</nav>`}
    <header><div class="seriesName">${esc(p.group.name)}</div>
     <h1>${esc(p.title)}</h1>${meta(p)}<p class="takeaway">${esc(p.summary)}</p></header>
    ${p.sections.map(({heading,body},i)=>`<section class="prose"><h2>${esc(heading)}</h2>${body.split(/\n\s*\n/).map(t=>`<p>${cite(t)}</p>`).join('')}
     ${!i&&isIntro(p)&&hasFigure(p.group.id)?retinaFigure(p.group.id):''}</section>`).join('')}
    <vita-reactions post="${p.slug}"></vita-reactions>
    <section class="bibliography"><h2>연구와 자료</h2><ol>${p.sources.map(s=>`<li>${s?ext(s.url,esc(s.label)+' ↗'):'출처 링크 확인 중'}</li>`).join('')}</ol></section>
    ${note}
    <footer>${next?`<span>함께 읽기 · ${esc(next.group.name)}</span><a href="${link(next)}">${esc(next.title)} »</a>`:''}
      <a class="allPosts" href="${indexUrl}">« 전체 글 보기</a></footer></article>`;
 }
 return {
  showIntro,
  entries:()=>posts.slice(),
  labels:()=>[...groups.values()].map(g=>g.name),
  render:slug=>find(slug)?article(find(slug)):archive(),
  title:slug=>find(slug)?.title,
  terms:()=>posts.map(p=>['blog/'+p.slug,p.title,'망막 블로그 · '+p.group.name+' · '+p.date,
   p.group.id==='aging'?'dry AMD GA ECM 브루크막':p.group.id==='circuit'?'optogenetics RP synapse':p.group.id,
   p.summary,...p.sections.map(s=>s.heading+' '+s.body)])
 };
}
