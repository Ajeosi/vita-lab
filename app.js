const email='hwlee@kuh.ac.kr',view=$('#view'),win=$('#win'),pop=$('#pop');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=(url,label,cls='ext')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const pm=p=>'https://pubmed.ncbi.nlm.nih.gov/'+p.id+'/';
papers.sort((a,b)=>b.date.localeCompare(a.date));
all('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon,+el.dataset.size||16));
$('#icons').innerHTML=sections.map(id=>`<button class="shortcut" data-go="${id}">${icon(id)}<span>${names[id]}</span></button>`).join('');
function heading(id,en,detail=true){
 return `<div class="subhead">${icon(id==='help'?'home':id,36)}<div><small>${en}</small><h1>${id==='publication'?'논문 목록':names[id]}</h1></div>${detail?ext(root+id,'Google Sites ↗'):''}</div>`
}
function choices(sel=''){
 return `<div class="choices">${topics.map(([id,ko,en])=>`<button class="choice row" data-go="research/${id}" ${sel===id?'aria-current="page"':''}>${icon(id,40)}<span><strong>${ko}</strong><small lang="en">${en}</small></span></button>`).join('')}</div>`;
}
function home(){
 return `<div class="hero"><img alt="VITA LAB" class="word" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALUAAAAiCAYAAAAZMJhSAAACMElEQVR42u2cQU7EMAxFu2XDoWDBiTgWN+EMcAsWsOhoFkjVqG7s+P80SX8kSyCR73znTZm4apen59fVG8vDiMwdPVDel8rRIgfaW8v9gBVLUAvqrqG2hmfRnrmowdBkePfqREFj5kB7Y+69oAYVce+KEdWphY8NNcMbc+8P/QpqQS2oBXWbf6EnQd1bvar8lhK/vX9VQ72dixoMTU8u1Iep9qqd2Sf01TnqTVALakE9CtQvn7+7YQ3r7z2aGX0rV0YH8ZWBCTXbW/PaCWpBPSLUh35bQX2P+++PcTTXipJmVn8vV0ZnVKhR3hj6glpQC2oW1JFDhGeuJ1D6bI+9Qo3w1rx2glpQC+oO5qI3jKUzE9Q9tHOtQ/xpn9YrQK0rtaAW1II6fDNs7xBvGmP0Hq8ANeqOZY9Qs+/80vvUglpQjwS1647itueL7D0KakHdvMcvqAX11FC36j2i+r+CGtPXPxNqap9aUAvqaaAuHRq//9ZiHB0O/3/26HgiCrWlE4Xa492K7BrYdWR7Q625qnaCWlBPC/X20OhNYB0OZ4fac9gZFWqUt+6g/vhZi+GB2qPjiSjUR2tG6ZQiuwZ2HdneUGt23yYvHRq9UJcek0cZQ8KI1rGiR6g90KG8CWpBLagrvhGEGvPRZ/kyOtlckbwtdFBrYNeR7Q25ZkEtqKeDOvWmq8hzgB7zXp1Mrmhetg5qDew6sr2x1iyoBfVUUF/yHcU96CDfKT3L+7lb7P0NPftTk8JG3lUAAAAASUVORK5CYII="><p lang="en">Visual Innovation and Therapeutic Applications Lab</p></div>
 <section class="sheet landing"><div class="intro"><h1>시각혁신 연구실</h1><span>건국대학교 의과대학</span></div>
 <p class="lead">나이관련황반변성과 유전망막질환으로 저하된 시각 기능을 회복할 방법을 연구합니다.</p>
 ${choices()}
 <div class="hGroup"><h2 class="row">${icon('publication',23)}최근 논문 주제</h2><a href="#publication">논문 목록 »</a></div>
 ${papers.slice(0,3).map(p=>ext(pm(p),`${icon('page',16)}<span class="pt">${p.title}</span><span class="journal">${p.journal}</span><time>${p.date.slice(0,7)}<span class="day">${p.date.slice(7)}</span></time>`,'paper row')).join('')}
 </section>`
}
function members(){
 const group=items=>items.map(([name,job,area,degree])=>`<div class="member"><div><strong>${name}</strong>${degree?'<br><small>'+degree+'</small>':''}</div><span>${job}</span><span>${area}</span></div>`).join('');
 return `${heading('members','Members')}<h2>현재 구성원</h2>${group(people)}<div class="hGroup"><h2>이전 구성원</h2></div>${group(alumni)}<p class="info">${ext(root+'members','학력 및 상세 이력 ↗')}</p>`
}
function research(sub){
 const [id,ko,en,q,body]=topics.find(a=>a[0]===sub)||topics[0];
 return `${heading('research','Research')}<p class="lead">세 가지 접근법으로 퇴행성 망막 질환의 새로운 치료법을 찾습니다.</p>${choices(id)}<section class="detail"><h2>${q}</h2><p>${body}</p>${ext(root+'research',ko+' 연구 소개 원문 ↗')}</section><div><a href="#publication">논문 목록 열기 »</a></div>`
}
function pubItem(p){
 return ext(pm(p),`${icon('page',19)}<div><b>${p.title}</b><span class="eng" lang="en">${p.eng}</span><small>${p.author} · ${p.journal} · ${p.date} · PMID ${p.id}</small></div><aside>PubMed ↗</aside>`,'pubrow')
}
const years=[...new Set(papers.map(p=>p.date.slice(0,4)))];
function publication(){
 return `${heading('publication','Publications',false)}
 <div class="row" style="flex-wrap:wrap;gap:14px"><select aria-label="논문 연도" id="year"><option value="">전체 연도</option>${years.map(y=>'<option>'+y+'</option>').join('')}</select>${ext(scholar,'Google Scholar ↗')}${ext(root+'publication','전체 논문 목록 ↗')}</div>
 <p class="info" id="pubInfo"></p><div class="pubList" id="pubs"></div>`
}
function filterPapers(){
 const y=$('#year').value, data=papers.filter(p=>p.date.startsWith(y));
 $('#pubInfo').textContent=(y||[...new Set([years.at(-1),years[0]])].join('–'))+'년 논문 '+data.length+'편의 주제를 요약했습니다. 각 항목을 누르면 PubMed에서 원제를 볼 수 있습니다.';
 $('#pubs').innerHTML=data.map(pubItem).join('');
}
function links(){
 return heading('link','Links',false)+useful.map(([text,url])=>ext(url,`${icon('link',24)}<div><b>${text} ↗</b><small>${new URL(url).hostname}</small></div>`,'result')).join('')
}
function contact(){
 return `${heading('contact','Contact')}<h2>건국대학교 의과대학 시각혁신 연구실</h2>
 <dl class="contactBox"><dt>연구책임자</dt><dd>이형우 교수</dd><dt>이메일</dt><dd><a href="mailto:${email}">${email}</a></dd><dt>주소</dt><dd>서울특별시 광진구 능동로 120 건국대학교병원 안과 (05029)<small lang="en">Department of Ophthalmology, Konkuk University Medical Center<br>120 Neungdong-ro, Gwangjin-gu, Seoul 05029, Republic of Korea</small></dd></dl>${ext(useful[1][1],'건국대학교병원 안과 ↗')}`
}
function help(){
 return `${heading('help','VITA LAB',false)}
 <section class="detail"><h2>연구실 둘러보기</h2><p>바탕화면 아이콘이나 왼쪽 아래 시작 버튼을 한 번 누르면 각 메뉴를 열 수 있습니다. 창을 닫았다면 시작 메뉴에서 원하는 항목을 다시 선택하세요.</p>
 <h2>논문과 연구 주제 찾기</h2><p>검색에서 연구자 이름, 논문 주제, 연도 또는 PMID를 입력하세요. 논문 제목을 누르면 PubMed가 새 탭에서 열립니다.</p>
 <h2>글자가 작게 보일 때</h2><p>보기 메뉴에서 큰 글씨를 선택하거나 창을 최대화하세요. 제목 표시줄을 두 번 눌러도 창 크기가 바뀝니다.</p>
 <p>${ext(root+'home','VITA LAB 홈페이지 ↗')} · ${ext('https://github.com/quiple/galmuri','글꼴 Galmuri © Lee Minseo (SIL OFL 1.1) ↗')}</p></section>`
}
function search(){
 return `${heading('search','Search',false)}<div class="row searchrow"><input id="query" type="search" aria-label="검색어" class="field" placeholder="연구 주제, 이름, 논문 연도, PMID" autocomplete="off"><button class="smallBtn raised" data-act="clear">지우기</button></div><div id="count" class="info" aria-live="polite"></div><div id="results"></div>`
}
function lookup(){
 const norm=x=>x.toLowerCase().replace(/[\s·.,-]/g,''), key=norm($('#query').value);
 const terms=[['home','연구실 소개','시각혁신 연구실 · 건국대학교 의과대학 · VITA LAB · 망막 퇴행성 질환'],
 ...topics.map(([id,k,e,q,t])=>['research/'+id,k,e+' · '+q,t]),...[...people,...alumni].map(([n,j,t])=>['members',n,j+' · '+t]),['contact','연락처','이형우 · '+email+' · 서울특별시 광진구 능동로 120'],['link','관련 사이트',useful.map(a=>a[0]).join(' · ')]];
 const results=key?terms.filter(t=>norm(t.join(' ')).includes(key)).map(([id,label,info])=>`<a href="#${id}" class="result">${icon(id.split('/')[0],24)}<div><b>${label}</b><small>${info}</small></div></a>`):[];
 const records=key?papers.filter(p=>norm(Object.values(p).join(' ')).includes(key)):[];
 $('#count').textContent=!key?'검색어를 입력하면 연구실 정보와 수록 논문을 함께 찾습니다.':results.length+records.length?'검색 결과 '+(results.length+records.length)+'건':'일치하는 결과가 없습니다. 다른 검색어를 입력해 보세요.';
 $('#results').innerHTML=results.join('')+'<div class="pubList">'+records.map(pubItem).join('')+'</div>';
}

const pages={home,members,research,publication,link:links,contact,search,help};
let trail=[],pos=-1,openedBy;
function route(){
 const [id,sub]=location.hash.slice(1).split('/');
 return Object.hasOwn(pages,id)?id+(id==='research'&&topics.some(t=>t[0]===sub)?'/'+sub:''):'home';
}
function openWin(){
 win.hidden=false;$('#running').hidden=false;$('#running').classList.add('on');
 $('#icons').inert=matchMedia('(max-width:720px)').matches||win.classList.contains('max');
}
function minimize(close){
 win.hidden=true;$('#running').hidden=!!close;$('#running').classList.remove('on');$('#icons').inert=false;
 $('#start').focus({preventScroll:true});
}
function maximize(){
 const isMax=win.classList.toggle('max'), btn=$('[data-act=max]');btn.title=isMax?'이전 크기로':'최대화';btn.setAttribute('aria-label',btn.title);openWin()
}
function render(){
 const path=route(),[id,sub]=path.split('/'),name=names[id];
 if(trail[pos]!==path){trail.splice(pos+1);trail.push(path);pos++}
 const suffix=id==='home'?'': ' \\ '+name+(sub?' \\ '+topics.find(t=>t[0]===sub)[1]:'');
 const title='VITA LAB  -  '+(id==='home'?'시각혁신 연구실':name);
 $('#caption').textContent=title;$('#running span').textContent=title;
 $('#address .path').textContent='C:\\VITA LAB'+suffix;
 $('#statusText').innerHTML=icon('folder',15)+(id==='home'?'연구실 소개':name);
 $('#back').disabled=pos<1;$('#next').disabled=pos===trail.length-1;
 document.title=title+' | 건국대학교 의과대학';
 view.innerHTML=id==='home'?home():'<section class="sheet">'+pages[id](sub)+'</section>';
 openWin();view.scrollTop=0;
 if(id==='publication'){$('#year').onchange=filterPapers;filterPapers()}
 if(id==='search'){$('#query').oninput=lookup;lookup();$('#query').focus()}else view.focus({preventScroll:true});
}
function go(target){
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
 const nav=sections.map(id=>item(names[id],id,id,true)).join('');
 const extra=item('검색','search','search',true)+item('도움말','page','help',true);
 const choices={start:nav+'<hr>'+extra,path:nav,go:nav,
 file:item('내 연구실','home','home',true)+item('검색','search','search',true)+'<hr>'+item('창 닫기','folder','close'),
 view:item(win.classList.contains('max')?'이전 크기로':'최대화','home','max')+item('최소화','folder','min')+'<hr>'+item(view.classList.contains('large')?'기본 글씨':'큰 글씨','page','size'),
 fav:ext(root+'home',icon('home',18)+'연구실 홈페이지 ↗','listItem')+ext(scholar,icon('publication',18)+'Google Scholar ↗','listItem')+item('관련 사이트','link','link',true),
 help:item('사용 방법','page','help',true)+item('연락처','contact','contact',true)};
 pop.innerHTML=choices[key];pop.classList.toggle('startpop',key==='start');pop.hidden=false;
 const r=button.getBoundingClientRect();
 pop.style.left=Math.max(1,Math.min(innerWidth-pop.offsetWidth-3,r.left))+'px';
 pop.style.top=Math.max(1,Math.min(innerHeight-pop.offsetHeight-4,key==='start'?r.top-pop.offsetHeight-2:r.bottom))+'px';
 if(button.matches(':focus-visible'))pop.querySelector('.listItem')?.focus();
}
const actions={
 min:()=>minimize(false),max:maximize,close:()=>minimize(true),
 task:()=>win.hidden?openWin():minimize(false),
 back:()=>{if(pos>0)go(trail[--pos])},next:()=>{if(pos<trail.length-1)go(trail[++pos])},
 size:()=>view.classList.toggle('large'),
 clear:()=>{$('#query').value='';lookup();$('#query').focus()}
};
document.addEventListener('click',event=>{
 const b=event.target.closest('button');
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
window.addEventListener('hashchange',()=>{hidePop();render()});
window.addEventListener('resize',()=>{hidePop();if(!win.hidden)openWin()});
clock();setInterval(clock,10000);render();
