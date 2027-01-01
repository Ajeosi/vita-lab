// Only the JSON files hold editable content. Treat all CMS input as data.
async function readJSON(name) {
 const response=await fetch('./'+name+'.json',{cache:'no-cache'});
 if(!response.ok)throw new Error(name);
 return response.json();
}
async function readList(name, normalize) {
 const rows=await readJSON(name);
 if(!Array.isArray(rows))throw new Error(name);
 return rows.map(normalize);
}
const settings={home:'첫 화면',research:'연구 분야',resources:'학습자료',links:'관련 링크',
 contact:'연락처',menu:'홈페이지 메뉴',series:'블로그 연재'};
Promise.allSettled([
 readList('papers',normalizePaper),readList('members',normalizeMember),readList('blog',normalizePost),
 ...Object.keys(settings).map(readJSON)
]).then(([p,m,b,...files])=>{
 const failed=[!p.value&&'논문',!m.value&&'구성원',!b.value&&'블로그'].filter(Boolean);
 const data={};
 Object.keys(settings).forEach((name,i)=>{
  if(files[i].status==='fulfilled')data[name]=files[i].value;
  else failed.push(settings[name]);
 });
 startLab(p.value||[],m.value||[],b.value||[],normalizeSite(data),failed);
});

function startLab(papers,membersData,posts,site,failed){
const {front,study,topics,sections,tutorials,resourceNote,useful,details,series}=site;
const shown=id=>sections.includes(id);
$('#affiliation').textContent=front.affiliation;
const identity=front.affiliation+' '+front.name;
$('meta[property="og:title"]').content='VITA LAB | '+identity;
for(const selector of ['meta[name="description"]','meta[property="og:description"]'])
 $(selector).content=front.intro||study.intro||identity;
const view=$('#view'),win=$('#win'),pop=$('#pop');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=(url,label,cls='ext')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const pm=p=>!p.id&&!p.doi?'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(p.eng):p.id?'https://pubmed.ncbi.nlm.nih.gov/'+p.id+'/':'https://doi.org/'+p.doi;
papers.sort((a,b)=>b.date.localeCompare(a.date));
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon,+el.dataset.size||16));
// Use the URL and visibility of the Retina Atlas entry in the links editor.
const atlas=useful.find(a=>/^Retina Atlas\b/i.test(a.title));
const launcher=sections.slice();
if(atlas)launcher.splice(launcher.indexOf('home')+1,0,'atlas');
function atlasLink(cls,size){
 if(!atlas)return '';
 const map=`<svg class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges">
  <path fill="#ffed8c" stroke="#101027" d="M1 13L11 9L21 13L30 9V27L21 31L11 27L1 31Z"/>
  <path fill="#91e65c" d="M2 14L11 10V17L2 24ZM21 25L29 20V26L21 30Z"/>
  <path fill="#edb44b" d="M11 10L21 14V30L11 26Z"/>
  <path fill="none" stroke="#158fee" stroke-width="3" d="M2 27L10 21L17 25L30 15"/>
  <path fill="#fa4a45" stroke="#101027" d="M15 1H22L26 5V12L19 23L11 12V5Z"/>
  <path fill="#fff" d="M12 9L16 5H21L25 9L21 13H16Z"/>
  <circle cx="18.5" cy="9" r="4" fill="#1cbfcc"/><circle cx="18.5" cy="9" r="2.5" fill="#101027"/>
  <path fill="white" d="M17 6h2v2h-2z"/>
 </svg>`;
 const label=cls==='shortcut'?'<span style="color:#fff79b;font:bold 13px/1.5 var(--sm)">Retina Atlas</span>':'Retina Atlas ↗';
 return `<a href="${esc(atlas.url)}" class="${cls}" title="${esc(atlas.title)} (새 창)" aria-label="Retina Atlas · 황반 노화와 첫 위축 연구 지도 (새 창)" target="_blank" rel="noopener noreferrer">${map}${label}</a>`;
}
const desktopIcons=$('#icons');
desktopIcons.innerHTML=launcher.map(id=>id==='atlas'?atlasLink('shortcut',32):`<button class="shortcut" data-go="${id}">${icon(id)}<span>${names[id]}</span></button>`).join('');
if(atlas){
 const phone=matchMedia('(max-width:720px)');
 const fit=()=>desktopIcons.style.gridTemplateRows=phone.matches?'':`repeat(${launcher.length},clamp(60px,calc((100% - ${2*(launcher.length-1)}px) / ${launcher.length}),98px))`;
 phone.addEventListener('change',fit);fit();
}
function heading(id,en,detail=true,action=''){
 const title=id==='research'?study.title:id==='publication'?'논문 목록':names[id];
 return `<div class="subhead">${icon(id==='help'?'home':id,36)}<div>${en?'<small>'+esc(en)+'</small>':''}<h1>${esc(title)}</h1></div>${detail?ext(root+id,'Google Sites ↗'):action}</div>`
}
function choices(sel=''){
 if(!shown('research')||!topics.length)return '';
 return `<div class="choices">${topics.map(t=>`<button class="choice row" data-go="research/${esc(t.id)}" ${sel===t.id?'aria-current="page"':''}>${icon(t.icon,40)}<span><strong>${esc(t.name)}</strong>${t.english?'<small lang="en">'+esc(t.english)+'</small>':''}</span></button>`).join('')}</div>`;
}
const lead=text=>text?`<p class="lead">${esc(text)}</p>`:'';
function blogHighlights(){
 if(!shown('blog'))return '';
 const recent=journal.entries().slice(0,2);
 return `<section class="highlights" aria-label="망막 블로그">
  <a class="newsTitle" href="${readerLink()}">${icon('blog',25)}<h2>${esc(front.blogLink)}</h2><span>전체 글 보기 »</span></a>
  <div class="newsPair">${recent.map(p=>`<a class="newsStory ${p.series==='circuit'?'circuit':p.series==='aging'?'aging':'extraSeries'}" href="${readerLink(p.slug)}">
    <span class="newsArt">${retinaArt(p.series,true)}</span>
    <span><small>${esc(p.group.name)}</small><strong>${esc(p.title)}</strong></span></a>`).join('')}</div>
 </section>`;
}
function home(){
 const shortcuts=atlasLink('row studyLink',22)+(shown('resources')?`<a class="row studyLink" href="#resources">${icon('resources',22)}${esc(front.resourcesLink)} »</a>`:'');
 return `${banner()}
 ${blogHighlights()}
 <section class="sheet landing"><div class="intro"><h1>${esc(front.name)}</h1><span>${esc(front.affiliation)}</span>
 ${shortcuts?`<nav class="homeLinks" aria-label="읽을거리">${shortcuts}</nav>`:''}</div>
 ${lead(front.intro)}
 ${choices()}
 ${shown('publication')?`<div class="hGroup"><h2 class="row">${icon('publication',23)}${esc(front.recentHeading)}</h2><a href="#publication">${esc(front.papersLink)} »</a></div>
 ${papers.slice(0,3).map(p=>ext(pm(p),`${icon('page',16)}<span class="pt">${esc(p.title)}</span><span class="journal">${esc(p.journal)}</span><time>${esc(p.date.slice(0,7))}<span class="day">${esc(p.date.slice(7))}</span></time>`,'paper row')).join('')}`:''}
 </section>`
}
const memberPhoto=m=>m.photo||'fish.png';
const memberAlt=m=>!m.photo?'물고기 그림':m.photo.endsWith('/kuh.png')?'건국대학교병원 로고':m.name+' '+m.role+' 사진';
function members(){
 const group=section=>'<div class="profiles">'+membersData.map((m,i)=>{
  if(m.group!==section)return '';
  const hasPhoto=m.photo&&!m.photo.endsWith('/kuh.png');
  const picture=`<img src="${esc(memberPhoto(m))}" alt="${esc(memberAlt(m))}" class="${hasPhoto?'realPhoto':'symbol'}" decoding="async">`;
  return `<article class="profile">${hasPhoto?`<button class="portrait" data-portrait="${i}" aria-label="${esc(m.name)} 사진 크게 보기" title="사진 크게 보기">${picture}</button>`:`<div class="portrait">${picture}</div>`}
  <div class="bio"><h3>${esc(m.name)} ${m.degree?'<small>'+esc(m.degree)+'</small>':''}</h3><strong>${esc(m.role)}</strong><p>${esc(m.area)}</p></div></article>`
 }).join('')+'</div>';
 return `${heading('members','Members')}<h2 class="teamTitle">현재 구성원</h2>${group('현재 구성원')}<div class="hGroup"><h2>이전 구성원</h2></div>${group('이전 구성원')}<p class="info">${ext(root+'members','학력 및 상세 이력 ↗')}</p>`
}
function showPortrait(index){
 const m=membersData[index],box=$('#photoDialog');
 $('#photoLabel').textContent=m.name;
 $('#photoFull').alt=memberAlt(m);$('#photoFull').src=memberPhoto(m);
 box.showModal();
}
$('#photoDialog').addEventListener('click',e=>{if(e.target===$('#photoDialog')||e.target.closest('button'))$('#photoDialog').close()});


