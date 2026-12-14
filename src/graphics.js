/* Canvas artwork is procedural. The expensive court, cloth, wood and rail
   passes are cached at device resolution; only the balls move per frame. */
const $=id=>document.getElementById(id);
const table=$('table'), ctx=table.getContext('2d'), fixed=document.createElement('canvas');
const TAU=2*Math.PI;
const ballColors=['#f4f1e6','#ffa80b','#2c7cf4','#ef393b','#9954da','#ff6e1f','#44cc91','#93233d','#10131e'];
let view={};
const circle=(g,x,y,r,fill,edge,width=1)=>{
  g.beginPath();g.arc(x,y,r,0,TAU);
  if(fill){g.fillStyle=fill;g.fill();}
  if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke();}
};
function grad(g,x1,y1,x2,y2,stops){
  const v=g.createLinearGradient(x1,y1,x2,y2);
  for(const [n,color] of stops)v.addColorStop(n,color);
  return v;
}
function radial(g,x,y,r,stops){
  const v=g.createRadialGradient(x,y,0,x,y,r);
  for(const [n,color] of stops)v.addColorStop(n,color);
  return v;
}
function contour(c) {
  const path=new Path2D();
  const points=c.outline;
  const last=points.at(-1);
  path.moveTo((last[0]+points[0][0])*.5,(last[1]+points[0][1])*.5);
  for(let i=0;i<points.length;i++){
    const [x,y]=points[i],[a,b]=points[(i+1)%points.length];
    path.quadraticCurveTo(x,y,(x+a)*.5,(y+b)*.5);
  }
  path.closePath();return path;
}
function clothPattern(g){
  const patch=document.createElement('canvas');patch.width=patch.height=180;
  const gg=patch.getContext('2d'), im=gg.createImageData(180,180);
  let seed=77;
  for(let i=0;i<im.data.length;i+=4){
    seed=Math.imul(seed,1664525)+1013904223|0;
    const f=(seed>>>0)/4294967296;
    im.data[i]=im.data[i+1]=im.data[i+2]=f<.55?0:255;
    im.data[i+3]=Math.abs(f-.5)*34;
  }
  gg.putImageData(im,0,0);return g.createPattern(patch,'repeat');
}
function measure(c){
  const w=table.clientWidth,h=table.clientHeight;
  if(!w||!h)return false;
  const dpr=Math.min(3,window.devicePixelRatio||1,Math.sqrt(4300000/(w*h)));
  const pad=c.r*2.66+6;
  const s=Math.min((w-4)/(c.w+pad*2),(h-4)/(c.h+pad*2+9));
  if(s<=0)return false;
  const x=(w-c.w*s)/2,y=(h-c.h*s)/2-4*s;
  view={s,x,y,w,h,dpr,c};
  table.width=fixed.width=Math.round(w*dpr);table.height=fixed.height=Math.round(h*dpr);
  const g=fixed.getContext('2d');
  const scale=s*dpr;
  g.setTransform(scale,0,0,scale,x*dpr,y*dpr);
  g.lineJoin='round';g.lineCap='round';
  const path=contour(c),r=c.r,diam=r*2;
  const stroke=(width,paint,offset=0)=>{
    g.save();g.translate(0,offset);
    g.lineWidth=width;g.strokeStyle=paint;g.stroke(path);g.restore();
  };
  // The exterior contours are now rendered on the full-screen floor layer.
  const wood=grad(g,0,0,c.w,c.h,[[0,'#c4864f'],[.24,'#724329'],[.4,'#955020'],[.61,'#4f2a1c'],[.77,'#8b4b2a'],[1,'#572f1e']]);
  const metal=grad(g,c.w*.06,0,c.w*.92,c.h,[[0,'#9f6136'],[.18,'#ffe6a9'],[.35,'#bc8d4f'],[.59,'#f7d295'],[.79,'#9a6539'],[1,'#f4c582']]);
  const rubber=grad(g,0,0,0,c.h,[[0,'#57bc91'],[.44,'#26816b'],[.7,'#49ac88'],[1,'#307b68']]);
  // Recessed body, brass inlay, walnut laminations and rubber cushion.
  g.save();
  g.shadowBlur=Math.max(6,22*scale);g.shadowOffsetY=18*scale;
  g.shadowColor='#000b';g.fillStyle='#080e0e';g.fill(path);stroke(r*4.43,'#08100d',r*.52);
  g.restore();
  stroke(r*4.36,'#261711',r*.47);
  stroke(r*4.32,'#472717',r*.33);
  stroke(r*4.35,'#220f09',r*.15);
  stroke(r*4.29,metal);stroke(r*4.05,'#452a1b');stroke(r*3.83,wood);
  for(let i=0;i<7;i++)stroke(r*(3.76-i*.17),i%2?'#49200940':'#ffdb8733');
  stroke(r*2.59,'#301406');stroke(r*2.43,metal);stroke(r*2.2,'#092923');stroke(r*1.92,rubber);
  stroke(r*1.68,'#25725b');stroke(r*1.52,'#185340');stroke(r*1.35,'#28775e');
  stroke(r*.73,'#20694f');stroke(r*.46,'#41a884');stroke(r*.32,'#063a2e',r*.07);
  g.save();g.clip(path);
  const surface=radial(g,c.w*.418,c.h*.385,Math.max(c.w,c.h)*.68,[
    [0,'#298d73'],[.42,'#197760'],[.82,'#0e604f'],[1,'#0c5245']]);
  g.fillStyle=surface;g.fillRect(-1,-1,c.w+2,c.h+2);
  g.fillStyle=clothPattern(g);g.fillRect(-1,-1,c.w+2,c.h+2);
  g.shadowBlur=12*scale;g.shadowColor='#001a13a1';g.shadowOffsetY=6*scale;stroke(4,'#0d4033ce');
  g.restore();
  // Small calibrated inlays follow both concave and convex rails.
  let along=0;
  const pts=c.outline;
  for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length];
    const n=Math.hypot(u-x,v-y);
    along+=n;
    if(along<r*5.55||n===0)continue;
    along=0;
    const dx=(v-y)/n,dy=(x-u)/n;
    const sign=inside(c,x+dx*r*.6,y+dy*r*.6)?-1:1;
    const px=x+dx*r*1.61*sign,py=y+dy*r*1.61*sign;
    if(c.pockets.some(([a,b])=>Math.hypot(px-a,py-b)<r*3))continue;
    if(inside(c,px,py))continue;
    circle(g,px,py,r*.168,'#eac981','#442816',1.2);
  }
  for(const [x,y] of c.pockets) {
    const pr=r*c.pr;
    const rim=grad(g,x-pr,y-pr,x+pr,y+pr,[[0,'#ffe6a6'],[.24,'#bc8149'],[.49,'#68401e'],[.79,'#e7af6c'],[1,'#81522e']]);
    circle(g,x,y+3,pr*1.15,'#331e15','#1b1510',2);
    circle(g,x,y,pr*1.12,rim);
    circle(g,x,y,pr*1.046,'#4b2b1f','#ffeab176',1.5);
    circle(g,x,y,pr,grad(g,x,y-pr,x,y+pr,[[0,'#39231b'],[.37,'#100f0f'],[1,'#020605']]));
    circle(g,x,y+pr*.14,pr*.87,'#020707');
    g.beginPath();g.arc(x,y,pr*.94,Math.PI*1.07,Math.PI*1.89);
    g.strokeStyle='#9460488c';g.lineWidth=pr*.065;g.stroke();
  }
  return true;
}
/* Surface orientation is a rendering detail, never game state. Position
   arrays are already immutable samples from simulate(). Keep the poses in
   a WeakMap so a new rack cannot inherit a previous rack's orientation. */
