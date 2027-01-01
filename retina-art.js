// A small indexed scene for each series. No remote assets or global SVG ids.
function retinaArt(series,compact=false) {
  let smallFish=false;
  const w=160, h=70, px=new Array(w*h);
  const {sin,cos,abs,round,floor,sqrt,min,max,PI}=Math;
  let seed=1729;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function dot(x,y,c) {
    if(smallFish){x=80+(x-80)*.56;y=35+(y-35)*.56}
    x=round(x); y=round(y);
    if(x>=0&&x<w&&y>=0&&y<h)px[y*w+x]=c;
  }
  function span(x,y,end,c) {
    for(let i=round(x);i<=round(end);i++)dot(i,y,c);
  }
  function oval(x,y,a,b,c) {
    for(let j=-b;j<=b;j++){
      const r=sqrt(1-(j/(b+.25))**2)*a;
      span(x-r,y+j,x+r,c);
    }
  }
  function line(x,y,u,v,c) {
    const n=max(1,round(max(abs(x-u),abs(y-v))));
    for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,c);
  }
  function star(x,y,r,c) {
    line(x-r,y,x+r,y,c);line(x,y-r-1,x,y+r+1,c);
    if(r>2)oval(x,y,1,1,c);
    dot(x,y,'fffdeb');
  }
  const tones=s=>s.split(' ');
  const ramp=(a,v)=>a[max(0,min(a.length-1,floor(v)))];
  const white='fffbe4',ink='10223f';
  function water() {
    const colors=tones('0b294f 103a60 0b4e72 09608a 097994 05959f 10adb0 27c7b8 5bddc7 98f2cf d9ffda');
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const z=x+y*.52,light=1-y/h;
      const sun=max(0,1-abs(z-90)/60);
      const shafts=(z>61&&z<76 || z>101&&z<109 || z>47&&z<50 || z>126&&z<147)?1.5:0;
      dot(x,y,ramp(colors,1+light*(4.4+3.8*sun+shafts)+(x+y&1)*.14));
    }
    for(let i=0;i<107;i++){
      const x=rand()*160,y=rand()**2*6;
      span(x,y,x+1+rand()*10,ramp(colors,5+rand()*6));
    }
    for(let i=0;i<86;i++)dot(rand()*160,rand()*63,ramp(colors,4+rand()*6));
    for(let x=0;x<w;x++) {
      const y=60-abs(x-80)*.14+sin(x/12)*2+sin(x/4);
      line(x,y,x,h,'0b4968');
      line(x,y+3+sin(x/4)*2,x,h,'103656');
    }
    for(let i=0;i<56;i++){
      const x=rand()*w,y=55+rand()*16;
      span(x,y,x+rand()*7,ramp(colors,1+rand()*3));
    }
    // Sinuous leaves and the shadow of the river bank.
    const leaves=tones('0c2546 0d4151 076258 13846c 12ab78 4acc77 8ce374 d3f795');
    function leaf(x,y,bend,length,broad,lit) {
      for(let i=0;i<length;i++){
        const p=i/length,t=x+bend*p+(sin(p*5.3)*length*.075);
        const a=broad*sqrt(sin(p*PI)),mid=t+sin(p*6)*a*.45;
        span(t-a,y-i,t+a,ramp(leaves,lit+2.7*p));
        span(t-a,y-i,mid,ramp(leaves,lit+1.3+3.4*p));
        if(i>length*.35)dot(t-a,y-i,ramp(leaves,lit+2.6+3.5*p));
      }
    }
    for(const side of [0,1]) {
      const k=side?-1:1,start=side?159:0;
      for(let i=0;i<20;i++){
        const d=rand()**2*39;
        leaf(start+k*d,68,k*(rand()-.4)*21,10+rand()*(46-d),1.5+rand()*2,rand()*1.7);
      }
      for(let i=0;i<9;i++) {
        const x=start+k*rand()*38,y=65+rand()*5;
        oval(x,y,7,4,ink);oval(x-1,y-2,5,2,'155170');
        span(x-3,y-4,x+1,'399692');
      }
      for(let i=0;i<17;i++)leaf(start+k*rand()*33,74,k*(rand()-.35)*14,7+rand()*17,1+rand()*2,.6+rand()*2.2);
    }
    for(const [x,y,r] of [[24,28,2],[20,20,1],[25,14,1],[128,14,2],[134,8,1],[116,56,1],[139,28,1],[47,53,1]]){
      dot(x-r,y,'a3f1de');dot(x+r,y,'62d6cd');dot(x,y-r,'e1ffe7');dot(x,y+r,'56cebf');
      if(r===2){dot(x-1,y-1,white);dot(x+1,y-1,'8aeeee');dot(x+1,y+1,'48c6ca');dot(x-1,y+1,'68d7ce')}
    }
    star(36,19,2,'d7ffdd');star(86,11,1,'d7ffdd');star(134,41,2,'a1f8d9');
    // Rounded tail fan, paired fins and alternating rows of scales.
    smallFish=compact;
    const gold='ffcc4e',ripe='f64c36',red='ad364a',aqua='41efbf',pearl='aeffe0';
    for(let x=98;x<=127;x++)for(let y=-15;y<=15;y++){
      const p=(x-98)/29,edge=5+10*sin(p*PI*.54);
      const r=p+.45*(y/15)**2;
      if(r>1||abs(y)>edge)continue;
      const ray=cos(32*Math.atan2(y,x-93));
      const c=abs(y)>edge-1||r>.93?ink:r>.82?'293051':r>.6?ray>.25?'ffed78':gold:r>.33?ray<-.4?red:ripe:ray>.25?'11bcab':red;
      dot(x,35+y,c);
    }
    for(let x=64;x<=105;x++){
      const d=sin(PI*(x-64)/41)**.65;
      for(const side of [-1,1]){
        const size=5+14*d+(side>0?1:0);
        for(let j=0;j<=size;j++){
          const ray=floor(x-j*.5)%5;
          let c=side<0?(ray<2?red:'0babab'):(ray===1?'ff8941':gold);
          if(size-j<1)c=ink;
          else if(size-j<3)c=side>0?ripe:gold;
          else if(size-j<5)c=side>0?gold:red;
          dot(x,35+side*j,c);
        }
      }
    }
    const scales=tones('16a893 31deb1 48f7c3 1bd1b3 1bd1b3 139f9e 0b858e 106283 14476c');
    for(let i=0;i<=71;i++){
      const x=34+i, taper=max(0,i-23)/48;
      const top=round(31-9*sin(min(1,i/23)*PI/2)+9*taper**1.6);
      const bottom=round(32+16*sin(min(1,i/22)*PI/2)**.77-8*taper);
      for(let y=top;y<=bottom;y++){
        const depth=(y-top)/(bottom-top),u=y+round(i*.024);
        let c=ramp(scales,depth*9);
        if(i>17){
          const band=(i+round(sin(u*.41)*1.9)+floor(u/3)%2*2)%7;
          if(band<3&&u%3!==0)c=depth<.57?ripe:red;
          else if(band===4&&u%3===0)c=depth<.63?pearl:aqua;
        }
        if(y===top||y===bottom||i===0)c=ink;
        else if(y===top+1)c=pearl;
        else if(y===bottom-1)c=depth>.65?'215573':ink;
        dot(x,y,c);
      }
    }
    for(let j=0;j<14;j++){
      const x=52+sin(j*.27)*3;
      dot(x,30+j,'0b6378');dot(x+1,30+j,pearl);
    }
    for(let j=0;j<=8;j++){
      const x=56+j*.7,length=round(9*sin((j+.6)*PI/9.6)**.6);
      span(x,36+j,x+length,ink);
      if(j<8)span(x+1,36+j,x+length-1,j%2?gold:'ff8052');
    }
    line(35,33,40,34,ink);line(38,36,44,40,pearl);
    oval(45,31,5,5,ink);oval(45,31,4,4,gold);oval(45,31,3,3,ink);
    dot(44,29,white);dot(43,30,white);dot(47,32,'48d4cd');
  }

  function sky(circuit) {
    const space=tones('110f39 191449 211c5e 2b2674 373786 444a9c 5658b4 6d70c6 8799d9 99c7ed aeeaf2');
    const cells=[[29,40,'234584 097ea2 0abbc0 3fe3c5 9affd6'],[80,25,'662c73 bf4967 f0804d ffbe47 ffef8c'],[129,43,'503277 a94999 ee7284 ffa38a ffd7b1']];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=x+(y-25)*.39;
      let v=2.8-y*.039+sin(x*.055+y*.04)*.68+sin(y/10+x/14)*.52;
      if(y<42){
        const beams=max(0,1-abs(u-80)/29)*3+(abs(u-80)<4?3:0)+(abs(u-67)<2||abs(u-89)<1?1.5:0);
        v+=beams*(1-y/42);
      }
      for(const [cx,cy] of cells)v+=max(0,1-((x-cx)/28)**2-((y-cy)/20)**2)*1.6;
      dot(x,y,ramp(space,v+(x+y&1)*.2));
    }
    for(let i=0;i<160;i++)dot(rand()*w,rand()*h,ramp(space,3+rand()*7));
    for(const [x,y,r] of [[12,14,2],[39,9,1],[62,47,2],[109,12,2],[147,16,1],[88,57,2],[107,62,1],[154,49,2],[10,55,1]])star(x,y,r,'97dfe9');
    for(const x of [53,64,71,79,83,91,99]){
      const length=round(4+rand()*13);
      line(x+9,0,x+9-length*.4,length,rand()>.5?'96ceee':'5776c1');
      if(x===79||x===91)star(x+9-length*.4,length,1,white);
    }
    if(!circuit){
      for(let i=-54;i<=54;i++){
        const s=cos(i*PI/109)**.8;
        if(abs(i)>53)continue;
        const t=round(34-22*s),b=round(34+22*s);
        line(i+80,t,i+80,b,'110f39');
        if(b-t>6)line(i+80,t+3,i+80,b-3,'bef3f1');
        if(b-t>11)line(i+80,t+3,i+80,t+6,'77aee3');
        dot(i+80,t-1,'68fed0');
        if(abs(i)<40)dot(i+80,b+1,'6175c3');
      }
      oval(80,34,22,21,'151948');oval(80,34,20,19,'0ebea5');
      for(let i=0;i<76;i++){
        const a=i*PI/38,r=14+rand()*4;
        line(80+cos(a)*10,34+sin(a)*10,80+cos(a)*r,34+sin(a)*r,i%2?'1185ac':'7df9d2');
      }
      oval(80,34,11,11,'110f39');oval(74,27,4,4,white);
      star(87,39,3,'ffdf70');star(119,21,3,white);star(37,48,2,'9bfad4');
      return;
    }
    // Distant fibres, then broad luminous branches tapering into fine tips.
    for(let j=0;j<9;j++)for(let i=0;i<w;i++){
      dot(i,54+sin(i*.11+j)*6+j*2,space[2+j%3]);
    }
    for(const [cx,cy,palette] of cells){
      const c=tones(palette);
      function twig(x,y,angle,length,level) {
        const count=round(length*1.35);
        for(let k=0;k<count;k++){
          const p=k/count,r=(1-p)*(level*.85)+.16;
          angle+=(rand()-.5)*.29;
          x+=cos(angle)*.82;y+=sin(angle)*.82;
          const depth=round(r);
          if(depth>0)oval(x,y,depth,depth,c[1]);
          if(depth>1)oval(x,y,depth-1,depth-1,c[2]);
          dot(x,y,c[level?3:2]);
          if(level>0&&k===floor(count*.62))twig(x,y,angle+(rand()<.5?-1:1)*(.63+rand()*.64),length*.42,level-1);
        }
        if(level>0){
          const split=.35+rand()*.42;
          twig(x,y,angle+split,length*.58,level-1);
          twig(x,y,angle-split,length*.55,level-1);
        }else if(rand()>.58){
          oval(x,y,1,1,c[2]);dot(x,y,c[4]);
        }
      }
      for(let i=0;i<7;i++) {
        const a=(i+.22)*PI*2/7+rand()*.27;
        twig(cx,cy,a,11+abs(cos(a))*3+rand()*3,2);
      }
      for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){
        const a=Math.atan2(j,i),d=sqrt(i*i+j*j);
        const r=7.7+sin(a*5)*1.2+cos(a*3)*.6;
        if(d<r)dot(cx+i,cy+j,r-d<1?c[3]:d>4?c[2]:c[1]);
      }
      oval(cx,cy,6,6,c[3]);oval(cx,cy,5,5,c[4]);
      oval(cx+1,cy+1,3,3,c[1]);oval(cx+1,cy+1,2,2,c[0]);
      span(cx-3,cy-3,cx,white);dot(cx-4,cy-2,white);dot(cx,cy,white);
      for(let i=0;i<9;i++){
        const a=rand()*PI*2;
        dot(cx+cos(a)*6,cy+sin(a)*6,c[4]);
      }
    }
    star(53,33,3,white);star(104,34,3,white);
  }
  if(series==='aging')water();else sky(series==='circuit');
  const paths=new Map();
  for(let y=0;y<h;y++)for(let x=0;x<w;){
    const c=px[y*w+x],start=x;
    while(x<w&&px[y*w+x]===c)x++;
    paths.set(c,(paths.get(c)||'')+'M'+start+' '+y+'h'+(x-start));
  }
  let art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" width="320" height="140" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><g transform="translate(0 1) scale(2)" fill="none" stroke-width="1" stroke-linecap="butt">';
  for(const [tone,d] of paths)art+='<path stroke="#'+tone+'" d="'+d+'"/>';
  return art+'</g></svg>';
}