function research(sub){
 const topic=topics.find(t=>t.id===sub)||topics[0];
 const head=heading('research',study.subtitle);
 if(!topic)return head+'<p class="info">현재 표시할 연구 분야가 없습니다.</p>';
 const {id,name,question,description,url}=topic;
 const more=url?ext(url,esc(name+' '+study.sourceLabel)+' ↗'):'';
 return `${head}${lead(study.intro)}${choices(id)}
 ${question||description||more?`<section class="detail">${question?'<h2>'+esc(question)+'</h2>':''}${description?'<p>'+esc(description)+'</p>':''}
 ${more}</section>`:''}
 ${shown('publication')?`<div><a href="#publication">${esc(study.papersLink)} »</a></div>`:''}`
}
function pubItem(p){
 const doiUrl='https://doi.org/'+p.doi;
 const english=p.eng===p.eng.toUpperCase()?p.eng.slice(0,1)+p.eng.slice(1).toLowerCase().replace(/anti-vegf/g,'anti-VEGF'):p.eng;
 return `<article class="paperEntry">
  <div class="paperTitle">${icon('page',18)}${ext(pm(p),esc(english),'articleTitle')}</div>
  <div class="paperMeta"><div class="topicLine">${esc(p.title)}</div>
  <div class="authors" lang="en">${esc(p.author)}</div>
  <div class="journalRef" lang="en">${esc(p.cite||p.journal)}</div>
  <div class="sources">${p.id?ext(pm(p),'PubMed '+esc(p.id)+' ↗'):''}${p.doi?ext(doiUrl,'DOI '+esc(p.doi)+' ↗'):''}</div></div>
 </article>`
}
const years=[...new Set(papers.map(p=>p.date.slice(0,4)))];
const normalized=s=>s.toLowerCase().replace(/[\s·.,-]/g,'');
function inPaper(p,query){
 return normalized(Object.values(p).join(' ')).includes(query)
}
function publication(){
 return `${heading('publication','Publications',false)}
 <div class="pubFilters">
  <div class="row">
   <select aria-label="논문 연도" id="year"><option value="">전체 연도</option><option value="lab">2022년 이후</option><option value="pre">연구실 설립 전</option>${years.map(y=>'<option value="'+y+'">'+y+'년</option>').join('')}</select>
   <input id="paperQuery" aria-label="논문 검색" class="field" type="search" placeholder="제목, 저자, 학술지, DOI, PMID" autocomplete="off">
   <button class="smallBtn raised" data-act="resetPapers">초기화</button>
  </div>
  <div class="paperSummary"><span id="pubInfo" role="status"></span>${ext(scholar,'Google Scholar ↗')}${ext(root+'publication','Google Sites ↗')}</div>
 </div>
 <div class="pubList" id="pubs"></div>`
}
function filterPapers(){
 const y=$('#year').value,query=normalized($('#paperQuery').value.trim());
 const data=papers.filter(p=>(!y||(y==='lab'?+p.date.slice(0,4)>=2022:y==='pre'?+p.date.slice(0,4)<2022:p.date.startsWith(y)))&&inPaper(p,query));
 $('#pubInfo').textContent=y||query?'전체 '+papers.length+'편 중 '+data.length+'편':'전체 '+papers.length+'편';
 $('#pubs').innerHTML=years.map(year=>{
  const items=data.filter(p=>p.date.startsWith(year));
  return items.length?`<section><h2 class="paperYear">${year}<span>${items.length}편</span>${+year<2022?'<small>연구실 설립 전</small>':''}</h2>${items.map(pubItem).join('')}</section>`:''
 }).join('')||'<p class="info">조건에 맞는 논문이 없습니다. 연도를 바꾸거나 검색어를 줄여 보세요.</p>';
 view.scrollTop=0;
}


