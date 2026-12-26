// The editable directory is in members.json.
function normalizeMember(row) {
 const m={};
 for(const key of ['name','group','role','degree','area','photo']){
  m[key]=String(row?.[key]??'').trim();
 }
 try {
  const path=decodeURIComponent(m.photo);
  if(!/^\/vita-lab\/portraits\/[\p{L}\p{N}_-][\p{L}\p{N}\p{M} _.()-]*\.(?:jpe?g|webp|png)$/iu.test(path)){
   m.photo='';
  }else{
   m.photo='./portraits/'+encodeURIComponent(path.split('/').pop());
  }
 }catch{m.photo=''}
 return m;
}