const ballPose=new WeakMap();
const rackPose=Array.from({length:16},(_,n)=>n===0
  ? [Math.cos(.28),.6*Math.sin(.28),.8*Math.sin(.28),0]
  : n>8?[Math.cos(.11),0,0,-Math.sin(.11)]:[1,0,0,0]);
const poseAt=(p,n)=>ballPose.get(p)||rackPose[n];
function advancePose(q,from,to,r){
  if(!from||!to)return q;
  const dx=to[0]-from[0],dy=to[1]-from[1],length=Math.sqrt(dx*dx+dy*dy);
  if(!length)return q;
  // Orthographic camera, +Z towards the viewer. The no-slip rotation in
  // table space is about (-dy, dx, 0) by path length / radius radians.
  const half=length/(2*r),s=Math.sin(half)/length,a=-dy*s,b=dx*s,t=Math.cos(half);
  const [w,x,y,z]=q;
  return [t*w-a*x-b*y,t*x+a*w+b*z,t*y+b*w-a*z,t*z+a*y-b*x];
}
function unitPose(q){
  const len=Math.hypot(...q);return q.map(v=>v/len);
}
// One small checkpoint per tab, no room code, player key or coordinates.
// It is reused only when the authoritative resting layout matches exactly.
function layoutFingerprint(state){
  let h=state.id*101+state.shots;
  for(const p of state.balls){
    h=Math.imul(h^Math.round(p?p[0]*1000000:-1),16777619);
    h=Math.imul(h^Math.round(p?p[1]*1000000:-1),16777619);
  }
  return h;
}
const restoredRoll=new WeakSet();
let lastRoll;
try{lastRoll=JSON.parse(sessionStorage.getItem('pp-roll-v1'));}catch{}
function restoreRoll(state){
  if(!state.shots||!lastRoll||restoredRoll.has(state.balls))return;
  restoredRoll.add(state.balls);
  if(state.balls.some(p=>p&&ballPose.has(p))||lastRoll.id!==layoutFingerprint(state))return;
  state.balls.forEach((p,n)=>{
    const q=lastRoll.pose?.[n];
    if(p&&Array.isArray(q)&&q.length===4&&q.every(Number.isFinite)&&Math.abs(Math.hypot(...q)-1)<1e-6)
      ballPose.set(p,q);
  });
}
function prepareRoll(original,before,result,after){
  restoreRoll(original);
  const radius=boardFor(before).r,frames=result.frames;
  // Integrate every sample even when rAF skips frames, a tab is hidden, or
  // the match is paused. Applying turns in order is essential at a cushion.
  let poses=original.balls.map(poseAt);
  for(let t=0;t<frames.length;t++){
    const row=frames[t];
    for(let n=0;n<row.length;n++)if(row[n]){
      if(t)poses[n]=advancePose(poses[n],frames[t-1][n],row[n],radius);
      ballPose.set(row[n],poses[n]);
    }
  }
  const final=after.balls.map((p,n)=>{
    if(!p)return null;
    const q=frames.at(-1)[n]?unitPose(poses[n]):rackPose[n];
    ballPose.set(p,q);
    return q;
  });
  lastRoll={id:layoutFingerprint(after),pose:final};
  try{sessionStorage.setItem('pp-roll-v1',JSON.stringify(lastRoll))}catch{}
  // Fractional presentation uses only the remainder of the current segment.
  // No accumulation in display time, including on high-refresh screens.
  return (positions,i)=>{
    const row=frames[i];
    positions.forEach((p,n)=>{
      if(p&&row[n]&&p!==row[n])ballPose.set(p,advancePose(poseAt(row[n],n),row[n],p,radius));
    });
  };
}

