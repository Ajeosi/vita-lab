/* VITA LAB • quiet pool. Hand-painted pixel renderer, no external assets. */
window.VitaTank = (() => {
  const {sin,cos,round,floor,sqrt,abs,min,max,PI}=Math, tau=PI*2;
  let canvas,ctx,W,H,im,pixels,back,front,frame,seed,grass,bubbles,shoal,dust;
  let last,elapsed,oldW,oldH,banner,paused,observer;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const mix=(a,b,p)=>a+(b-a)*p;
  const clamp=t=>max(0,min(1,t));
  const rgb=(r,g,b)=>(255<<24)|(round(b)<<16)|(round(g)<<8)|round(r);
  const palette=s=>s.split(' ').map(k=>rgb(parseInt(k.slice(0,2),16),parseInt(k.slice(2,4),16),parseInt(k.slice(4,6),16)));
  const water=palette('0b224d 0a345c 0b4570 095580 096894 0a7e9e 0b91a8 0da7b5 1abccb 4acfca 7bdfcf acf7db f3ffe8');
  const stone=palette('071735 102447 243860 315576 467592 68989c 86beb3 b6e3bd');
  const sand=palette('154571 236789 397d94 509799 6daf9e 85c1a3 a7d29f bddfa7 e6ebb3 fff5ba');
  const leaves=['062544 073950 085564 0c7171 129178 1bac79 40c984 83e374 c1fe8e',
    '071a3c 0e2b53 0e4762 076477 157e80 279e83 4fb28a 79da80 d4ec89',
    '06243f 073344 005051 066f64 149957 53b850 93d45c c9ec76 f9ff9a'].map(palette);
  const foam=palette('226997 49afc5 7ddde0 b5fff2 fffff2');
  const fish=palette('08122b 172038 233251 5d3050 8c2d4a c33135 f3462f ff8452 ffc546 fbea75 fff8bf fffff4 105566 068084 12a89d 29d8bc 63f4ce a0ffe6 589895 708da2 2393c2 26c5db 85e3ff f9bf99');
  const dye=[fish,fish.map((c,i)=>[8,9,10].includes(i)?fish[i-2]:c),fish.map((c,i)=>[14,15,16].includes(i)?fish[i+6]:c)];
  // Small, distant fish pick up the water's blue-green cast.
  const haze=(a,t)=>rgb(mix(a&255,13,t),mix((a>>8)&255,135,t),mix((a>>16)&255,159,t));
  function pt(x,y,c){
    x=round(x); y=round(y);
    if(x>=0&&x<W&&y>=0&&y<H)pixels[x+y*W]=c;
  }
  function run(x,y,u,c){
    y=round(y);
    if(y<0||y>=H)return;
    x=max(0,round(x));u=min(W-1,round(u));
    for(let j=y*W+x,e=y*W+u;j<=e;j++)pixels[j]=c;
  }
  function disk(x,y,a,b,c){
    for(let j=-floor(b);j<=b;j++){
      let l=a*sqrt(1-j*j/(b*b));
      run(x-l,y+j,x+l,c);
    }
  }
  function stroke(x,y,a,b,c){
    let n=max(1,round(max(abs(a-x),abs(b-y))));
    for(let i=0;i<=n;i++)pt(mix(x,a,i/n),mix(y,b,i/n),c);
  }
  // Broad diagonal sun shafts. Dither the ramps with a 4x4 ordered pattern.
  function pool(){
    const order=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],shafts=[];
    for(let i=0;i<9;i++)shafts.push([rand()*1.33,.008+rand()*.042,.5+rand()*1.4]);
    if(banner)shafts.push([.70,.035,2.2],[.758,.009,1.9],[.818,.02,2.0],[.902,.012,1.2]);
    for(let y=0;y<H;y++){
      let v=y/H;
      for(let x=0;x<W;x++){
        let q=x/W+v*(banner?.58:.39)*H/W,shade=max(0,1-v*1.31);
        let lum=8.9-7.4*v+1.2*cos(4*(q-.64))-.65*cos(9*(q-.2));
        if(banner)lum+=.5-3*clamp((.71-x/W)*2.6);
        for(const [u,s,w] of shafts)lum+=shade*w*clamp(2-abs(q-u)/s);
        let level=lum+order[(x&3)+4*(y&3)]*.049;
        pt(x,y,water[max(0,min(12,floor(level)))]);
      }
    }
    for(let i=0;i<W*.56;i++){
      let x=rand()*W,y=rand()**2*H*.081;
      let end=x+1+rand()*12,highlight=7+floor(rand()*6);
      run(x,y,end,water[highlight-(banner?round(3*clamp((.7-x/W)*2.6)):0)]);
    }
    for(let tier=0;tier<2;tier++){
      for(let x=0;x<W;x++){
        let z=x/W,y0=H*(.68+.10*tier+.055*sin(z*16+tier)+.024*cos(z*43)+.13*sin(PI*z));
        let c=water[3-tier];
        for(let y=y0;y<H;y++)pt(x,y,c);
        if(rand()<.22){
          let len=rand()*H*(.28-.19*sin(PI*z));
          for(let k=0;k<len;k++){
            let a=x+sin(k*.08+z*22)*k*.1;
            run(a-1,y0-k,a+1,c);
            if(k%4===0){
              let s=k%8===0?-1:1;
              stroke(a,y0-k,a+s*(2+rand()*5),y0-k-5,c);
              stroke(a,y0-k,a+s*(3+rand()*5),y0-k-4,c);
            }
          }
        }
      }
    }
    for(let y=floor(.69*H);y<H;y++){
      let amount=(y/H-.7)/.3;
      for(let x=0;x<W;x++){
        let z=x/W;
        if(amount<.28+.06*sin(z*14)+.04*cos(z*19))continue;
        let value=3.6+2.7*sin(z*PI)-abs(amount-.68)*6+.5*cos(x*.04+y*.25)+rand()*.9;
        pt(x,y,sand[max(0,min(8,floor(value)))]);
      }
    }
    for(let j=0;j<W*1.35;j++){
      let z=rand(),x=W*z,y=(.82+.18*rand())*H;
      let hue=floor(2+rand()*4+sin(z*PI)*2);
      run(x,y,x+rand()**3*10,sand[hue]);
    }
  }
  function boulder(x,y,a,b,deep){
    let lean=rand()*.32-.16,tilt=rand()*.12;
    disk(x+3,y-1,a*1.2,b*.18,stone[deep+1]);
    for(let i=-round(a);i<=a;i++){
      let z=i/a;
      let h=b*min(1+z*tilt,1.24-abs(z+.15)*.65,(1.06-abs(z))*(z>0?2.1:2.6));
      let side=min(1,(1-abs(z))*.8);
      for(let j=0;j<h;j++){
        let u=j/b,v=u+lean*z,idx=(v>.82-z*.1?4:v>.65+z*.3&&z<.14?3:v>.28-z*.4&&z<.38?2:v>.23+z*.23?1:0);
        if(z>.51&&u<.6)idx=0;
        if(j>h-1.6&&z<.6)idx=5;
        else if(j<h*.84&&rand()<.08)idx=max(0,idx-1);
        if(side<.05)idx=min(idx,2);
        pt(x+i,y-j,stone[deep+idx]);
      }
    }
  }
  function frond(a,t){
    let {x,y,dx,h,r,angle,pal,light}=a;
    for(let j=0;j<h;j++){
      let u=j/h;
      let mid=x+dx*u**1.2+r*(sin(angle+u*6+t*.77)-sin(angle))*u*.87;
      let width=max(.04,r*sqrt(sin(PI*u))*(.8+.23*sin(angle+9*u)));
      let c=max(0,min(6,floor(light+3.4*u+1.1*sin(angle+u*6))));
      let side=mid+width*sin(u*5+angle)*.68;
      run(mid-width,y-j,mid+width,pal[c]);
      run(mid-width,y-j,side,pal[c+1]);
      if(u>.39)pt(mid-width,y-j,pal[c+2]);
    }
  }
  function tuft(x,y,h,count,dynamic,light){
    for(let i=0;i<count;i++){
      let length=(.45+rand()*.58)*h;
      let a={x:x+rand()*h*.18,y,dx:(rand()-.5)*h*.67,h:length,r:1+rand()*h*.064,
        angle:rand()*tau,pal:leaves[floor(rand()*3)],light:light+rand()*1.8};
      if(dynamic)grass.push(a);else frond(a,0);
    }
  }
  function bed(){
    for(let side=0;side<2;side++){
      let sign=side?-1:1,edge=side?W:0;
      for(let n=0;n<12;n++){
        let z=rand()*(banner?.34:.42);
        tuft(edge+W*z*sign,H*.82,H*(.08+.6*(.42-z))*rand(),6,false,1);
      }
      tuft(edge+sign*W*.016,H*.91,H*(side?(banner?.74:.56):.7),14,false,1.3);
      tuft(edge+sign*W*.11,H*.90,H*(side?(banner?.26:.44):.34),8,false,1.7);
      for(let n=0;n<9;n++){
        let z=rand()*.28,r=(.26-z*.64)*min(W,H);
        boulder(edge+sign*W*z,H*(.86+.04*rand()),r*.53,r*(rand()*.7+.35),1);
      }
    }
    for(let i=0;i<W*.10;i++){
      let x=rand()*W,y=H*(.84+rand()*.16),r=rand()**2*3+1;
      if(abs(x/W-.5)>.28)r*=2;
      boulder(x,y,r*1.6,r,1);
    }
    back=pixels.slice();
    pixels.fill(0);
    for(let side=0;side<2;side++){
      let sign=side?-1:1,edge=side?W:0;
      tuft(edge+sign*W*.037,H*.96,H*(side?.36:.28),9,true,2.7);
      tuft(edge+sign*W*.19,H*.96,H*(side?(banner?.16:.22):.19),7,true,2.2);
      for(let n=0;n<11;n++){
        let z=.32-n*.031;
        let r=(.056+rand()*.18)*(1-z*2)*min(W,H);
        boulder(edge+sign*z*W,H*(.99+.025*rand()),r,r*.7,0);
        if(n%3===0)tuft(edge+sign*z*W,H*1.01,H*(.06+rand()*.11),6,false,.6);
      }
    }
    front=[];
    for(let j=0;j<pixels.length;j++)if(pixels[j])front.push(j);
    front=Uint32Array.from(front.flatMap(j=>[j,pixels[j]]));
  }
  // A turning fish is a chain of elliptical sections. The spine bends into
  // depth, with the wave travelling from the caudal peduncle to the fin.
  function swim(f,t){
    const {size:s,theta,base,phase,rate,colors:c}=f;
    let a=theta+t*rate+.037*sin(t*1.73+phase),sn=sin(a),cs=cos(a);
    let thetaView=cs/sqrt(cs*cs+.011);
    let length=88*s,dist=(W-length)*.475;
    let x=round(W*.5+dist*sn),y=round(H*(base+.038*sin(2.15*a+phase)+.009*sin(1.37*t+phase)));
    let speed=abs(cs),beat=t*(9.7+1.3/s)+phase+1.4*sin(t*1.7+phase);
    let roll=.046*cos(2.15*a+phase)+.025*cos(t*1.37+phase);
    if(banner){
      // The large male holds position against the current. The smaller
      // fish turn in shallow, separate arcs above and below its path.
      if(f.hero){
        thetaView=-cos(.145+.110*sin(t*.66+.8));
        speed=.69+.16*sin(.71*t+.2);
        x=round(W*(.743+f.span*sin(t*.47+.38)+.008*sin(t*1.22+.4)));
        y=round(H*(base+.017*sin(t*.84+.5)+.005*sin(t*1.81)));
        roll=.025+.036*sin(t*1.12);
        beat=7.6*t+.75*sin(1.37*t)+.4;
      }else{
        x=round(W*(f.mid+f.span*sn));
        y=round(H*(base+.012*sin(2.15*a+phase)+.004*sin(1.27*t+phase)));
        beat*=.78;
      }
    }
    let hor=-thetaView,depth=sqrt(1-hor*hor);
    let pos=[],ht=[];
    for(let i=0;i<=90;i++){
      let k=clamp((i-30)/58);
      let sweep=(.32+.58*speed)*k*k*sin(beat-k*4.2);
      let axis=hor*cos(sweep)+depth*sin(sweep);
      pos[i]=i===0?x-hor*38*s:pos[i-1]+axis*s;
      ht[i]=y+(i-38)*s*roll+s*.9*k*k*cos(beat-k*4.2);
    }
    const use=(i,v,col,z=0)=>{
      let px=pos[i]+z*depth*s,py=ht[i]+v*s;
      if(s>1)run(px-(s-1)*.5,py,px+(s-1)*.5,c[col]);
      else pt(px,py,c[col]);
    };
    const fillet=(i,lo,hi,hue)=>{
      for(let j=round(lo*s);j<=round(hi*s);j++)use(i,j/s,hue(j/s));
    };
    // A rounded fan with a dark terminal band and yellow or vermilion edge.
    for(let i=88;i>=59;i--){
      let q=(i-59)/29,spread=(.91+.07*sin(beat-2));
      let b=(4.5+9.3*sin(1.78*q))*spread;
      for(let j=-round(b*s);j<=round(b*s);j++){
        let v=j/s,r=q+.32*(v/13)**2;
        if(r>1)continue;
        let ray=sin(Math.atan2(v,i-49)*36+1.5);
        let col=r>.83?(r>.97?0:ray<-.5?2:1):r>.57?(r>.77?8:ray>.2?9:8):r>.28?(ray<-.46?4:ray>.72?7:6):(ray<.05?5:14);
        if(abs(v)>b-1)col=1;
        use(i,v,col);
      }
    }
    for(let i=65;i>=27;i--){
      let q=(i-27)/38,d=sin(PI*q)**.64;
      let top=-5.6-(10.7*d+.75*sin(beat*.43+q*4)),bottom=5+11.6*d+.55*sin(beat*.5+q*4);
      if(i>32)fillet(i,top,-3,v=>{
        const f=v-top,g=i+floor(v*.57);
        return f<1?1:f<2?9:f<4?4:g%4===0?13:(g+floor(v/3))%5<2?5:15;
      });
      fillet(i,4,bottom,v=>{
        let f=bottom-v;
        return f<1?1:f<2.4?5:f<3?9:(i-floor(v*.4))%4===0?7:8;
      });
    }
    // Each meridian has a rounded belly, dark back and staggered scale rows.
    for(let i=66;i>=0;i--){
      let q=i/66,rel=max(0,(i-21)/45);
      let top=-4.1-6.9*sin(min(1,i/23)*PI*.5)+6.7*rel**1.24;
      let bottom=-2.4+13.8*sin(min(1,i/21)*PI*.5)-7.2*rel;
      let rad=(bottom-top)/2,mid=(bottom+top)/2;
      for(let j=round(top*s);j<=round(bottom*s);j++){
        let v=j/s,h=(v-mid)/rad;
        let z=max(0,sqrt(max(0,1-h*h))*rad*.65);
        let hi=top+2,breast=bottom-v;
        let band=round(v)+12,row=floor(band/4),u=(i+2*(row%2))%5;
        let col=h<-.76?13:h<-.3?15:h<.36?16:h<.65?15:17;
        if(i>=17){
          if(u===0&&band%4<3)col=h>.28?14:13;
          if(u===1&&band%4===1)col=sin(t*1.92+i*.16)> .85?11:17;
          if(band%4>1&&(u===2||u===3)&&h<.68)col=u===3?5:6;
          if(h<-.74&&u===2)col=4;
          if(breast<2.3)col=18;
        }else{
          col=h<-.38?13:h<.4?15:17;
          if(i>=9&&v>1&&v<6&&(i+round(v))%4<2)col=6;
          if(i>14&&v>-.2&&v<7&&i===17-floor(v*.35))col=12;
          if(i<7&&v<0&&abs(v-(-3.4+i*.38))<.6)col=1;
          if(v<hi&&i>5)col=18;
        }
        if(v<top+.9||breast<.82)col=v>mid?12:2;
        if(v>bottom-2&&breast>=.82&&i<35)col=10;
        if(depth>.055){
          let reach=max((s-1)*.5,depth*s*z);
          run(pos[i]-reach,ht[i]+j,pos[i]+reach,c[col]);
        }else use(i,v,col);
      }
    }
    let iris=max(1.55,s*3.45),ex=pos[9]+s*5.3*depth,ey=ht[9]-2.45*s;
    function eye(u){
      if(banner){u=round(u);ey=round(ey);iris=max(1.7,round(iris)+.22)}
      disk(u,ey,iris*(1-depth*.44),iris,c[0]);
      disk(u,ey,iris*.75*(1-depth*.44),iris*.74,c[10]);
      disk(u,ey,iris*.53*(1-depth*.44),iris*.54,c[0]);
      pt(round(u)-1,round(ey)-1,c[11]);
    }
    eye(ex);
    if(depth>.953)eye(pos[9]-s*5.3*depth);
    if(depth>.78)run(pos[0]-3*s*depth,ht[0]-3*s,pos[0]+3*s*depth,c[2]);
    // The translucent pectoral fin sweeps in a smaller, offset cycle.
    let flap=sin(beat*.67+1.6),lengthP=8+flap*2.4;
    for(let i=0;i<lengthP;i++){
      let q=i/lengthP,h=2.35*sin(PI*q)**.6;
      let fx=pos[17]+s*(hor*i+depth*(6+i*.4)),fy=ht[17]+s*(2+q*(3+2*flap));
      for(let j=-round(h*s);j<=round(h*s);j++){
        if((i+j)%4!==0)pt(fx,fy+j,c[j===-round(h*s)?17:j<0?14:13]);
      }
    }
  }
  function bubblesAt(t){
    for(const p of bubbles){
      let u=(p.phase+t*p.rate)%1,rad=p.r*(.7+.3*u);
      let x=p.x+sin(t*1.7+p.phase*21+u*5)*2+sin(7*u+p.phase)*3;
      let y=p.y*(1-u);
      if(rad>1){
        for(let j=0;j<16;j++){
          let a=j*PI/8;
          pt(x+rad*cos(a),y+rad*sin(a),foam[j>7?2:1]);
        }
        pt(x-rad*.65,y-rad*.65,foam[4]);pt(x+rad*.6,y+rad*.6,foam[3]);
      }else pt(x,y,foam[2]);
    }
  }
  function paint(t){
    pixels.set(back);
    for(let j=0;j<42;j++){
      let x=(j*.79%1)*W+6*sin(t+j),y=H*(.014+.053*(j*.443%1))+sin(t*1.7+j);
      run(x,y,x+3+3*cos(t+j),foam[banner&&x<W*.5?0:2]);
    }
    for(let d of dust){
      let p=(d.q+t*d.v)%1;
      pt(d.x+sin(t*.57+d.q*48)*3,H*(1-p),water[round(5+5*p+.65*cos(t*2+d.x))]);
    }
    for(let f of shoal)swim(f,t);
    bubblesAt(t);
    for(let g of grass)frond(g,t);
    for(let i=0;i<front.length;i+=2)pixels[front[i]]=front[i+1];
    ctx.putImageData(im,0,0);
  }
  function resize(){
    let w=oldW=canvas.clientWidth||window.innerWidth,h=oldH=canvas.clientHeight||window.innerHeight;
    let px=banner?max(1,w/524,h/220):max(1,min(w,h)/252,max(w,h)/554);
    W=canvas.width=max(1,round(w/px));H=canvas.height=max(1,round(h/px));
    im=ctx.createImageData(W,H);pixels=new Uint32Array(im.data.buffer);
    seed=178491;grass=[];bubbles=[];dust=[];shoal=[];
    pool();bed();
    for(let i=0;i<W*.26;i++)dust.push({x:W*rand(),q:rand(),v:.013*rand()+.004});
    const streams=banner?[[.02,.89,1.6],[.544,.94,1.9],[.87,.91,2.9],[.968,.84,1.5]]:
      [[.13,.81,2.5],[.79,.86,3.1],[.34,.91,1.25],[.95,.69,1.6]];
    for(let [x,y,r] of streams){
      for(let i=0;i<(banner?5:7);i++)bubbles.push({x:W*x+rand()*6,y:H*y,phase:rand(),r:r*(.33+.73*rand()),rate:rand()*.075+.066});
    }
    if(banner){
      const narrow=clamp((4.5-W/H)/2.38),length=min(H*.958,W*(.172+.108*narrow));
      const cast=(hue,fog)=>dye[hue].map(c=>haze(c,fog));
      shoal=[
        {size:length*.44/88,theta:.54,base:.155+.028*narrow,phase:1.14,rate:.34,colors:cast(2,.22),mid:.856-.026*narrow,span:.058-.016*narrow},
        {size:length*.50/88,theta:3.61,base:.744-.025*narrow,phase:2.4,rate:.31,colors:cast(1,.12),mid:.608+.02*narrow,span:.052-.02*narrow},
        {size:length/88,theta:PI,base:.446,phase:0,rate:.22,colors:fish,hero:true,span:.039-.016*narrow}
      ];
      return;
    }
    let wide=W/H>1.12,scale=min(1.15,W/304,H/211);
    const school=wide?[
      [.47,-.95,.19,.24,2],[.55,1.27,.57,.23,0],[.68,2.61,.29,.19,1],
      [.79,3.86,.694,.22,2],[.92,.68,.46,.174,1],[1.12,-.53,.392,.19,0]
    ]:[
      [.55,-.93,.165,.3,2],[.7,2.55,.275,.265,1],[.78,.65,.552,.25,0],
      [.88,3.84,.688,.235,2],[1.1,-.49,.408,.235,0]
    ];
    school.forEach(([s,a,b,r,hue],i)=>shoal.push({size:s*scale,theta:a,base:b,phase:i*1.89,
      rate:r,colors:dye[hue].map(c=>haze(c,max(0,(1-s)*.53)))}));
  }
  function tick(now){
    if(!canvas||paused)return;
    if(now-last>=1000/30-1){
      if(!observer&&canvas.clientWidth&&canvas.clientHeight&&(canvas.clientWidth!==oldW||canvas.clientHeight!==oldH))resize();
      elapsed+=min(.1,(now-last)/1000);
      paint(elapsed);last=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function pause(value=true){
    if(!canvas||paused===!!value)return;
    paused=!!value;
    if(paused){
      if(frame!=null)cancelAnimationFrame(frame);
      frame=null;
    }else{
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function stop(){
    if(frame!=null)cancelAnimationFrame(frame);
    if(observer)observer.disconnect();
    observer=null;
    frame=canvas=ctx=im=pixels=front=back=grass=shoal=dust=bubbles=null;
  }
  function start(target,options={}){
    stop();banner=!!options.banner;paused=!!options.paused;
    canvas=target;ctx=canvas.getContext('2d',{alpha:false});
    canvas.style.imageRendering='pixelated';
    elapsed=0;
    resize();paint(0);
    if(typeof ResizeObserver==='function'){
      observer=new ResizeObserver(()=>{
        if(canvas!==target||!canvas.clientWidth||!canvas.clientHeight)return;
        if(canvas.clientWidth===oldW&&canvas.clientHeight===oldH)return;
        resize();paint(elapsed);
      });
      observer.observe(target);
    }
    last=performance.now();
    if(!paused)frame=requestAnimationFrame(tick);
  }
  return {start,pause,stop};
})();
