/* 开球线 — same glyph outlines, colors and vector ornaments as the concept.
   The canvas is only the artwork. Its projection also positions native controls,
   so navigation, switches and sliders work with keyboard and touch. */
const poster=(()=>{
const N='#071f23',K='#06191e',I='#fff2d2',Y='#ffda51',O='#f3693e',A='#80d3b6',S='#d7e6d5',M='#80a49a',D='#103437',V='#225052';
const swatch=ballColors;
const angle=a=>Math.PI*a/180,tau=Math.PI*2;
let s=72939;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const withG=(g,x,y,a,fx)=>{g.save();g.translate(x,y);g.rotate(angle(a));fx();g.restore()};
const paths=new Map();
function path(g,d,fill=null,stroke=null,w=0){
  let p=d;if(typeof d==='string'){p=paths.get(d);if(!p){p=new Path2D(d);if(paths.size<400)paths.set(d,p)}}if(fill){g.fillStyle=fill;g.fill(p,'evenodd')}
  if(stroke&&w){g.lineJoin='round';g.lineCap='round';g.lineWidth=w;g.strokeStyle=stroke;g.stroke(p)}
}
function circle(g,x,y,r,fill,stroke=null,w=0){g.beginPath();g.arc(x,y,r,0,tau);if(fill){g.fillStyle=fill;g.fill()}if(stroke&&w){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}}
function rule(g,x,y,u,v,c,w=1,dash=[]){g.save();g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.lineCap="round";if(dash.length)g.setLineDash(dash); g.stroke();g.restore()}
function tx(g,t,x,y,h,c=I,align='center',bold=true,skew=0,font='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'){
  g.save();g.translate(x,y);g.transform(1,0,skew,1,0,0);g.font=(typeof bold==='string'?bold+' ':bold?'700 ':'400 ')+h+'px '+font;const m=g.measureText(t);
  g.textAlign=align;g.textBaseline='alphabetic';g.fillStyle=c; g.fillText(t,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);g.restore()
}
function titleText(g,text,x,y,h,color,align='center'){
  withG(g,x,y,0,()=>{
    g.transform(1.09,0,-.13,1,0,0);g.textAlign=align;g.textBaseline='alphabetic';
    g.font='400 '+h+'px Kaiqiu,"PingFang SC","Microsoft YaHei",sans-serif';
    const m=g.measureText(text),off=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    g.fillStyle=K;g.fillText(text,-h*.03,off+h*.065);
    g.lineJoin='round';g.strokeStyle=g.fillStyle=color;g.lineWidth=h*.021;g.strokeText(text,0,off);g.fillText(text,0,off)
  })
}
function flash(g,x,y,r,c=I,a=12){
  withG(g,x,y,a,()=>{g.scale(r/10,r/10);path(g,'M0 -13 Q.8 -2 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-.9 -1 0 -13Z',c)})
}
// Original letterforms. All display strokes are outlines drawn on a 100-unit em;
// carefully sheared separately rather than placing an existing font on a path.
const glyphs={
 '省':[
  'M17 3 L34 7 Q26 23 8 31 L-2 24 Q12 15 17 3 Z',
  'M41 1 L58 -1 58 23 Q57 28 52 29 L35 30 30 20 41 19 Z',
  'M73 0 L99 17 88 27 63 9 Z',
  'M70 15 L84 23 Q66 42 3 54 L-2 40 Q48 35 70 15Z',
  'M15 42 L91 37 89 97 72 100 72 96 31 96 31 100 14 102 Z M31 51 L31 57 74 55 74 49 Z M31 66 L31 71 73 70 73 64Z M31 80 L31 85 73 85 73 79 Z'
 ],
 '界':[
  'M8 5 L94 0 91 50 7 53 Z M24 15 L24 22 43 21 43 14Z M59 13 L59 21 77 20 77 12Z M24 32 L24 40 43 39 43 31Z M59 31 L59 39 76 38 76 30 Z',
  'M35 44 L59 43 Q42 68 2 79 L-3 66 Q24 58 35 44Z',
  'M60 44 Q72 54 103 61 L94 77 Q65 71 45 49Z',
  'M27 65 L44 61 Q43 94 20 103 L8 93 Q26 85 27 65Z',
  'M60 62 L78 67 78 99 60 101Z'
 ],
 '桌':[
  'M38 -2 L56 -3 56 25 38 25Z M51 5 L94 2 91 15 50 16Z',
  'M10 21 L91 18 89 59 9 62 Z M27 31 L26 36 74 34 74 29 Z M26 45 L26 50 73 49 73 44 Z',
  'M0 66 L100 62 97 76 -6 79Z M41 55 L59 54 58 101 40 104Z',
  'M33 72 L50 73 Q35 91 4 103 L-5 90 Q16 85 33 72Z',
  'M49 73 L67 68 Q83 81 102 84 L94 100 Q62 90 49 73Z'
 ],
 '球':[
  'M0 9 L34 6 32 22 -4 25 Z M-1 42 L32 39 31 54 -3 57Z M10 19 L25 18 24 78 8 79Z M-6 79 L31 64 30 81 -8 97Z',
  'M35 20 L100 15 96 31 32 36 Z',
  'M55 0 L72 -2 71 90 Q70 99 61 100 L42 101 36 84 54 84 Z',
  'M41 37 L55 51 44 62 31 48Z M51 56 L56 69 35 85 29 71Z',
  'M86 32 L100 40 82 58 71 49Z M69 36 Q77 68 104 78 L96 95 Q76 87 64 55Z',
  'M80 0 L94 0 97 13 82 14 Z'
 ],
 '开':[
  'M5 8 L99 4 95 20 0 23Z M0 46 L104 42 99 59 -5 62Z',
  'M24 19 L42 18 41 53 Q40 86 17 103 L2 91 Q23 73 23 52 Z M65 17 L83 16 83 99 64 101Z'
 ],
 '击':[
  'M8 17 L92 12 90 28 7 32 Z M-2 43 L101 38 100 54 -4 59 Z',
  'M41 0 L59 -1 58 85 40 89 Z M5 66 L22 64 21 85 76 82 77 61 95 60 94 99 76 100 76 96 20 99 20 102 3 103Z'
 ],
 '联':[
  'M1 8 L48 5 47 18 -1 21 Z M6 15 L18 14 17 80 4 81 Z M31 13 L44 13 43 99 30 101 Z M12 31 L39 29 38 40 12 42Z M10 52 L39 50 38 61 9 63Z M-3 78 L47 67 47 80 -5 93Z',
  'M55 4 L69 0 75 17 63 22Z M86 -1 L100 3 90 24 76 20 Z M50 25 L101 22 98 36 48 39 Z M47 51 L102 48 100 63 46 65 Z',
  'M66 34 L82 32 80 59 Q76 85 53 103 L43 90 Q65 74 65 56 Z M79 56 Q85 76 104 85 L95 101 Q74 91 69 66Z'
 ],
 '机':[
  'M-1 23 L46 20 44 36 -3 39Z M16 2 L31 1 29 102 13 104Z M15 33 L27 40 7 79 -4 71Z M30 37 L46 56 34 66 24 49Z',
  'M49 6 L91 2 88 81 92 81 94 63 105 69 102 90 Q101 98 94 98 L81 99 Q72 99 73 91 L74 19 64 19 63 56 Q62 87 45 102 L32 91 Q48 78 48 52 Z'
 ],
 '选':[
  'M6 10 L17 1 34 17 22 29Z M-2 40 L29 37 28 76 Q28 89 103 80 L96 98 Q37 104 20 89 L4 104 -3 87 12 77 13 54 -2 55Z',
  'M41 7 L53 10 Q50 30 39 39 L29 29 Q37 22 41 7Z M45 18 L97 15 96 28 43 31 Z M58 2 L73 0 72 44 57 45Z M34 43 L103 40 101 53 32 56 Z',
  'M45 53 L60 53 Q59 73 39 84 L29 73 Q44 67 45 53Z M68 48 L82 48 81 66 88 66 91 56 103 59 101 71 Q99 80 89 80 L73 80 Q66 80 66 73Z'
 ],
 '设':[
  'M7 9 L19 0 37 17 25 29 Z M-1 36 L28 34 27 76 37 68 42 81 13 103 7 95 12 86 12 50 -2 51Z',
  'M45 5 L89 2 88 26 103 25 100 39 81 40 Q73 40 73 32 L73 17 60 18 Q59 37 43 45 L31 34 Q46 27 45 5Z',
  'M38 49 L99 44 97 56 Q79 93 39 104 L28 91 Q62 81 78 59 L37 63Z M52 60 Q72 79 104 85 L96 101 Q64 95 40 67Z'
 ],
 '置':[
  'M7 3 L95 0 93 24 6 27 Z M22 12 L22 18 32 17 32 11 Z M45 11 L45 17 55 16 55 10 Z M69 10 L69 16 80 15 80 9 Z',
  'M2 32 L100 29 98 40 -1 43 Z M43 22 L59 22 58 49 42 50Z',
  'M12 48 L90 45 88 95 10 97Z M28 57 L28 61 74 59 74 55Z M27 69 L27 73 73 71 73 67Z M27 81 L27 86 73 84 73 79Z',
  'M-3 90 L103 86 99 99 -5 102Z'
 ],
 '北':[
  'M0 26 L40 23 39 39 -3 43 Z M26 2 L44 0 42 100 24 102Z M-4 77 L34 63 32 80 -4 96 Z',
  'M56 3 L74 1 72 79 Q72 84 76 84 L84 83 87 61 104 67 101 89 Q100 99 89 99 L65 100 Q54 100 54 90 Z M69 35 L94 14 105 29 68 52 Z'
 ],
 '京':[
  'M35 1 L54 -2 63 19 42 21 Z M2 14 L100 10 97 25 -2 30Z',
  'M12 36 L91 32 89 67 10 70 Z M29 47 L28 57 73 55 74 45 Z',
  'M42 65 L60 65 59 92 Q59 100 48 101 L31 101 25 87 41 87Z M19 71 L34 78 8 101 -4 89 Z M76 68 L101 85 91 99 64 79 Z'
 ],
};
function drawLetter(g,ch,x,y,w,h,c,a=0,stroke=null,sw=0,omitDot=false){
  const ds=glyphs[ch]; if(!ds){tx(g,ch,x+w*.5,y+h*.48,h,c,'center',true,-.12);return}
  withG(g,x,y,a,()=>{
    g.transform(w/100,0,-.114*h/100,h/100,0,0);
    ds.forEach((d,j)=>{if(omitDot&&ch==='球'&&j===ds.length-1)return;if(/^M(15 42|8 5|10 21|7 3|12 48|12 36) /.test(d))path(g,d,c,stroke,sw);else for(const m of d.split('M').slice(1))path(g,'M'+m,c,stroke,sw)})
  })
}
function word(g,txt,x,y,size,c=I,a=-5,opts={}){
  const {shadow=0,sc=K,w=1,spacing=1.12,shift=.025}=opts;
  withG(g,x,y,a,()=>{
    for(let layer=shadow?0:1;layer<=1;layer++){
      Array.from(txt).forEach((ch,i)=>{
        const n=i%2?1:-1;
        drawLetter(g,ch,i*spacing*size*w-(layer?0:shadow*.45),n*size*shift+(layer?0:shadow),size*w,size*(1+n*.015),layer?c:sc,n*1,layer?null:sc,layer?0:2.8);
      })
    }
  })
}
function ball8(g,x,y,r){
  withG(g,x,y,-22,()=>{
    circle(g,0,2,r+4,N); circle(g,0,0,r,I); circle(g,0,0,r*.918,'#08191f');
    circle(g,r*.1,-r*.08,r*.53,I);
    const b=r*.33;g.save();g.translate(r*.1,-r*.08);g.scale(b,b);
    path(g,'M0 -.01 C-.8 -.02 -.83 -1 0 -1 C.82 -1 .80 -.02 0 -.01 C-.89 -.01 -.91 1 0 1 C.89 1 .87 -.01 0 -.01 Z',null,N,.44);g.restore()
    g.beginPath();g.ellipse(-r*.35,-r*.65,r*.2,r*.075,-.5,0,tau);g.fillStyle=I;g.fill();
  });
}
function logo(g,x,y,z=1){
  withG(g,x,y,-5,()=>{
    g.scale(z,z);
    // The 8 is substituted for the upper-right dot in 球.
    const chars=[['省',0,5,205,181,-2,I],['界',217,0,194,180,0,I],['桌',67,198,211,192,-2,Y],['球',310,189,212,195,0,Y]];
    for(let k=0;k<3;k++){
      for(const [ch,u,v,w,h,a,c] of chars){
        const color=[N,O,c][k],dx=[-14,-6,0][k],dy=[22,10,0][k];
        drawLetter(g,ch,u+dx,v+dy,w,h,color,a,k===0?N:null,k===0?8:0,true);
      }
    }
    ball8(g,496,187,50);
    path(g,'M-34 225 L52 214 46 226 -46 227 Z M-3 242 L44 236 38 248 -22 249 Z M-12 260 L30 257 22 263 -39 264 Z',O);
    flash(g,459,97,17,I,16);flash(g,492,66,7,Y,16);flash(g,9,351,14,Y,16);
  })
}

function focus(g,x,y,z=1,a=-5,c=Y){
  withG(g,x,y,a,()=>{
    g.scale(z,z);
    path(g,'M-59 -6 L-13 -9 -16 -4 -66 -4 Z M-44 1 L-17 -1 -17 3 -56 3 Z M-51 8 L-13 6 -15 10 -66 10 Z',c);
    circle(g,0,3,15,N);circle(g,0,0,14,c);circle(g,-4,-5,3,I);
  })
}
function cue(g,x,y,a,len=845){
  withG(g,x,y,a,()=>{
    const l=-len;
    path(g,'M0 6 L'+l+' -4 V39 L0 16Z','#00000045');
    path(g,'M0 -4 L'+l+' -20 V20 L0 4Z',K);
    path(g,'M0 -2.8 L'+l+' -16 V14 L0 3Z','#c08952');
    path(g,'M0 -2 L'+l+' -16 V1 L0 1.5Z','#f7d997');
    path(g,'M0 -3 L-24 -3.5 V3.5 L0 3Z',I);path(g,'M0 -4 L-8 -4 V4 L0 4Z','#8bbfc4');
    path(g,'M-460 -10 L'+l+' -19 V18 L-460 10Z',K);
    path(g,'M-478 -9 L'+l+' -15 V7 L-478 5Z','#ad4325');
    for(const u of [-466,-487,-498,-650,-656,-683])rule(g,u,-11,u,11,Y,4);
  })
}
function gear(g,x,y,r,c){
  withG(g,x,y,0,()=>{
    g.scale(r/21,r/21);
    for(let i=0;i<8;i++){g.rotate(tau/8);path(g,'M-4 -20 L4 -20 4 -10 -4 -10Z',c)}
    circle(g,0,0,11.3,null,c,7);
  })
}
function link(g,x,y,r,c){
  withG(g,x,y,-42,()=>{
    g.scale(r/20,r/20);path(g,'M-4 -8 H-16 A8 8 0 0 0 -16 8 H-4 M4 -8 H16 A8 8 0 0 1 16 8 H4 M-11 0 H11',null,c,5)
  })
}
function swap(g,x,y,r,c){
  withG(g,x,y,-4,()=>{g.scale(r/18,r/18);path(g,'M-13 -7 H16 L7 -15 M13 7 H-16 L-7 15',null,c,4.6)})
}
function back(g,x,y){
  withG(g,x,y,-3,()=>{path(g,'M-7 -19 L-29 -1 -8 17 M-24 -1 H10 Q28 -1 18 19',null,I,7.5)})
}
function settings(g,x,y,h=34,c=I){
  withG(g,x,y,-4,()=>{gear(g,0,0,h*.48,c); word(g,'设置',h*.88,-h*.49,h,c,0,{shadow:2})});
}
function online(g,x,y,h=34,c=I){
  withG(g,x,y,-4,()=>{link(g,0,0,h*.50,c);word(g,'联机',h*.92,-h*.49,h,c,0,{shadow:2})})
}
function ball(g,x,y,r,n){
  const col=swatch[n>8?n-8:n];circle(g,x+1.5,y+3,r+1,K);
  circle(g,x,y,r,n>8?I:col);
  if(n>8){withG(g,x,y,-17,()=>{g.beginPath();g.arc(0,0,r,0,tau);g.clip();g.fillStyle=col;g.fillRect(-r,-r*.55,r*2,r*1.1)})}
  circle(g,x,y,r*.51,I);tx(g,String(n),x,y,r*(n>9?.67:.8),K,'center',true,-.11,'Arial,sans-serif');
}


// Cache the screen-printed floor. Never read back the active match canvas.
const stage=$('stage'), floor=$('floor'), ink=$('ink'),g=ink.getContext('2d');
let w=0,h=0,scale=1,ox=0,oy=0,dpr=1,tall=false,frame='',surface='',artKey='';
let tableRect;
function box(id,x,y,width,height){
  const el=typeof id==='string'?$(id):id;
  const px=(n)=>Math.round(n)+'px';
  const style=el.style;
  style.left=px(ox+x*scale);style.top=px(oy+y*scale);
  style.width=px(width*scale);style.height=px(height*scale);
  return el;
}
function floorArt(b) {
  const W=floor.width,H=floor.height;
  const g=floor.getContext('2d');
  g.save();g.setTransform(W/1440,0,0,H/810,0,0);
  g.fillStyle=D;g.fillRect(0,0,1440,810);
  path(g,'M-50 -50 H1350 L-100 585Z','#173d3d');
  path(g,'M874 -30 H1510 V399 L-10 929 V481 Z','#194241');
  path(g,'M605 -18 H750 L-10 399 V200 Z','#184041');
  path(g,'M50 825 L1460 299 1480 416 371 850 Z','#16403f');
  path(g,'M0 720 L1440 119 1440 154 0 766 Z','#12393b');

  g.restore();
  const cx=tableRect[0]+tableRect[2]/2,cy=tableRect[1]+tableRect[3]/2;
  const co=b.outline,fit=Math.min(tableRect[2]/b.w,tableRect[3]/b.h);
  g.save();g.setTransform(scale*dpr,0,0,scale*dpr,ox*dpr,oy*dpr);
  for(let i=0;i<7;i++){
    withG(g,cx,cy,0,()=>{
      const k=(1.04+i*.087)*fit; g.scale(k,k);g.translate(-b.w/2,-b.h/2);
      path(g,contour(b),null,'#a3deca10',1.1/k);
    })
  }
  g.restore();
  const noise=document.createElement('canvas');noise.width=noise.height=120;
  const ng=noise.getContext('2d'),image=ng.createImageData(120,120);s=72939;
  for(let i=0;i<image.data.length;i+=4){
    image.data[i]=image.data[i+1]=image.data[i+2]=rand()<.6?255:0;
    image.data[i+3]=rand()*(rand()<.01?37:9)
  }
  ng.putImageData(image,0,0);g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(0,0,W,H)
}
function resize(){
  const sw=stage.clientWidth,sh=stage.clientHeight;
  if(!sw||!sh)return;
  tall=sw/sh<1.17;
  scale=tall?Math.min(sw/430,sh/680):Math.min(sw/1440,sh/810);
  w=tall?Math.min(720,sw/scale):1440;
  h=tall?Math.min(1050,sh/scale):810;
  // Extend the actual playfield when screens are closer to square or ultra-wide.
  const playing=currentScreen==='play'||currentScreen==='prefs'&&prefsFrom!=='home';
  if(playing){w=Math.min(tall?800:1800,sw/scale);h=Math.min(tall?1100:1130,sh/scale)}
  ox=(sw-w*scale)/2;oy=(sh-h*scale)/2;
  dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(3400000/(sw*sh)));
  const key=[sw,sh,dpr].join(':');
  if(frame!==key){
    frame=key;surface=artKey='';
    ink.width=floor.width=Math.round(sw*dpr);
    ink.height=floor.height=Math.round(sh*dpr);
  }
  const picking=currentScreen==='pick';
  if(playing){
    const bar=tall?Math.min(150,Math.max(room?138:106,h*.145)):0;
    const side=Math.min(310,w*.19);
    tableRect=tall?[4,bar,w-8,h-bar-Math.min(196,h*.255)]:[side,16,w-2*side,h-32];
  }else if(picking){
    const search=!$('find').hidden;
    const edge=search?Math.min(112,h*.117):Math.min(275,h*.315);
    tableRect=tall?[w*.46,1,w*.52,edge]:[722,42,670,627];
  }else{
    const top=Math.min(232,Math.max(178,h*.233));
    tableRect=tall?[3,top,w-6,h-top-188]:[665,31,724,748];
    if(!tall){
      // Leave the province switch clear of the lower-right pocket on
      // tall silhouettes with a south-eastern point (e.g. Chongqing).
      const b=boardFor(game),s=Math.min(717/(b.w+5.32*b.r+12),741/(b.h+5.32*b.r+21));
      if(b.outline.some(([x,y])=>1027+(x-b.w/2)*s>1365-b.name.length*36-158&&405+(y-b.h/2)*s>665)){
        tableRect=[665,32,724,650]
      }
    }
  }
  box(table,...tableRect);box('cueStage',...tableRect);
  const board=picking?boards.get(pickId):boardFor(game);
  const inkCache=[currentScreen,prefsFrom,board.id,...tableRect].join(':');
  if(surface!==inkCache){
    surface=inkCache;artKey='';floorArt(board);measure(board)
  }
}
function screenPoint([x,y]){
  return [tableRect[0]+(view.x+view.s*x)/scale,tableRect[1]+(view.y+view.s*y)/scale]
}
function drawName(g,name,x,y,h,color,shade=K){
  if(name==='北京')word(g,name,x,y,h,color,0,{shadow:Math.floor(h*.07),sc:shade});
  else titleText(g,name,x,y+h*.50,h*1.04,color,'left')
}
function begin(g,x,y,z,continuing=false){
  withG(g,x,y,-9,()=>{
    g.scale(z,z);focus(g,-53,46,1.24,0);
    if(continuing)titleText(g,'继续',96,43,102,Y);
    else word(g,'开球',0,0,92,Y,0,{shadow:7});
    path(g,'M205 22 L230 44 201 64 213 44Z',O)
  })
}
function home(){
  const name=boardFor(game).name, cont=game.won===null&&(game.shots>0||!!film);
  $('start').setAttribute('aria-label',cont?'继续对局':'开球');
  $('mapBtn').setAttribute('aria-label','选桌，当前'+name);
  const [wx,wy]=screenPoint(game.balls[0]);
  if(!tall){
    logo(g,125,93,.963);
    // Keep a clear diagonal under the title, even when a table breaks
    // from above. In that case the cue rests outside the rail.
    const x=wx-25,y=wy+4,slope=Math.atan2(y-629,x-394);
    if(!cont&&slope>-.22&&slope<.025&&x<1080)cue(g,x,y,slope*180/Math.PI,Math.max(1200,x+200));
    else cue(g,645,588,-9.5,1090);
    begin(g,282,509,1,cont);box('start',148,474,388,132);
    online(g,203,736,37);box('onlineBtn',165,676,180,101);
    settings(g,430,699,37);box('settingsBtn',396,648,179,94);
  }else{
    const z=Math.min(.44,(w-138)/644,(tableRect[1]-32)/409);
    logo(g,36,30,z);
    online(g,w-109,58,25);settings(g,w-109,119,25);
    box('onlineBtn',w-139,24,130,56);box('settingsBtn',w-139,85,130,56);
    if(!cont){
      g.save();g.beginPath();g.rect(-ox/scale,0,w+ox/scale,h-183);g.clip();
      withG(g,wx-12,wy+8,-34,()=>{g.scale(.48,.48);cue(g,0,0,0,1900)});
      g.restore()
    }
    begin(g,w*.5-36,h-100,.69,cont);box('start',w/2-129,h-122,271,111);
  }
  const k=tall?26:35,len=(name.length+3.65)*k;
  const x=tall?w-23-len:1365-len,y=tall?h-165:734;
  withG(g,x,y,-6,()=>{
    drawName(g,name,0,0,k,I);
    swap(g,(name.length+.94)*k,k*.54,k*.43,A);
    word(g,'选桌',(name.length+1.82)*k,2,k*.81,A,0,{shadow:3})
  });
  box('mapBtn',x-12,y-k*.8,len+23,k*2.2)
}
const rackPositions=[];
function drawRack(x0,y0,z){
  withG(g,x0,y0,-4,()=>{
    g.scale(z,z);
    const d=79,h=d*.871,L=h*7;
  const rack='M-23 -45 L'+(L-17)+' -'+(d*3.5+40)+' Q'+(L+51)+' -'+(d*3.5+75)+' '+(L+51)+' -'+(d*3.5-9)+' V'+(d*3.5-9)+' Q'+(L+51)+' '+(d*3.5+75)+' '+(L-17)+' '+(d*3.5+40)+' L-23 45 Q-88 0 -23 -45 Z';
  path(g,rack,'#0e2d2ef3',N,18);path(g,rack,null,'#639280',7);path(g,rack,null,'#b7cbb2',1.5);

    let i=0;
    for(let j=0;j<8;j++)for(let n=0;n<=j;n++){
      const x=h*j,y=d*(n-j/2);
      if(j===7&&(n===0||n===7)){circle(g,x,y,29,null,'#477466',2);flash(g,x,y,12,'#5d8879',0);continue}
      const b=COURTS[i],match=matches(b),active=b.id===pickId&&match,btn=$('court'+b.id);
      const u=x0+z*(x*Math.cos(angle(-4))-y*Math.sin(angle(-4))),v=y0+z*(x*Math.sin(angle(-4))+y*Math.cos(angle(-4)));
      rackPositions[i]=[u,v];
      box(btn,u-z*37,v-z*37,z*74,z*74);
      btn.setAttribute('aria-checked',String(active&&match));btn.tabIndex=match&&active?0:-1;btn.disabled=!match;
      g.save();g.globalAlpha=match?1:.19;
      if(active&&match){
        circle(g,x,y,38,null,Y,2.5);
        flash(g,x+31,y-31,8,I);
      }
      const r=active?34:32;
      circle(g,x-2,y+5,r+2,K);circle(g,x,y,r,active?Y:'#c9e2cc');
      withG(g,x,y,-10,()=>{
        g.beginPath();g.arc(0,0,r,0,tau);g.clip();
        g.fillStyle=active?O:'#68ad97';g.fillRect(-r,-r*.46,2*r,r*.92)
      });
      circle(g,x,y,r*.675,active?Y:'#e1ecd6');
      tx(g,b.mark,x,y,r*(active?1.07:.94),N,'center',true,-.09);
      g.restore();i++;
    }
  })
}
function choose(){
  const b=boards.get(pickId),valid=matches(b),same=game.id===b.id&&game.shots>0&&game.won===null;
  const label=valid?b.name+'，'+b.pockets.length+' 袋':'没有匹配的球桌';
  $('pickLabel').textContent=label;
  $('pickStart').setAttribute('aria-label',(same?'继续对局':'开球')+'，'+label);
  $('pickStart').disabled=$('pickOnline').disabled=!valid;
  if(tall){
    const z=Math.min((w-32)/620,(h*.67-88)/675,valid?1:Math.max(.38,(h-365)/675));
    const cy=valid?h*.315+(h*.685-86)/2:Math.max(304,h*.315)+(h-Math.max(304,h*.315)-86)/2;
    drawRack(w/2-248*z,cy+26*z,z);
    word(g,'选桌',23,32,Math.min(55,w*.116),I,-6,{shadow:4});
    back(g,43,h-43);box('pickBack',2,h-84,81,80);
    g.save();g.globalAlpha=valid?1:.3;
    begin(g,w-127,h-63,.51,same);box('pickStart',w-202,h-98,196,96);
    online(g,114,h-42,22);box('pickOnline',85,h-83,104,80);g.restore();
  }else{
    drawRack(154,435,1);
    word(g,'选桌',90,78,98,I,-7,{shadow:9});
    back(g,64,752);box('pickBack',6,689,116,119);
    g.save();g.globalAlpha=valid?1:.3;
    begin(g,1024,706,.74,same);box('pickStart',914,664,316,141);
    online(g,295,739,33);box('pickOnline',258,682,178,106);g.restore()
  }
  const expanded=!$('find').hidden;
  const x=tall?40:100,y=tall?(expanded?Math.max(124,h*.155):120):219;
  withG(g,x,y,0,()=>{
    if(tall)g.scale(.76,.76);
    circle(g,-3,-3,14,null,I,4);rule(g,7,7,20,21,I,4)
  });
  const prompt='省名、简称或拼音';
  const end=tall?(expanded?w-25:144):353;
  const bx0=tall?69:131;
  const width=end-bx0;
  const f=box('find',bx0,y-(tall?24:32),width,tall?48:64);
  f.style.fontSize=Math.max(16,(tall?20:22)*scale)+'px';
  if(!expanded&&!tall)tx(g,prompt,bx0,y,22,'#b4d3c2','left',false);
  if(!expanded&&tall)tx(g,'搜索',bx0,y,Math.max(19,14/scale),'#b4d3c2','left',false);
  box('searchBtn',x-(tall?28:36),y-(tall?29:38),expanded?(tall?53:62):end-x+23,tall?58:76);
  const [bx,by,bw,bh]=tableRect;
  const [u,v]=screenPoint([b.w/2,b.h/2]);
  const size=tall?Math.min(44,bw*.62/b.name.length):Math.min(104,bw*.52/b.name.length);
  const xName=tall?bx+bw/2:u,yName=tall?by+bh*.49:v;
  if(valid){
    withG(g,xName,yName,-4,()=>{
      g.shadowBlur=6*dpr;g.shadowColor='#0a1d20';
      titleText(g,b.name,0,-size*.14,size,I,'center');
    });
    tx(g,b.pockets.length+' 袋',xName,yName+size*.82,tall?Math.max(19,14/scale):29,I,'center','550')
  }else if(tall){
    const y0=y+Math.max(65,(tableRect[3]-y)*.39);
    tx(g,'没找到球桌',33,y0,Math.max(23,17/scale),I,'left','600');
    tx(g,'试试省名、简称或拼音。',33,y0+43,Math.max(18,15/scale),'#bbd5c9','left',false);
  }else{
    tx(g,'没找到球桌',xName,yName,39,I,'center','600');
    tx(g,'试试省名、简称或拼音。',xName,yName+57,26,'#bbd5c9','center',false)
  }
}

// Seats show the current group and only the balls still on the table.
function seat(g,p,x,y,z){
  const active=(game.won??game.turn)===p, col=active?Y:'#afc9be';
  const picked=modern(game)&&game.groups[p]!==null;
  const nums=modern(game)?remaining(game,p):[];
  withG(g,x,y,-5,()=>{
    g.scale(z,z);
    if(active)focus(g,-32,-1,.9,0);
    g.save();g.transform(1,0,-.16,1,0,0);
    const num=p===0?'M0 -17 L21 -36 H39 V34 H17 V-9 L0 3Z':'M0 -11 Q0 -38 29 -38 Q56 -38 56 -18 Q56 -7 45 4 L28 16 H57 L54 34 H-2 L-1 20 30 -9 Q42 -21 29 -21 Q20 -21 20 -11Z';
    const px=p===0?47:66;
    for(const k of [0,1]){
      g.save();if(k===0)g.translate(-3,5);path(g,num,k?col:N);g.translate(px,0);
      path(g,'M0 -36 H32 Q56 -36 56 -10 Q56 14 31 14 H21 V34 H0 Z M21 -19 V-2 H29 Q37 -2 37 -11 Q37 -19 29 -19 Z',k?col:N);g.restore();
    }g.restore();

    const tag=!modern(game)?game.score[p]+' 分':!nums.length?'黑 8':picked?groupLabel[game.groups[p]]:'';
    const size=tall?Math.min(36,Math.max(28,13/(scale*z))):Math.max(26,13/(scale*z));
    withG(g,px+68,0,5,()=>{
      if(room)tx(g,p===room.seat?'我':'好友',0,tag?-18:0,size,col,'left','550');
      tx(g,tag,0,room?20:9,size,col,'left','550')
    });
    if(picked||modern(game)&&!nums.length)(nums.length?nums:[8]).forEach((n,j)=>ball(g,6+j*35,67,15,n))
  })
}
function play(){
  const z=tall?Math.min(.71,w/820):Math.min(.99,w/1540);
  if(tall){
    seat(g,0,w*.12,46,z);seat(g,1,w*.668,46,z);
  }else{
    seat(g,0,104,126,z);seat(g,1,w-284,h-271,z)
  }
  const px=tall?w/2:w-72,py=tall?43:68;
  withG(g,px,py,-3,()=>{
    if(tall)g.scale(.72,.72);
    path(g,'M-16 -20 H-6 V20 H-16Z M4 -20 H14 V20 H4Z',I)
  });
  box('pause',px-(tall?32:54),py-(tall?33:51),tall?64:111,tall?66:104);
  const online=$('roomBtn');online.hidden=!room;
  if(room){
    const rx=tall?w/2:w-240,ry=tall?104:py;
    link(g,rx-(tall?43:59),ry,tall?12:18,A);
    tx(g,room.both?'房间':'邀请好友',rx+(tall?11:19),ry,tall?Math.max(16,14/scale):25,A,'center','550');
    box(online,rx-(tall?58:96),ry-(tall?24:46),tall?116:192,tall?50:92)
  }
  const pull=!!drag?.active;
  const placeCue=game.hand&&!place;
  const target=onBlack(game)&&call===null;
  const ended=game.won!==null&&!film&&!pending;
  const x0=tall?24:68;
  const ts=tall?Math.max(16,19*scale):Math.max(14,scale*23);
  const hint=box('hint',x0,tall?h-195:pull?h-258:h-322,tall?w-48:Math.max(215,tableRect[0]-x0-8),tall?99:127);
  hint.style.fontSize=ts+'px';
  hint.style.textAlign=tall?'center':'left';
  // Keep the controls on the same side. A pulled cue is released directly;
  // don't also advertise the tap-to-shoot button during that gesture.
  const hitText=ended?'结算':placeCue?'摆白球':target?'选袋':'击球';
  const x=tall?w-114:115,y=tall?h-75:h-176;
  const q=tall?.75:.86;
  hit.hidden=pull||hit.disabled;
  if(!hit.hidden)withG(g,x,y,-5,()=>{
    g.scale(q,q);path(g,'M-39 7 L-12 26 -41 45Z',Y);
    if(hitText==='击球')word(g,'击球',0,0,52,Y,0,{shadow:4});
    else titleText(g,hitText,0,23,hitText.length>2?40:51,Y,'left')
  });
  hit.setAttribute('aria-label',hitText);box(hit,x-59*q,y-24*q,197*q,100*q);
  const sliderX=tall?30:71,sliderY=tall?h-54:h-82;
  const sw=tall?Math.min(264,w-269):Math.min(184,tableRect[0]-130);
  const pct=(+power.value-2)/98;
  power.hidden=ended;
  if(ended)return;
  g.save();if(power.disabled)g.globalAlpha=.4;
  rule(g,sliderX,sliderY,sliderX+sw,sliderY,'#668c80',4);
  rule(g,sliderX,sliderY,sliderX+pct*sw,sliderY,Y,4);
  circle(g,sliderX+pct*sw,sliderY,tall?9:10,Y,N,2);
  tx(g,power.value+'%',sliderX+sw+(tall?16:17),sliderY,tall?Math.max(17,14/scale):Math.max(23,13/scale),I,'left',true,-.06,'Arial,sans-serif');
  g.restore();
  if(document.activeElement===power)circle(g,sliderX+pct*sw,sliderY,tall?14:17,null,I,2.4);
  box(power,sliderX-12,sliderY-(tall?31:35),sw+24,tall?62:68);
}
// Keep drag instructions off the shaft. Use the same rounded CSS offsets
// used by box() rather than forcing layout on each pointer movement.
function avoidCue(shaft){
  const el=$('hint');
  if(el.hidden||!shaft){delete el.dataset.dodge;return}
  const x=parseFloat(el.style.left)-parseFloat(table.style.left);
  const y=parseFloat(el.style.top)-parseFloat(table.style.top);
  const width=parseFloat(el.style.width),height=parseFloat(el.style.height);
  const {cx,cy,x2,y2}=shaft;
  const clampY=v=>Math.max(0,Math.min(1,(v-cy)/(y2-cy||.0001)));
  const cross=v=>cx+(x2-cx)*clampY(v);
  const a=cross(y-7),b=cross(y+height+7);
  let side='';
  if(Math.max(cy,y2)>y-7&&Math.min(cy,y2)<y+height+7){
    if(tall){
      const center=x+width/2;
      const reach=Math.min(width/2,parseFloat(el.style.fontSize)*4.7);
      if(Math.max(a,b)>=center-reach&&Math.min(a,b)<=center+reach)
        side=cross(y+height/2)<center?'right':'left'
    }else if(Math.max(a,b)>x-12&&Math.min(a,b)<x+width+12)side='above'
  }
  if(side)el.dataset.dodge=side;else delete el.dataset.dodge
}
function prefs(){
  g.fillStyle='#041d228c';g.fillRect(-ox/scale,-oy/scale,w+2*ox/scale,h+2*oy/scale);
  const q=tall?Math.min(w/727,h/836,.87):1;
  const offsetX=tall?(w-710*q)/2:0;
  const offsetY=tall?(h-775*q)/2:Math.max(0,(h-810)/2);
  const placeBox=(name,x,y,W,H)=>box(name,offsetX+x*q,offsetY+y*q,W*q,H*q);
  const startX=tall?w+ox/scale+80:845,endX=tall?w+ox/scale+40:651;
  path(g,'M'+(-ox/scale-1)+' '+(-oy/scale-1)+' H'+startX+' L'+endX+' '+(h+oy/scale+1)+' H'+(-ox/scale-1)+' Z',tall?'#0d3434cf':'#0d3434e8');
  withG(g,offsetX,offsetY,0,()=>{
    g.scale(q,q);
    word(g,'设置',165,113,134,I,-6,{shadow:11});
    gear(g,508,133,46,Y);flash(g,546,72,10,Y);
    withG(g,150,332,0,()=>{
      const a=String(document.activeElement?.id);
      const row=['volume','guides','reduce'].indexOf(a);
      const selected=row<0?0:row;
      focus(g,-37,[0,118,230][selected],.8,0);
      tx(g,'音效',0,0,34,selected===0?Y:I,'left','550');
      const current=+$('volume').value;
      for(let i=0;i<10;i++){
        const x=235+i*30;circle(g,x,1,9,i<current?Y:null,i<current?null:M,2.5);
        if(i===current-1)circle(g,x,1,13,null,I,2)
      }
      if(!current)tx(g,'静音',420,-37,27,Y,'left','550');
      ['瞄准线','减少动效'].forEach((t,i)=>{
        const y=118+i*112,enabled=i===0?showGuide:reduced;
        tx(g,t,0,y,33,selected===i+1?Y:I,'left','550');
        g.save();g.translate(53,0);
        if(i===0){
          circle(g,194,y,12,I);if(enabled){rule(g,216,y,271,y,I,3,[3,10]);circle(g,294,y,12,null,I,2)}
          circle(g,321,y-5,12,O)
        }else{
          circle(g,321,y,14,enabled?Y:M);
          if(!enabled){rule(g,275,y,298,y,M,3);rule(g,259,y-8,295,y-8,M,3)}
        }
        tx(g,enabled?'开':'关',425,y,32,enabled?Y:'#b0cdbf','center','550');
        path(g,'M389 '+(y-9)+' l-10 10 10 10 M464 '+(y-9)+' l10 10 -10 10',null,A,4);g.restore()
      })
    });
    placeBox('volume',365,287,307,89);
    placeBox('guides',111,391,577,100);placeBox('reduce',111,501,577,101);
  });
  const bx=tall?44:68,by=h-(tall?53:61);
  withG(g,bx,by,0,()=>{if(tall)g.scale(.78,.78);back(g,0,0)});
  box('prefsBack',bx-(tall?39:61),by-(tall?39:56),tall?80:122,tall?80:109);
  const resume=$('resume');resume.hidden=prefsFrom==='home';
  if(!resume.hidden){
    const x=tall?w-161:w-300;
    withG(g,x,by,-5,()=>{if(tall)g.scale(.65,.65);
      path(g,'M-53 -18 L-53 19 -21 0Z',I);titleText(g,'继续对局',0,0,45,I,'left')});
    box(resume,x-(tall?48:69),by-(tall?39:61),tall?187:287,tall?83:117)
  }
}
function update(force=false){
  const cache=[surface,game.shots,game.turn,game.won,!!film,game.id,!!place,call,
    room?.seat,room?.both,power.value,hit.disabled,power.disabled,!!drag?.active,!!drag?.cancel,pickId,query,$('find').hidden,$('volume').value,showGuide,reduced,
    currentScreen==='prefs'||currentScreen==='play'?document.activeElement?.id:''].join(':');
  if(!force&&artKey===cache)return;
  artKey=cache;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,ink.width,ink.height);
  g.setTransform(scale*dpr,0,0,scale*dpr,ox*dpr,oy*dpr);
  ({home,pick:choose,play,prefs})[currentScreen]()
}
// The pocket print has the same flare, cut edges, palette, and tilted display
// face as the start menu. Canvas coordinates are in a 500 × 290 design grid.
function drawPot({numbers,scratch,spotEight}){
  const canvas=$('potArt'),g=canvas.getContext('2d');
  g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,500,290);
  const count=numbers.length,extra=scratch||spotEight;
  const rows=count>8?2:1;
  const radius=count>4?Math.min(32,172/Math.ceil(count/rows)):37;
  const pitch=radius*2.22,columns=Math.ceil(count/rows);
  const top=rows===2?-53:extra?-46:-34;
  withG(g,250,145,-5,()=>{
    const accent=scratch?'#ff9b78':Y;
    const bottom=!count?50:rows===2?127:extra?117:85;
    const edge=Math.max(157,columns*pitch/2+16);
    const badge=new Path2D();
    [[-edge+14,top-52],[edge+19,top-42],[edge,top-21],[edge+10,top-20],
      [edge-14,bottom-1],[-edge-19,bottom+6],[-edge+4,bottom-11],[-edge-12,bottom-12]]
      .forEach(([x,y],i)=>i?badge.lineTo(x,y):badge.moveTo(x,y));
    badge.closePath();
    withG(g,-4,7,0,()=>path(g,badge,'#051e22'));
    path(g,badge,'#0b3336f7');
    path(g,'M-216 -48 L-122 -57 -139 -44 -193 -44Z M-235 -30 L-141 -36 -147 -29Z',O);
    path(g,'M106 26 L225 18 190 31 109 33 Z M130 37 L237 30 201 37Z',accent);
    flash(g,183,-65,18,I);flash(g,207,-83,8,accent);
    flash(g,-188,51,11,accent);
    if(!count){
      cueMark(g,-109,-11,25);
      tx(g,'白球落袋',-67,-10,48,I,'left','650',-.09);
      tx(g,'犯规',0,29,25,accent,'center','600');
      return
    }
    titleText(g,'进球',-55,top,74,I);
    withG(g,count>=10?42:55,top+1,0,()=>{
      path(g,'M-13 -13 L13 13 M-13 13 L13 -13',null,accent,8);
      tx(g,String(count),23,0,77,accent,'left','900',-.12,'Arial,sans-serif')
    });
    const startY=top+43+radius;
    numbers.forEach((n,i)=>{
      const row=Math.floor(i/columns),total=Math.min(columns,count-row*columns);
      const x=(i%columns-(total-1)/2)*pitch,y=startY+row*pitch;
      withG(g,x,y,5,()=>{
        if(n===8)circle(g,0,0,radius+2,I);
        ball(g,0,0,radius,n);
        // Keep two-digit numbers large and upright on the smallest screen.
        circle(g,0,0,radius*.535,I);
        tx(g,String(n),0,0,radius*(n>=10?.76:.91),K,'center','800',0,'Arial,sans-serif');
        circle(g,-radius*.48,-radius*.64,radius*.105,'#ffffffaa')
      })
    });
    if(extra){
      const line=bottom-17;
      if(scratch){
        cueMark(g,spotEight?-127:-70,line,11);
        tx(g,'白球犯规',spotEight?-106:-49,line,25,'#ffac8e','left','600')
      }
      if(spotEight)tx(g,'黑 8 复位',scratch?76:0,line,25,I,'center','600')
    }
  })
}
function cueMark(g,x,y,r){
  circle(g,x-1,y+3,r,K);circle(g,x,y,r,I);
  circle(g,x-r*.37,y-r*.46,r*.25,'white')
}
return {resize,update,rackPositions,drawPot,avoidCue};
})();