// Render only the visible hemisphere. Inverse-rotate its normals to sample
// the sphere's painted latitude band and antipodal number medallions.
// Light, contact shadow and the specular reflection stay in camera space.
const rollTiles=[];
let rollGrid=null,numberInk=null;
function makeNumberInk(){
  const atlas=document.createElement('canvas');
  atlas.width=16*64;atlas.height=64;
  const g=atlas.getContext('2d',{willReadFrequently:true});
  g.fillStyle='#000';g.textBaseline='alphabetic';g.textAlign='center';
  for(let n=1;n<=15;n++){
    g.font='900 '+(n>=10?43:52)+'px Arial,sans-serif';
    const m=g.measureText(String(n)),x=n*64+32;
    const y=32+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    g.fillText(String(n),x,y,51);
    if(n===6||n===9)g.fillRect(x-9,y+2,18,2.6);
  }
  return g.getImageData(0,0,atlas.width,atlas.height).data;
}
function hemisphere(size){
  const pixels=new Float32Array(size*size*4);
  let count=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const a=(x+.5)*2/size-1,b=(y+.5)*2/size-1,d=a*a+b*b;
    if(d>=1)continue;
    pixels[count++]=(y*size+x)*4;
    pixels[count++]=a;pixels[count++]=b;pixels[count++]=Math.sqrt(1-d);
  }
  return {size,pixels,count};
}
function paintSurface(n,q,size){
  let tile=rollTiles[n];
  if(!tile||tile.size!==size){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=size;
    const g=canvas.getContext('2d');
    tile=rollTiles[n]={canvas,g,size,image:g.createImageData(size,size)};
  }
  if(tile.q===q)return tile.canvas;
  tile.q=q;
  if(!rollGrid||rollGrid.size!==size)rollGrid=hemisphere(size);
  if(!numberInk)numberInk=makeNumberInk();
  const {pixels,count}=rollGrid,rgba=tile.image.data,scale=size/2;
  const [w,x,y,z]=q;
  const xx=1-2*(y*y+z*z),xy=2*(x*y+w*z),xz=2*(x*z-w*y);
  const yx=2*(x*y-w*z),yy=1-2*(x*x+z*z),yz=2*(y*z+w*x);
  const zx=2*(x*z+w*y),zy=2*(y*z-w*x),zz=1-2*(x*x+y*y);
  const stripe=n>8,base=parseInt(ballColors[stripe?n-8:n].slice(1),16);
  const red=base>>>16,green=(base>>8)&255,blue=base&255;
  const badge=n===8?.55:stripe?.47:.49,edge=Math.sqrt(1-badge*badge),uv=31/badge;
  for(let j=0;j<count;j+=4){
    const at=pixels[j],a=pixels[j+1],b=pixels[j+2],c=pixels[j+3];
    const u=xx*a+xy*b+xz*c,v=yx*a+yy*b+yz*c,k=zx*a+zy*b+zz*c;
    let R=red,G=green,B=blue;
    if(!n){
      // Small muted-red sight spots give the otherwise plain cue ball a roll.
      const dot=clamp(.5+(Math.max(Math.abs(u),Math.abs(v),Math.abs(k))-.9907)*scale*6,0,1);
      R-=dot*72;G-=dot*166;B-=dot*153;
    }else{
      if(stripe){
        const ivory=clamp(.5+(Math.abs(v)-.56)*scale,0,1);
        R+=(255-R)*ivory;G+=(253-G)*ivory;B+=(246-B)*ivory;
      }
      const cap=clamp(.5+(Math.abs(k)-edge)*scale*2,0,1);
      if(cap>0){
        const fx=clamp(31.5+(k>0?u:-u)*uv,0,62.99),fy=clamp(31.5+v*uv,0,62.99);
        const x0=fx|0,y0=fy|0,tx=fx-x0,ty=fy-y0,p=(y0*1024+n*64+x0)*4+3;
        const ink=((numberInk[p]*(1-tx)+numberInk[p+4]*tx)*(1-ty)+
          (numberInk[p+4096]*(1-tx)+numberInk[p+4100]*tx)*ty)/255;
        R+=(255-242*ink-R)*cap;G+=(249-231*ink-G)*cap;B+=(234-213*ink-B)*cap;
      }
    }
    rgba[at]=R;rgba[at+1]=G;rgba[at+2]=B;rgba[at+3]=255;
  }
  tile.g.putImageData(tile.image,0,0);
  return tile.canvas;
}
function sphere(g,x,y,r,n,q=rackPose[n]){
  g.save();g.translate(x,y);
  g.save();g.translate(.1*r,.44*r);g.scale(1.36,.86);
  circle(g,0,0,r*1.12,radial(g,0,0,r*1.1,[[0,'#021710ce'],[.6,'#00130e92'],[1,'#00241700']]));
  g.restore();
  // Supersample small marbles, but cap work on high-DPI phones and tablets.
  const size=clamp(Math.round(r*view.s*view.dpr*3.5),40,96);
  g.drawImage(paintSurface(n,q,size),-r,-r,2*r,2*r);
  circle(g,0,0,r,radial(g,-r*.32,-r*.48,r*1.57,[[0,'#ffffff5e'],[.4,'#ffffff06'],[.56,'#17212306'],[.86,'#0a0c2080'],[1,'#02060bca']]),
    n===8?'#070a0a':'#06151475',Math.max(.8,r*.058));
  g.beginPath();g.ellipse(-r*.37,-r*.6,r*.28,r*.135,-.45,0,TAU);
  g.fillStyle='#ffffffc4';g.fill();g.restore();
}
function trace(c,game,a) {
  const [x,y]=game.balls[0],u=Math.cos(a),v=Math.sin(a),r=c.r,grid=edgesFor(c);
  for(let d=0;d<1610;d+=2.2) {
    const xx=x+u*d,yy=y+v*d;
    for(let i=1;i<game.balls.length;i++){
      const b=game.balls[i];if(!b)continue;
      const dx=b[0]-xx,dy=b[1]-yy;
      if(dx*dx+dy*dy<r*r*4&&dx*u+dy*v>0)return {xx,yy,b,n:i};
    }
    if(c.pockets.some(([a,b])=>(xx-a)**2+(yy-b)**2<(r*c.catch)**2))return {xx,yy,pot:true};
    for(const e of near(grid,xx,yy)){
      const k=closest(e,xx,yy);
      if(k.d2<r*r&&k.a*u+k.b*v<0)return {xx,yy,normal:k};
    }
  }
  return {xx:x+u*1000,yy:y+v*1000};
}
function sight(g,c,state,a,player){
  let color=player?'#98f5e7':'#ffe1a0';
  const r=c.r,[x,y]=state.balls[0];
  const {xx,yy,b,n,pot,normal}=trace(c,state,a);
  const illegal=b&&!allowedTarget(state,n);
  if(illegal)color='#ff8f82';
  g.save();g.lineCap='round';
  g.strokeStyle=illegal?color:'#fdf9dcbe';g.lineWidth=Math.max(1.25/view.s,r*.098);
  g.beginPath();g.setLineDash([r*.36,r*.56]);g.moveTo(x,y);g.lineTo(xx,yy);g.stroke();g.setLineDash([]);
  circle(g,xx,yy,r*.97,'#fffcdd1a',pot||illegal?color:'#fffde0b8',Math.max(1.1/view.s,r*.09));
  const line=(x0,y0,x1,y1,alpha=1)=>{
    g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.strokeStyle=color;
    g.globalAlpha=alpha;g.stroke();g.globalAlpha=1;
  };
  if (b) {
    const a2=Math.atan2(b[1]-yy,b[0]-xx);
    const d=r*(1.4+5.4*Math.max(0,Math.cos(a-a2)));
    line(b[0],b[1],b[0]+d*Math.cos(a2),b[1]+d*Math.sin(a2),.93);
    const tangent=Math.sin(a-a2)*r*5;
    line(xx,yy,xx-Math.sin(a2)*tangent,yy+Math.cos(a2)*tangent,.6);
  } else if(normal) {
    const n=Math.atan2(normal.b,normal.a),deflect=2*n+Math.PI-a;
    line(xx,yy,xx+r*4.5*Math.cos(deflect),yy+r*4.5*Math.sin(deflect),.55);
  }
  g.restore();
}

