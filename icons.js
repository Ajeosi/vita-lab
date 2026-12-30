function icon(name, size=32) {
  const n = ['home','members','research','publication','blog','resources','oct','ihc','link','contact','ai','vision','fish'].includes(name) ? 32 : 16;
  const pix = Array.from({length:n},()=>Array(n).fill(''));
  const k='#101027',w='#fff',v='#f8f8e8',s='#c9c9c3',g='#888892',d='#505064',
    navy='#132f92',blue='#2453e9',sky='#52a5ff',ice='#b7eaff',aqua='#00ffff',
    green='#00834e',lime='#55df59',mint='#b7ff95',gold='#fba731',yellow='#ffdf48',cream='#ffffa7',
    red='#e24021',peach='#ffcc90',rose='#e08760',rust='#954423';
  function dot(c,x,y){if(x>=0&&y>=0&&x<n&&y<n)pix[y][x]=c}
  function rect(c,x,y,x2=x,y2=y){for(let j=y;j<=y2;j++)for(let i=x;i<=x2;i++)dot(c,i,j)}
  function line(c,x,y,u,t){
    const len=Math.max(Math.abs(u-x),Math.abs(t-y))||1;
    for(let i=0;i<=len;i++)dot(c,Math.round(x+(u-x)*i/len),Math.round(y+(t-y)*i/len));
  }
  function oval(c,x,y,r,h=r){
    for(let j=-h;j<=h;j++){
      let a=Math.round(r*Math.sqrt(1-j*j/(h*h)));
      rect(c,x-a,y+j,x+a,y+j);
    }
  }
  function poly(c,...pts){
    const ys=pts.map(p=>p[1]);
    for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
      let xs=[];
      pts.forEach(([x1,y1],i)=>{
        let [x2,y2]=pts[(i+1)%pts.length];
        if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(x2-x1)*(y-y1)/(y2-y1));
      });
      xs.sort((a,b)=>a-b);
      for(let i=1;i<xs.length;i+=2)rect(c,Math.round(xs[i-1]),y,Math.round(xs[i]),y);
    }
    pts.forEach(([x,y],i)=>line(c,x,y,...pts[(i+1)%pts.length]));
  }
  function bevel(x,y,u,t,fill=s,light=w,shade=g){
    rect(k,x,y,u,t);rect(shade,x+1,y+1,u-1,t-1);rect(light,x+1,y+1,u-2,t-2);rect(fill,x+2,y+2,u-2,t-2);
  }
  function paper(x,y,width,height,fold){
    const a=x+width-1,b=y+height-1;
    poly(k,[x,y],[a-fold,y],[a,y+fold],[a,b],[x,b]);
    poly(w,[x+1,y+1],[a-fold-1,y+1],[a-1,y+fold+1],[a-1,b-1],[x+1,b-1]);
    rect('#ccd4ef',a-1,y+fold+1,a-1,b-1);rect('#ccd4ef',x+1,b-1,a-1,b-1);
    rect(k,a-fold,y,a-fold,y+fold);rect(k,a-fold,y+fold,a,y+fold);
    if(fold>=2)poly(s,[a-fold+1,y+2],[a-2,y+fold-1],[a-fold+1,y+fold-1]);
  }
  function tinyPC(x,y) {
    bevel(x,y,x+9,y+7);rect(k,x+2,y+2,x+7,y+5);rect('#0098aa',x+3,y+2,x+7,y+4);
    rect(aqua,x+3,y+2,x+5,y+3);dot(w,x+3,y+2);
    rect(k,x+2,y+8,x+7,y+8);rect(g,x+3,y+7,x+6,y+7);
  }
  switch (name) {
    case 'blog':
      rect(k,4,3,24,30);rect(rust,5,4,23,29);rect(peach,6,4,22,28);
      rect(k,4,1,23,27);rect(w,5,2,22,26);rect(cream,6,3,21,25);
      for(let y=4;y<26;y+=5){rect(k,1,y,7,y+2);rect(s,2,y,6,y+1);line(w,2,y,5,y)}
      rect(navy,10,5,19,8);
      for(let y=11;y<=21;y+=3)rect(g,10,y,y<16?19:15,y);
      poly(k,[13,25],[14,19],[26,7],[30,11],[18,23]);
      poly(peach,[14,23],[15,20],[18,22]);
      for(let j=0;j<4;j++)line([rust,yellow,cream,gold][j],16+j,19+j,25+j,10+j);
      line(s,25,10,28,13);line(red,26,9,29,12);line(rose,26,8,29,11);
      break;
    case 'resources':
      for(const flip of [false,true]){
        const shape=(c,...pts)=>poly(c,...pts.map(([x,y])=>[flip?31-x:x,y]));
        shape(k,[0,6],[9,6],[15,9],[15,28],[7,25],[0,25]);
        shape(blue,[1,7],[9,7],[15,10],[15,26],[7,24],[1,24]);
        shape(k,[3,3],[9,3],[15,6],[15,24],[8,21],[3,21]);
        shape(cream,[4,4],[9,4],[14,7],[14,22],[8,20],[4,20]);
        shape(w,[4,4],[8,4],[13,6],[13,19],[8,18],[4,18]);
        for(let y=8;y<=16;y+=3){
          const x=flip?25:6;
          line(flip?g:navy,x,y,flip?19:12,y+1);
        }
      }
      rect(navy,14,25,17,27);rect(k,14,28,17,28);
      poly(k,[20,4],[24,2],[24,14],[22,12],[20,14]);
      rect(red,21,5,23,11);rect(gold,21,5,21,10);
      break;
    case 'oct':
    case 'ihc':
      bevel(9,25,22,29);rect(d,12,24,19,26);rect(g,12,25,18,25);
      bevel(0,2,31,24);rect(d,2,4,29,20);rect(k,3,5,28,19);rect(lime,25,22,27,22);
      if(name==='oct'){
        for(let x=3;x<=28;x++){
          const y=8+Math.round(4*Math.exp(-((x-16)**2)/18));
          rect(g,x,y,x,16);dot(w,x,y);dot(d,x,y+2);dot(s,x,15);dot(w,x,17);
        }
        line(lime,4,6,10,6);line(lime,4,6,4,9);
      }else{
        for(const [x,y,c] of [[6,9,lime],[12,14,red],[18,9,lime],[24,14,lime],[26,8,red],[5,16,red],[18,17,red]]){
          oval(c,x,y,2);oval(blue,x,y,1);dot(ice,x,y-1);
        }
        rect(yellow,9,11,15,11);rect(yellow,9,17,15,17);
        rect(yellow,9,12,9,16);rect(yellow,15,12,15,16);
      }
      break;
    case 'vision':
      poly(k,[0,15],[4,11],[11,7],[20,7],[27,11],[31,15],[31,16],[25,21],[19,24],[12,24],[6,21],[0,16]);
      poly(ice,[2,15],[6,12],[12,9],[19,9],[25,12],[29,15],[24,20],[19,22],[12,22],[7,20]);
      poly(w,[3,16],[8,12],[12,11],[19,11],[24,12],[28,16],[24,18],[19,20],[12,20],[8,19]);
      oval(k,15,15,8);oval(blue,15,15,7);oval(sky,15,16,6);oval(aqua,15,17,5);oval(navy,15,15,5);oval(k,15,15,4);oval(w,12,12,2);dot(w,17,17);rect(w,16,20,18,20);
      line(navy,5,8,3,6);line(navy,14,4,14,1);line(navy,24,7,26,4);
      line(gold,27,23,27,29);line(gold,24,26,30,26);rect(yellow,26,25,28,27);
      break;
    case 'fish':
      poly(k,[10,10],[15,5],[20,5],[24,12]);poly(red,[12,10],[15,6],[19,6],[23,12]);rect(gold,16,7,18,8);
      poly(k,[12,20],[14,26],[19,25],[22,19]);poly(gold,[13,20],[15,25],[19,24],[21,19]);line(red,16,24,20,22);
      poly(k,[20,15],[29,8],[31,10],[31,21],[29,23],[20,17]);poly(red,[22,15],[29,9],[30,11],[30,20],[29,22],[22,17]);
      line(gold,24,16,29,12);line(gold,25,17,29,19);rect(blue,29,12,29,19);
      poly(k,[0,15],[3,11],[9,9],[15,9],[24,13],[25,18],[14,23],[7,23],[2,20],[0,17]);
      poly('#048881',[1,15],[4,12],[9,10],[14,10],[23,14],[24,17],[14,22],[8,22],[3,19],[1,17]);
      poly('#32d8c4',[1,16],[5,13],[10,11],[14,11],[22,15],[23,17],[13,21],[8,21],[3,19]);
      poly(cream,[3,18],[9,19],[17,19],[14,21],[8,22],[4,20]);
      for(let x=11;x<22;x+=3){let y=x>17?15:13;rect(red,x,y,x+1,y+1);dot(rust,x-1,y+3);dot(aqua,x,y-1)}
      oval(k,6,15,2);dot(w,6,14);line(red,2,18,4,18);line('#008679',9,18,10,16);
      line(w,6,12,11,11);dot(w,14,11);dot(w,15,11);dot(blue,19,17);
      break;
    case 'ai':
      for(let i=6;i<=26;i+=4){
        rect(k,i,1,i+1,30);rect(s,i,2,i,29);
        rect(k,1,i,30,i+1);rect(s,2,i,29,i)
      }
      bevel(4,4,27,27,'#009c73',mint,'#126761');rect(k,7,7,24,24);rect(navy,8,8,23,23);line(blue,8,8,23,8);line(blue,8,8,8,22);dot(aqua,22,22);
      rect(w,10,13,11,19);rect(w,14,13,15,19);rect(w,11,11,14,12);rect(w,11,15,14,16);
      rect(aqua,17,11,21,12);rect(aqua,19,12,19,18);rect(aqua,17,18,21,19);dot(yellow,6,6);break;

    case 'home':
      bevel(4,19,27,25);rect(d,18,21,24,22);rect(k,18,21,23,21);
      rect(green,7,21,9,22);rect(lime,7,21,8,21);dot(red,13,22);
      rect(k,11,16,21,20);rect(g,12,17,20,19);rect(s,12,19,17,19);
      bevel(5,1,26,18);rect(v,7,3,24,16);rect(s,8,4,23,15);
      rect(d,8,4,23,14);rect(k,9,5,23,14);rect('#007c88',10,6,22,13);
      rect('#04bbcf',10,6,21,12);poly(aqua,[10,6],[19,6],[13,12],[10,12]);
      line(w,11,9,13,7);dot(w,11,7);dot(w,15,7);dot(green,22,16);
      poly(k,[5,24],[26,24],[30,28],[30,30],[1,30],[1,28]);
      poly(w,[6,25],[25,25],[28,28],[3,28]);rect(g,2,29,29,29);
      for(let j=0;j<2;j++)for(let i=0;i<10+j;i++)rect(d,6-j+2*i,26+j*2,6-j+2*i,26+j*2);
      rect(d,10,28,20,28);rect(s,5,27,26,27);
      break;
    case 'members': {
      const person=(x,y,body,hi,low,hair,shine)=>{
        const r=(c,a,b,u=a,t=b)=>rect(c,x+a,y+b,x+u,y+t);
        const l=(c,a,b,u,t)=>line(c,x+a,y+b,x+u,y+t);
        oval(k,x,y+19,9,6);r(k,-9,19,9,23);r(k,-7,24,7,24);r(k,-5,25,5,25);
        oval(low,x,y+19,8,5);r(low,-8,19,8,22);r(low,-6,23,6,23);r(low,-4,24,4,24);
        oval(body,x-1,y+19,7,4);r(body,-8,19,5,21);r(body,-5,21,4,23);
        l(hi,-7,18,-4,15);r(hi,-7,18,-6,20);r(hi,-5,16,-3,16);r(low,5,19,5,22);
        r(low,-5,20,-5,23);r(hi,-4,20,-4,22);l(w,-3,15,0,18);l(w,3,15,0,18);
        r(w,-1,17,1,19);r(w,0,20);r(rust,-2,12,2,15);r(peach,-1,14,1,16);
        oval(k,x,y+7,7,7);r(k,-5,4,5,11);r(k,-4,10,4,12);r(k,-3,12,3,13);r(k,-2,14,2,14);
        oval(hair,x,y+6,6,5);r(hair,-5,3,5,9);
        r(rose,-4,6,4,11);r(peach,-4,6,3,10);r(rose,-3,12,3,12);r(rose,-2,13,2,13);r(peach,-3,10,2,12);
        r(peach,-5,8,-5,9);r(rose,5,8,5,9);r(hair,-4,4,4,5);r(hair,-4,5,-3,6);
        l(hair,-2,6,1,3);l(hair,1,5,4,8);r(hair,3,5,4,6);r(shine,-3,2,1,2);r(shine,-4,3,-2,3);r(shine,-5,4);
        r(k,-2,8,-2,9);r(k,2,8,2,9);r(cream,-4,7);r(rust,-1,11,1,11);
      };
      person(21,1,'#00ae84','#7fffdb','#006750','#633223','#d98848');
      person(10,5,blue,sky,navy,'#2b294d','#666397');
      break;
    }
    case 'research':
      oval(k,16,16,11,12);oval(d,16,16,10,11);oval(s,15,15,10,10);oval(w,15,15,9,9);
      oval('#6a718d',15,16,8,8);oval('',15,16,7,7);
      rect('',0,0,13,24);rect('',13,18,15,22);
      rect(w,21,8,22,9);rect(g,24,13,24,17);
      poly(k,[7,25],[13,22],[24,22],[29,27],[29,30],[3,30],[3,28]);
      poly(g,[8,26],[14,23],[23,23],[28,28],[4,28]);rect(d,4,29,28,29);
      rect(s,9,26,24,27);rect(w,7,27,23,27);rect(navy,7,29,14,29);
      bevel(3,19,18,22,blue,ice,navy);rect(k,8,23,12,25);rect(gold,9,23,11,24);dot(yellow,9,23);
      rect(k,6,17,13,18);rect(aqua,7,17,12,17);
      poly(k,[12,8],[17,12],[11,17],[8,14]);line(gold,10,14,13,11);line(yellow,11,15,14,12);
      poly(k,[16,3],[22,9],[15,16],[9,10]);poly(navy,[16,4],[21,9],[15,15],[10,10]);
      line(ice,11,10,16,5);line(sky,12,11,17,6);line(blue,13,12,18,7);line(blue,14,13,19,8);
      poly(k,[18,3],[21,0],[25,4],[22,7]);line(g,20,3,21,2);line(w,21,4,22,3);line(g,22,5,23,4);
      oval(k,21,12,4);oval(g,21,12,3);oval(w,20,11,2);oval(blue,21,12,2);dot(ice,20,11);dot(navy,22,13);
      break;
    case 'publication':
      paper(2,7,21,24,5);rect(blue,4,12,8,14);rect(g,4,17,8,17);rect(g,4,20,8,20);rect(g,4,23,8,23);
      paper(6,4,21,24,5);rect(navy,8,9,12,22);rect(sky,8,10,9,21);
      paper(10,1,20,24,6);rect(navy,13,5,20,6);
      for(let i=0;i<4;i++)rect(i%2?sky:blue,13,9+2*i,i===3?22:26,9+2*i);
      rect(ice,13,17,19,21);rect(navy,13,17,13,21);rect(navy,13,21,19,21);
      rect(green,15,19,15,20);rect(blue,17,18,17,20);rect(red,19,17,19,20);
      rect(blue,21,17,26,17);rect(sky,21,19,26,19);rect(blue,21,21,24,21);
      break;
    case 'link': {
      oval(k,15,15,14);oval(k,16,16,14);oval(navy,15,15,13);oval(blue,14,14,12);oval(sky,12,11,9);
      oval(ice,11,9,6);
      poly(green,[6,7],[11,4],[16,5],[13,9],[11,9],[10,12],[14,13],[14,16],[9,14],[7,12]);
      poly(green,[13,15],[18,16],[20,18],[16,24],[16,27],[14,25],[14,22],[12,20],[12,17]);
      poly(green,[20,5],[24,7],[27,11],[24,10],[25,14],[23,15],[21,18],[19,15],[19,11],[17,10],[18,8]);
      poly(lime,[7,7],[11,4],[15,5],[12,8],[10,9],[9,12],[8,10]);rect(lime,10,12,12,13);
      poly(lime,[13,15],[18,17],[16,20],[14,20],[13,18]);poly(lime,[19,8],[22,6],[25,10],[22,9],[21,13],[19,12]);
      line(mint,8,7,11,5);line(mint,13,16,16,17);line(mint,19,8,21,7);
      rect(w,5,9,5,12);rect(w,4,10,6,11);dot(w,7,8);
      poly(k,[20,18],[30,23],[26,24],[29,29],[26,31],[23,26],[20,29]);
      poly(w,[21,20],[27,23],[24,23],[27,29],[26,29],[23,24],[21,26]);
      break;
    }
    case 'contact':
      poly(k,[1,11],[13,2],[18,2],[30,11],[30,28],[1,28]);
      poly(gold,[2,12],[13,3],[18,3],[29,12],[29,27],[2,27]);
      paper(6,1,20,21,4);rect(blue,9,5,16,6);rect(g,9,9,22,9);rect(g,9,12,20,12);rect(g,9,15,22,15);
      poly(k,[1,10],[15,21],[30,10],[30,29],[1,29]);poly(yellow,[2,12],[15,22],[29,12],[29,28],[2,28]);
      line(cream,2,12,2,27);line(w,2,12,13,21);line(gold,29,13,29,28);
      poly(rust,[2,27],[13,18],[18,18],[29,27],[29,28],[2,28]);
      poly(yellow,[2,28],[13,19],[18,19],[29,28]);line(w,2,28,13,19);line(cream,13,19,18,19);
      line(gold,18,19,29,28);rect(gold,3,28,29,28);rect(cream,9,24,22,24);rect(cream,11,22,20,23);rect(cream,13,20,18,21);
      break;
    case 'folder':
      rect(k,0,3,7,13);rect(k,1,2,6,2);rect(k,0,4,15,13);
      rect(yellow,1,3,6,5);rect(gold,1,5,14,12);rect(cream,1,3,5,3);
      rect(rust,1,6,14,6);rect(yellow,1,7,14,11);rect(cream,1,7,14,7);rect(w,1,7,1,12);
      break;
    case 'back':
    case 'next':
      poly(k,[0,7],[7,0],[7,4],[15,4],[15,11],[7,11],[7,15],[0,8]);
      poly(green,[1,7],[6,2],[6,5],[14,5],[14,10],[6,10],[6,13],[1,8]);
      poly(lime,[1,7],[6,2],[6,5],[14,5],[13,8],[5,8],[5,11]);
      line(mint,1,7,6,2);rect(mint,6,5,14,5);
      if(name==='next')pix.forEach(row=>row.reverse());
      break;
    case 'search':
      poly(k,[7,10],[10,7],[15,12],[15,14],[14,15],[12,15]);line(navy,10,9,14,13);line(sky,9,10,13,14);
      oval(k,5,5,5);oval(g,5,5,4);oval(ice,5,5,3);rect(w,3,3,5,4);rect(sky,6,6,7,7);
      break;
    case 'page':
      paper(2,0,12,16,4);rect(navy,4,3,7,4);
      for(let i=6;i<=12;i+=2)rect(blue,4,i,i===12?8:11,i);
      break;
    case 'start':
      [[red,'#ffad78'],[lime,mint],[blue,sky],[yellow,cream]].forEach(([a,b],i)=>{
        let x=i%2*8,y=(i>>1)*7;
        poly(k,[x,y+2],[x+6,y],[x+6,y+6],[x,y+8]);
        poly(a,[x+1,y+3],[x+5,y+2],[x+5,y+5],[x+1,y+6]);line(b,x+1,y+3,x+5,y+2);
      });
      break;
    case 'tray':
      rect(k,1,4,10,5);rect(k,1,4,2,10);tinyPC(6,0);tinyPC(0,7);
      break;
  }
  const paths={};
  pix.forEach((row,y)=>{
    for(let i=0,j;i<n;i=j){
      const color=row[i];j=i+1;
      while(j<n && row[j]===color)j++;
      if(color)paths[color]=(paths[color]||'')+'M'+i+' '+y+'h'+(j-i)+'v1H'+i+'z';
    }
  });
  return '<svg class="ico" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 '+n+' '+n+'" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">'+Object.entries(paths).map(([fill,d])=>'<path fill="'+fill+'" d="'+d+'"/>').join('')+'</svg>';
}
