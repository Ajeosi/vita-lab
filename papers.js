// The editable publication list is in papers.json.
function normalizePaper(row) {
 const p={};
 for(const key of ['title','date','eng','author','journal','cite','doi','id']){
  p[key]=String(row?.[key]??'').trim();
 }
 if(!/^[1-9]\d{3}(?:\.\d{2}){0,2}$/.test(p.date))throw Error('date');
 if(!/^[1-9]\d{0,9}$/.test(p.id))p.id='';
 p.doi=p.doi.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'');
 if(!/^10\.\d{4,9}\/[^\s"<>]+$/.test(p.doi))p.doi='';
 return p;
}