// Render a complete horizontal cue into its own small transparent canvas.
// Rotate around the projected cue-ball center, not the table or screen center.
// The strip includes the longest possible pull and the offset power ticks;
// the only visual boundary is the browser viewport.
const cueCanvas=$('cue');
function drawCue(c,state,a,power,pull){
  const r=c.r,[x,y]=state.balls[0];
  const {s}=view;
  const len=Math.min(510,view.w*.55/s);
  const start=(1.56+(pull?5.9*power:0))*r;
  const margin=16*s+3;
  const width=Math.ceil((Math.max(len+7.46*r,13*r))*s+2*margin);
  const height=2*Math.ceil(3*r*s+margin);
  const pivotX=width-margin,pivotY=height/2;
  const cx=view.x+x*s,cy=view.y+y*s;
  const density=Math.max(2,view.dpr),pw=Math.ceil(width*density),ph=Math.ceil(height*density);
  if(cueCanvas.width!==pw||cueCanvas.height!==ph){
    cueCanvas.width=pw;cueCanvas.height=ph;
  }
  const style=cueCanvas.style;
  style.width=width+'px';style.height=height+'px';
  style.left=cx-pivotX+'px';style.top=cy-pivotY+'px';
  style.transformOrigin=pivotX+'px '+pivotY+'px';
  style.transform='rotate('+a+'rad)';
  const g=cueCanvas.getContext('2d');
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pw,ph);
  g.save();g.scale(pw/width,ph/height);g.translate(pivotX,pivotY);g.scale(s,s);
  // A short linear power scale follows the moving cue, not the screen edge.
  g.save();g.lineCap='round';
  for(let j=0;j<16;j++){
    const dx=-(3.2+j*.59)*r;
    g.beginPath();g.moveTo(dx,-1.7*r);g.lineTo(dx,-(2+.05*j)*r);
    g.strokeStyle=j<Math.round(power*16)?'#ffda51':'#f8ffe558';g.lineWidth=.23*r;g.stroke();
  }
  g.restore();
  g.translate(-start,0);
  const cuePath=(from,to,fill,dy=0)=>{
    const thickness=d=>r*(.155+.28*d/len);
    const a=thickness(from),b=thickness(to);
    g.beginPath();g.moveTo(-from,-a+dy);g.lineTo(-to,-b+dy);g.lineTo(-to,b+dy);g.lineTo(-from,a+dy);g.closePath();g.fillStyle=fill;g.fill();
  };
  g.shadowBlur=8*s*density;g.shadowOffsetY=4*s*density;g.shadowColor='#0213139d';
  cuePath(0,len,'#4c3118');
  g.shadowColor='transparent';
  const maple=grad(g,0,-r*.25,0,r*.3,[[0,'#a96733'],[.21,'#f3bf72'],[.4,'#f9e6aa'],[.65,'#e4aa5e'],[1,'#793d1d']]);
  cuePath(0,len,maple);cuePath(0,.72*r,'#fff0c9');cuePath(0,.24*r,'#93c6ce');
  for(const d of [.55,.59,.925])cuePath(len*d,len*(d+.016),'#552d1e');
  cuePath(len*.605,len,grad(g,0,-r*.43,0,r*.43,[[0,'#20130e'],[.32,'#984e29'],[.49,'#bf7c45'],[.75,'#5a2715'],[1,'#1f1810']]));
  for(const d of [.625,.637,.955])cuePath(len*d,len*(d+.008),'#f6cf80');
  g.restore();
  return {cx,cy,x2:cx-Math.cos(a)*(start+len)*s,y2:cy-Math.sin(a)*(start+len)*s};
}
function draw(game,a,power,canAim,pull=false,positions=null,glints=[],options={}){
  const c=boardFor(game);
  if(view.c!==c&&!measure(c))return;
  const {x,y,s,dpr}=view;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,table.width,table.height);
  ctx.drawImage(fixed,0,0);
  ctx.setTransform(dpr*s,0,0,dpr*s,dpr*x,dpr*y);
  cueCanvas.hidden=!canAim||!!positions;
  const shaft=cueCanvas.hidden?null:drawCue(c,game,a,power,pull);
  if(shaft&&options.guide!==false)sight(ctx,c,game,a,game.turn);
  if(!positions&&options.black){
    c.pockets.forEach(([px,py],i)=>{
      const selected=options.call===i;
      if(options.call!=null&&!selected)return;
      circle(ctx,px,py,c.r*c.pr*1.12,selected?'#071517':null,selected?'#ffe39d':'#fff3beb8',Math.max(2/s,c.r*(selected?.26:.15)));
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=selected?'#ffdc89':'#fff1cc';
      ctx.font='700 '+c.r*1.88+'px Arial,sans-serif';ctx.fillText(String(i+1),px,py);
    });
  }
  if(!positions&&options.free){
    const [cx,cy]=game.balls[0];circle(ctx,cx,cy,c.r*1.45,null,'#ffdc8d',Math.max(1.7/s,c.r*.14));

  }
  for(const p of glints)circle(ctx,p.x,p.y,c.r*(2.1+1.1*p.f),null,'rgba(255,209,129,'+(1-p.f)+')',2.5);
  if(!positions)restoreRoll(game);
  const balls=positions||game.balls;
  for(let i=balls.length-1;i>=0;i--){
    const pos=balls[i];if(!pos)continue;
    ctx.globalAlpha=!i&&options.free==='choose'&&!positions ? .50 : 1;
    sphere(ctx,pos[0],pos[1],c.r,i,poseAt(pos,i));
  }
  ctx.globalAlpha=1;
  return shaft;
}