function resources(){
 const head=heading('resources','Resources',false);
 if(!tutorials.length)return head+'<p class="info">현재 표시할 학습자료가 없습니다.</p>';
 return head+tutorials.map(t=>ext(t.url,`${icon(t.icon,64)}
   <span class="guideText"><strong>${esc(t.title)}</strong><span>${esc(t.description)}</span></span>
   <span class="raised openGuide">${esc(t.button)} ↗</span>`,'guide')).join('')+
   (resourceNote?`<p class="info">${esc(resourceNote)}</p>`:'')
}
function links(){
 return heading('link','Links',false)+(useful.map(({title,url})=>ext(url,`${icon('link',24)}<div><b>${esc(title)} ↗</b><small>${esc(new URL(url).hostname)}</small></div>`,'result')).join('')||'<p class="info">현재 표시할 관련 링크가 없습니다.</p>')
}
function contact(){
 const {lead,email,phone,address,addressEn,url,linkTitle}=details;
 const row=(label,body)=>body?`<dt>${label}</dt><dd>${body}</dd>`:'';
 const mail=/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
   ?`<a href="mailto:${esc(email)}">${esc(email)}</a>`:esc(email);
 const number=phone.replace(/[\s().-]/g,'');
 const call=/^\+?\d+$/.test(number)?`<a href="tel:${number}">${esc(phone)}</a>`:esc(phone);
 const location=esc(address)+(addressEn?`<small lang="en">${esc(addressEn)}</small>`:'');
 const rows=row('연구책임자',esc(lead))+row('이메일',mail)+row('전화번호',call)+row('주소',location);
 return `${heading('contact','Contact')}<h2>${esc(identity)}</h2>
 ${rows?`<dl class="contactBox">${rows}</dl>`:''}${url?ext(url,esc(linkTitle||new URL(url).hostname)+' ↗'):''}`
}
function help(){
 return `${heading('help','VITA LAB',false)}
 <section class="detail"><h2>연구실 둘러보기</h2><p>바탕화면 아이콘이나 왼쪽 아래 시작 버튼을 한 번 누르면 각 메뉴를 열 수 있습니다. 창을 닫았다면 시작 메뉴에서 원하는 항목을 다시 선택하세요.</p>
 ${shown('publication')?`<h2>논문과 연구 주제 찾기</h2><p>검색에서 연구자 이름, 논문 주제, 연도 또는 PMID를 입력하세요. 논문 제목을 누르면 PubMed 또는 학술지 페이지가 새 탭에서 열립니다. 학술지에 실린 해와 온라인 발행 연도가 다를 때는 연구실의 기존 연도 구분을 따랐습니다.</p>`:''}
 ${shown('blog')?`<h2><a href="#blog">망막 블로그</a></h2><p>${esc(journal.labels().join(', '))}${journal.labels().length?' 연재를 읽을 수 있습니다. ':''}글 속의 번호를 누르면 해당 연구 자료가 새 탭에서 열립니다.</p>`:''}
 <h2>킬리피쉬 수조</h2><p>첫 화면 오른쪽 아래의 두 버튼으로 수조를 잠시 멈추거나 크게 볼 수 있습니다. 확대 화면에서 닫기 또는 Esc를 누르면 돌아옵니다. 기기의 동작 줄이기 설정을 켜면 재생 버튼을 누를 때까지 물고기가 멈춰 있습니다.</p>
 <h2>글자가 작게 보일 때</h2><p>보기 메뉴에서 큰 글씨를 선택하거나 창을 최대화하세요. 제목 표시줄을 두 번 눌러도 창 크기가 바뀝니다.</p>
 <p><a href="./editor.html">연구실 홈페이지 관리 ↗</a></p>
 <p>${ext(root+'home','VITA LAB 홈페이지 ↗')} · ${ext('https://github.com/quiple/galmuri','글꼴 Galmuri © Lee Minseo (SIL OFL 1.1) ↗')}</p></section>`
}
function search(){
 return `${heading('search','Search',false)}<div class="row searchrow"><input id="query" type="search" aria-label="검색어" class="field" placeholder="연구 주제, 이름, 논문 연도, PMID" autocomplete="off"><button class="smallBtn raised" data-act="clear">지우기</button></div><div id="count" class="info" aria-live="polite"></div><div id="results"></div>`
}
function lookup(){
 const norm=x=>x.toLowerCase().replace(/[\s·.,-]/g,''), key=norm($('#query').value);
 const terms=[['home','연구실 소개',front.name+' · '+front.affiliation+' · '+front.bannerTitle,front.intro,front.subtitle,'VITA LAB 망막 퇴행성 질환'],
 ['research',study.title,study.intro||study.subtitle,study.subtitle],...journal.terms(),
 ...topics.map(t=>['research/'+t.id,t.name,[t.english,t.question].filter(Boolean).join(' · '),t.description]),
 ...membersData.map(m=>['members',m.name,m.role+' · '+m.area]),
 ['contact','연락처',[details.lead,details.email,details.phone,details.address].filter(Boolean).join(' · '),details.addressEn,details.linkTitle],
 ['link','관련 사이트',useful.map(a=>a.title).join(' · ')]].filter(t=>t[0]==='home'||shown(t[0].split('/')[0]));
 const results=key?terms.filter(t=>norm(t.join(' ')).includes(key)).map(([id,label,info])=>`<a href="#${id}" class="result">${icon(id.split('/')[0],24)}<div><b>${esc(label)}</b><small>${esc(info)}</small></div></a>`):[];
 if(key&&shown('resources'))for(const t of tutorials){
  if(norm('resources 학습자료 튜토리얼 실습서 '+t.title+' '+t.description).includes(key))
   results.push(ext(t.url,`${icon(t.icon,24)}<div><b>${esc(t.title)} ↗</b><small>학습자료 · ${esc(t.description)}</small></div>`,'result'));
 }
 const records=key&&shown('publication')?papers.filter(p=>norm(Object.values(p).join(' ')).includes(key)):[];
 $('#count').textContent=!key?['연구실 정보',shown('blog')&&'블로그',shown('resources')&&'학습자료',shown('publication')&&'논문'].filter(Boolean).join(', ')+' 검색':results.length+records.length?'검색 결과 '+(results.length+records.length)+'건':'일치하는 결과가 없습니다. 다른 검색어를 입력해 보세요.';
 $('#results').innerHTML=results.join('')+'<div class="pubList">'+records.map(pubItem).join('')+'</div>';
}

