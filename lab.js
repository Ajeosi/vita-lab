const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const root='https://sites.google.com/view/retinaworld/';
const scholar='https://scholar.google.com/citations?hl=ko&user=TGwUWhMAAAAJ&view_op=list_works&sortby=pubdate';
const names={home:'내 연구실',members:'구성원',research:'연구 분야',publication:'논문',blog:'망막 블로그',resources:'학습자료',link:'관련 링크',contact:'연락처',search:'검색',help:'도움말'};
const allSections=['home','members','research','publication','blog','resources','link','contact'];
const defaultHome={
 bannerTitle:'VITA LAB',subtitle:'Visual Innovation and Therapeutic Applications Lab',
 name:'시각혁신 연구실',affiliation:'건국대학교 의과대학',
 intro:'나이관련황반변성과 유전망막질환으로 저하된 시각 기능을 회복할 방법을 연구합니다.',
 blogLink:'망막 블로그',resourcesLink:'학습자료',recentHeading:'최근 논문 주제',papersLink:'논문 목록'
};
const defaultResearch={
 title:'연구 분야',subtitle:'Research',intro:'세 가지 접근법으로 퇴행성 망막 질환의 새로운 치료법을 찾습니다.',
 sourceLabel:'연구 소개 원문',papersLink:'논문 목록 열기'
};
// Pages CMS can omit cleared optional fields. A missing file uses the original copy.
function pageCopy(input,defaults){
 if(!input||typeof input!=='object'||Array.isArray(input))return defaults;
 const optional=['intro','subtitle'];
 return Object.fromEntries(Object.entries(defaults).map(([key,fallback])=>{
  const value=input[key];
  if(typeof value==='string'&&value.trim())return [key,value.trim()];
  return [key,optional.includes(key)?'':fallback];
 }));
}

// Only allow known icons, menu actions and external HTTPS destinations.
const textValue=v=>typeof v==='string'?v.trim():'';
const asList=value=>Array.isArray(value)?value.filter(row=>row&&typeof row==='object'):[];
const displayed=row=>row.visible!==false;
const pageIcons=['vision','fish','ai','research','oct','ihc','resources','publication','blog','link'];
const pageIcon=name=>pageIcons.includes(name)?name:'research';
function webAddress(value){
 const raw=textValue(value);
 if(!/^https:\/\/[^\s"<>]+$/i.test(raw))return '';
 try{
  const url=new URL(raw);
  return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';
 }catch{return ''}
}
function normalizeSite({home,research,resources,links,contact,menu,series}){
 const front=pageCopy(home,defaultHome),study=pageCopy(research,defaultResearch);
 const sections=menu?Array.from(new Set(asList(menu.items).filter(displayed)
   .map(m=>allSections.find(id=>names[id]===m.page)).filter(Boolean))):allSections;
 const used=new Set(),topics=[];
 // Keep existing shared addresses and avoid losing entries if a row was duplicated.
 const legacy=['vision','fish','ai'].filter(id=>research?.[id]).map(id=>({
   ...research[id],slug:id,icon:id,url:root+'research'
 }));
 const fields=asList(research?.topics??legacy);
 const reserved=new Set(fields.map(t=>textValue(t.slug)).filter(Boolean));
 for(const field of fields){
  const name=textValue(field.name),slug=textValue(field.slug);
  if(!name)continue;
  const explicit=/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
  const base=explicit?slug:encodeURIComponent(name);
  let id=base,n=2;
  while(used.has(id)||(reserved.has(id)&&(!explicit||id!==slug)))id=base+'-'+n++;
  used.add(id);
  if(displayed(field))topics.push({id,name,icon:pageIcon(field.icon),url:webAddress(field.url),
   english:textValue(field.english),question:textValue(field.question),description:textValue(field.description)});
 }
 const listing=items=>asList(items).filter(displayed).map(row=>({
  title:textValue(row.title),url:webAddress(row.url),icon:pageIcon(row.icon),
  description:textValue(row.description),button:textValue(row.button)||'자료 열기'
 })).filter(row=>row.title&&row.url);
 const details=Object.fromEntries(['lead','email','phone','address','addressEn','linkTitle']
   .map(key=>[key,textValue(contact?.[key])]));
 details.url=webAddress(contact?.url);
 const groups=Array.isArray(series)?asList(series).map(row=>({
  id:textValue(row.id),name:textValue(row.name),icon:pageIcon(row.icon)
 })).filter(row=>row.id.length<=80&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row.id)&&row.name):undefined;
 return {front,study,topics,sections,tutorials:listing(resources?.items),resourceNote:textValue(resources?.note),
  useful:listing(links?.items),details,series:groups};
}
