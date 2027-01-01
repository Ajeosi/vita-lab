(() => {
 const $=q=>document.querySelector(q);
 const root='/vita-lab/', main=$('#stories'), view=$('#view');
 const slug=document.body.dataset.article||new URLSearchParams(location.search).get('post');
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const ext=(url,label,cls='ext')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 document.querySelectorAll('[data-pixel]').forEach(el=>{el.innerHTML=icon('blog',el.closest('h1')?48:23)});
 if(document.body.dataset.open!=='true')return;
 // The archive and posts added without HTML wrappers share the same initial HTML.
 if(!document.body.dataset.article && slug){
  const path=root+'blog/'+slug+'/';
  if([...main.querySelectorAll('.story')].some(a=>a.getAttribute('href')===path)){
   location.replace(path+location.hash);
   return;
  }
 }
 const canonical=$('link[rel="canonical"]')||document.createElement('link');
 if(!canonical.rel){
  canonical.rel='canonical';
  canonical.href=slug?readerLink(slug):$('meta[property="og:url"]').content;
  document.head.append(canonical);
 }
 const status=$('#shareStatus'), manual=$('#manualCopy');
 const larger=$('#larger');
 function setLarge(on){
  view.classList.toggle('large',on);
  larger.setAttribute('aria-pressed',String(on));
  larger.textContent=on?'기본 글씨':'큰 글씨';
 }
 try{setLarge(localStorage.getItem('vita-blog-large')==='on')}catch{}
 larger.onclick=()=>{
  const on=!view.classList.contains('large');
  setLarge(on);
  try{localStorage.setItem('vita-blog-large',on?'on':'off')}catch{}
 };
 const copy=async()=>{
  manual.hidden=true;
  try{
   await navigator.clipboard.writeText(canonical.href);
   status.textContent='주소를 복사했습니다.';
  }catch{
   status.textContent='아래 주소를 복사하세요.';
   manual.value=canonical.href;manual.hidden=false;manual.focus();manual.select();
  }
 };
 $('#copy').onclick=copy;
 if(navigator.share){
  const share=$('#share');share.hidden=false;
  share.onclick=async()=>{
   try{await navigator.share({title:document.title,text:$('h1')?.textContent,url:canonical.href})}
   catch(e){if(e.name!=='AbortError')await copy()}
  };
 }
 $('.readerActions').hidden=false;
 function enhanceList(){
  const cards=[...main.querySelectorAll('.story')];
  const names=new Map();
  const topics=main.querySelector('.topics');
  cards.forEach((card,i)=>{
   const id=card.dataset.series;
   names.set(id,card.querySelector('strong').textContent);
   if(i<2)card.querySelector('.storyArt').innerHTML=retinaArt(id);
  });
  if(!topics||names.size<2)return;
  for(const [id,name] of [['','전체 글'],...names]){
   const button=document.createElement('button');
   button.type='button';button.textContent=name;
   button.setAttribute('aria-pressed',String(!id));
   button.onclick=()=>{
    for(const b of topics.children)b.setAttribute('aria-pressed',String(b===button));
    for(const card of cards)card.hidden=!!id&&card.dataset.series!==id;
   };
   topics.append(button);
  }
  topics.hidden=false;
 }
 async function read(file){
  const res=await fetch(root+file+'.json',{cache:'no-cache'});
  if(!res.ok)throw Error(file);
  return res.json();
 }
 async function article(){
  document.body.classList.add('single');
  const fixed=!!document.body.dataset.article;
  if(!fixed){
   $('.mastTop h1').outerHTML=`<a class="return" href="${readerLink()}">« 망막 블로그</a>`;
   main.innerHTML='<p role="status">글을 불러오는 중입니다.</p>';
  }
  try{
   const [rows,series]=await Promise.all([read('blog'),read('series').catch(()=>undefined)]);
   const journal=makeJournal(rows.map(normalizePost),{esc,ext,series,reader:true});
   const post=journal.entries().find(p=>p.slug===slug);
   if(!post){
    main.innerHTML=`<p class="emptyNotice">글을 찾을 수 없습니다. <a href="${readerLink()}">전체 글 보기 »</a></p>`;
    const tag=document.createElement('meta');tag.name='robots';tag.content='noindex';document.head.append(tag);
    return;
   }
   document.title=post.title+' | 망막 블로그';
   $('meta[name="description"]').content=post.summary;
   $('meta[property="og:title"]').content=document.title;
   $('meta[property="og:description"]').content=post.summary;
   $('meta[property="og:url"]').content=canonical.href;
   $('meta[property="og:type"]').content='article';
   main.innerHTML=journal.render(slug);
  }catch{
   // Keep the full published HTML when enhancement or its data request fails.
   if(!fixed)main.innerHTML=`<p class="emptyNotice">글을 불러오지 못했습니다. <a href="${readerLink(slug)}">다시 열기</a> · <a href="${readerLink()}">전체 글 보기</a></p>`;
  }
 }
 if(slug)article();else enhanceList();
})();