const journal=makeJournal(posts,{esc,ext,heading,series});
const pages={home,members,research,publication,blog:journal.render,resources,link:links,contact,search,help};
let trail=[],pos=-1,openedBy;
function route(){
 const [id,sub]=location.hash.slice(1).split('/');
 if(allSections.includes(id)&&!shown(id))return 'home';
 if(id==='blog')return journal.title(sub)?'blog/'+sub:'blog';
 return Object.hasOwn(pages,id)?id+(id==='research'&&topics.some(t=>t.id===sub)?'/'+sub:''):'home';
}
function openWin(){
 win.hidden=false;$('#running').hidden=false;$('#running').classList.add('on');
 $('#icons').inert=matchMedia('(max-width:720px)').matches||win.classList.contains('max');
 if(painted)syncPlayback();
}
function minimize(close){
 win.hidden=true;$('#running').hidden=!!close;$('#running').classList.remove('on');$('#icons').inert=false;
 $('#start').focus({preventScroll:true});syncPlayback();
}
function maximize(){
 const isMax=win.classList.toggle('max'), btn=$('[data-act=max]');btn.title=isMax?'이전 크기로':'최대화';btn.setAttribute('aria-label',btn.title);openWin()
}
function render(){
 const path=route(),[id,sub]=path.split('/'),name=id==='research'?study.title:names[id];
 if(trail[pos]!==path){trail.splice(pos+1);trail.push(path);pos++}
 const detail=sub&&(id==='blog'?journal.title(sub):topics.find(t=>t.id===sub).name);
 const suffix=id==='home'?'': ' \\ '+name+(detail?' \\ '+detail:'');
 const title='VITA LAB  -  '+(id==='home'?front.name:name);
 $('#caption').textContent=title;$('#running span').textContent=title;
 $('#address .path').textContent='C:\\VITA LAB'+suffix;
 $('#statusText').innerHTML=icon('folder',15)+(id==='home'?'연구실 소개':esc(name));
 $('#back').disabled=pos<1;$('#next').disabled=pos===trail.length-1;
 document.title=(id==='blog'&&detail?detail+' | ':'')+title+' | '+front.affiliation;
 view.innerHTML=id==='home'?home():'<section class="sheet">'+pages[id](sub)+'</section>';
 if(id==='blog'&&!sub)journal.showIntro(view.querySelector('[data-blog-intro]'));
 if(failed.length){
  const note=document.createElement('p');
  note.className='info';note.setAttribute('role','alert');
  note.textContent=failed.join(' · ')+' 데이터를 불러오지 못했습니다. ';
  const retry=document.createElement('button');
  retry.className='raised smallBtn';retry.textContent='새로고침';
  retry.onclick=()=>location.reload();note.append(retry);view.prepend(note);
 }
 openWin();view.scrollTop=0;watchBanner();
 if(id==='publication'){$('#year').onchange=filterPapers;$('#paperQuery').oninput=filterPapers;filterPapers()}
 if(id==='search'){$('#query').oninput=lookup;lookup();$('#query').focus()}else view.focus({preventScroll:true});
}
function go(target){
 if(shown('blog')&&target.split('/')[0]==='blog'){
  location.assign(readerLink(target.split('/')[1]));return;
 }
 if(target===route())render();else location.hash=target
}
function hidePop(){
 pop.hidden=true;
 if(openedBy)openedBy.setAttribute('aria-expanded','false');
 openedBy=null;
}
function menu(button){
 if(button===openedBy){hidePop();return}
 hidePop();openedBy=button;button.setAttribute('aria-expanded','true');
 const key=button.dataset.menu;
 const item=(label,ico,action,isGo=false)=>`<button class="listItem" ${isGo?'data-go':'data-act'}="${action}">${icon(ico,key==='start'?26:18)}${label}</button>`;
 const nav=launcher.map(id=>id==='atlas'?atlasLink('listItem',key==='start'?26:18):item(names[id],id,id,true)).join('');
 const extra=item('킬리피쉬 수조','fish','tank')+item('검색','search','search',true)+item('도움말','page','help',true);
 const tankMenu=item('킬리피쉬 수조','fish','tank');
 const choices={start:(nav?nav+'<hr>':'')+extra,path:nav||extra,go:nav||extra,
 file:(shown('home')?item('내 연구실','home','home',true):'')+item('검색','search','search',true)+'<hr>'+item('창 닫기','folder','close'),
 view:item(win.classList.contains('max')?'이전 크기로':'최대화','home','max')+item('최소화','folder','min')+'<hr>'+item(view.classList.contains('large')?'기본 글씨':'큰 글씨','page','size')+'<hr>'+tankMenu,
 fav:ext(root+'home',icon('home',18)+'연구실 홈페이지 ↗','listItem')+ext(scholar,icon('publication',18)+'Google Scholar ↗','listItem')+(shown('link')?item('관련 사이트','link','link',true):''),
 help:item('사용 방법','page','help',true)+(shown('contact')?item('연락처','contact','contact',true):'')};
 pop.innerHTML=choices[key];pop.classList.toggle('startpop',key==='start');pop.hidden=false;
 const r=button.getBoundingClientRect();
 pop.style.left=Math.max(1,Math.min(innerWidth-pop.offsetWidth-3,r.left))+'px';
 pop.style.top=Math.max(1,Math.min(innerHeight-pop.offsetHeight-4,key==='start'?r.top-pop.offsetHeight-2:r.bottom))+'px';
 if(button.matches(':focus-visible'))pop.querySelector('.listItem')?.focus();
}
const actions={
 tank:expandTank,play:()=>{paused=!paused;syncPlayback()},
 resetPapers:()=>{$('#year').value='';$('#paperQuery').value='';filterPapers()},
 min:()=>minimize(false),max:maximize,close:()=>minimize(true),
 task:()=>win.hidden?openWin():minimize(false),
 back:()=>{if(pos>0)go(trail[--pos])},next:()=>{if(pos<trail.length-1)go(trail[++pos])},
 size:()=>view.classList.toggle('large'),
 clear:()=>{$('#query').value='';lookup();$('#query').focus()}
};
document.addEventListener('click',event=>{
 const b=event.target.closest('button');
 if(b?.dataset.portrait){hidePop();showPortrait(b.dataset.portrait);return}
 if(b?.dataset.menu){menu(b);return}
 const local=event.target.closest('a[href^="#"]');
 hidePop();
 if(local){event.preventDefault();go(local.hash.slice(1))}
 else if(b?.dataset.go)go(b.dataset.go);
 else if(b?.dataset.act)actions[b.dataset.act]();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&openedBy){openedBy.focus();hidePop()}
 if(!pop.hidden&&['ArrowDown','ArrowUp'].includes(event.key)){
 event.preventDefault();const btns=all('#pop .listItem'),at=btns.indexOf(document.activeElement);btns[(at+(event.key==='ArrowDown'?1:-1)+btns.length)%btns.length].focus()
 }
});
$('#titlebar').ondblclick=e=>{if(!e.target.closest('button'))maximize()};
all('[data-menu]').forEach(b=>{b.setAttribute('aria-controls','pop');b.setAttribute('aria-expanded','false')});
function clock(){const fmt=new Intl.DateTimeFormat('ko-KR',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Seoul',hour12:true});$('#clock').textContent=fmt.format(new Date())}

window.addEventListener('resize',()=>{hidePop();if(!win.hidden)openWin()});
// One renderer serves the home banner and the optional enlarged view.
const tank=$('#tank'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
let paused=quiet.matches,offscreen=false,watcher=null,painted=null;
function banner(){
 return `<div class="hero">
  <canvas id="lagoon" role="img" aria-label="아프리카 청록킬리피쉬가 헤엄치는 수조"></canvas>
  <div class="sign"><img class="word" alt="VITA LAB" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALUAAAAiCAYAAAAZMJhSAAACMElEQVR42u2cQU7EMAxFu2XDoWDBiTgWN+EMcAsWsOhoFkjVqG7s+P80SX8kSyCR73znTZm4apen59fVG8vDiMwdPVDel8rRIgfaW8v9gBVLUAvqrqG2hmfRnrmowdBkePfqREFj5kB7Y+69oAYVce+KEdWphY8NNcMbc+8P/QpqQS2oBXWbf6EnQd1bvar8lhK/vX9VQ72dixoMTU8u1Iep9qqd2Sf01TnqTVALakE9CtQvn7+7YQ3r7z2aGX0rV0YH8ZWBCTXbW/PaCWpBPSLUh35bQX2P+++PcTTXipJmVn8vV0ZnVKhR3hj6glpQC2oW1JFDhGeuJ1D6bI+9Qo3w1rx2glpQC+oO5qI3jKUzE9Q9tHOtQ/xpn9YrQK0rtaAW1II6fDNs7xBvGmP0Hq8ANeqOZY9Qs+/80vvUglpQjwS1647itueL7D0KakHdvMcvqAX11FC36j2i+r+CGtPXPxNqap9aUAvqaaAuHRq//9ZiHB0O/3/26HgiCrWlE4Xa492K7BrYdWR7Q625qnaCWlBPC/X20OhNYB0OZ4fac9gZFWqUt+6g/vhZi+GB2qPjiSjUR2tG6ZQiuwZ2HdneUGt23yYvHRq9UJcek0cZQ8KI1rGiR6g90KG8CWpBLagrvhGEGvPRZ/kyOtlckbwtdFBrYNeR7Q25ZkEtqKeDOvWmq8hzgB7zXp1Mrmhetg5qDew6sr2x1iyoBfVUUF/yHcU96CDfKT3L+7lb7P0NPftTk8JG3lUAAAAASUVORK5CYII=">
    ${front.bannerTitle===defaultHome.bannerTitle?'':'<strong class="bannerTitle">'+esc(front.bannerTitle)+'</strong>'}
    ${front.subtitle?'<p>'+esc(front.subtitle)+'</p>':''}</div>
  <div class="aquaTools">
   <button type="button" class="raised" data-act="play" aria-label="수조 일시정지"></button>
   <button type="button" class="raised" data-act="tank" aria-label="수조 크게 보기" title="수조 크게 보기"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M2 6V2H6 M10 2H14V6 M14 10V14H10 M6 14H2V10" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
  </div>
 </div>`
}
function syncPlayback(){
 const label=paused?'수조 재생':'수조 일시정지';
 for(const b of all('[data-act="play"]')){
  b.title=label;b.setAttribute('aria-label',label);
  b.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="'+(paused?'M3 1L15 8L3 15Z':'M3 2H7V14H3ZM10 2H14V14H10Z')+'"/></svg>';
 }
 const target=tank.open?$('#water'):$('#lagoon');
 const freeze=paused||document.hidden||(!tank.open&&(offscreen||win.hidden));
 if(!window.VitaTank)return;
 if(target!==painted){
  if(target)VitaTank.start(target,{banner:!tank.open,paused:freeze});
  else VitaTank.stop();
  painted=target;
 }else if(target)VitaTank.pause(freeze);
}
function watchBanner(){
 watcher?.disconnect();offscreen=false;
 const el=$('#lagoon');
 if(el&&window.IntersectionObserver){
  watcher=new IntersectionObserver(([e])=>{
   if(e.target!==$('#lagoon'))return;
   offscreen=!e.isIntersecting;syncPlayback();
  });
  watcher.observe(el);
 }
 syncPlayback()
}
function expandTank(){
 hidePop();if(!tank.open)tank.showModal();syncPlayback()
}
function closeTank(){
 if(tank.open)tank.close();
 if(location.hash==='#aquarium')history.replaceState(null,'',location.pathname+location.search+'#home');
 syncPlayback();
}
tank.addEventListener('cancel',e=>{e.preventDefault();closeTank()});
tank.addEventListener('click',e=>{if(!e.target.closest('[data-act="play"]'))closeTank()});
document.addEventListener('visibilitychange',syncPlayback);
quiet.addEventListener?.('change',e=>{paused=e.matches;syncPlayback()});
window.addEventListener('pagehide',()=>{if(window.VitaTank)VitaTank.stop();painted=null});
window.addEventListener('pageshow',syncPlayback);
function showAddress(){
 if(shown('blog')&&/^#blog(\/|$)/.test(location.hash)){
  location.replace(readerLink(location.hash.split('/')[1]));return;
 }
 hidePop();
 if(location.hash!=='#aquarium'&&tank.open)tank.close();
 render();if(location.hash==='#aquarium')expandTank();
}
window.addEventListener('hashchange',showAddress);
clock();setInterval(clock,10000);showAddress();

}
