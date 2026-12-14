// Offline replay. Use the browser client's real input handlers, physical
// simulation, painter, and event clock. No screenshot assets or saved games.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import {read,shared} from '../build.mjs';

const {createCanvas,Path2D,GlobalFonts}=createRequire(import.meta.url)('@napi-rs/canvas');
GlobalFonts.registerFromPath('src/fonts/Kaiqiu.woff','Kaiqiu');
if (process.env.CJK_FONT) GlobalFonts.registerFromPath(process.env.CJK_FONT,'Noto Sans CJK SC');
if (!GlobalFonts.families.some(f=>f.family==='Noto Sans CJK SC'))
  GlobalFonts.setAlias('Noto Sans CJK JP','Noto Sans CJK SC');

// Skia's Node binding otherwise mistakes the CSS weight 550 for a 550px
// font size. Map unavailable intermediate weights to the nearest static face.
const proto=Object.getPrototypeOf(createCanvas(1,1).getContext('2d'));
const font=Object.getOwnPropertyDescriptor(proto,'font');
Object.defineProperty(proto,'font',{...font,set(value){
  font.set.call(this,value.replace(/^([56]50) /,n=>(Number(n)+50)+' '));
}});

const W=1440,H=810,FPS=60;
const elements=new Map(), timers=new Map();
let now=0, nextFrame, animation=null;
const noop=()=>{};
const rect=el=>['left','top','width','height'].map(k=>parseFloat(el.style[k]));
function create(id){
  const canvas=['table','floor','cue','ink','potArt','canvas'].includes(id);
  const e=canvas?createCanvas(1,1):{};
  e.id=id;e.dataset={};e.style={};e.handlers={};e.value='';
  e.hidden=['find','potFx','toast'].includes(id);
  e.classList={contains:()=>false,toggle:noop};
  e.addEventListener=(type,handler)=>{e.handlers[type]=handler};
  e.setAttribute=e.removeAttribute=e.setPointerCapture=noop;
  e.append=child=>elements.set(child.id,child);
  e.getBoundingClientRect=()=>({left:rect(e)[0],top:rect(e)[1]});
  e.focus=()=>{doc.activeElement=e};
  Object.defineProperties(e,{
    clientWidth:{get:()=>parseFloat(e.style.width)},
    clientHeight:{get:()=>parseFloat(e.style.height)}
  });
  return e;
}
function by(id){
  if(!elements.has(id))elements.set(id,create(id));
  return elements.get(id);
}
Object.assign(by('stage').style,{width:W,height:H});
Object.assign(by('potArt'),{width:1000,height:580});
by('potArt').animate=(keys,options)=>{
  animation={start:now,duration:options.duration,keys};
  return {cancel(){animation=null}};
};
const doc={getElementById:by,createElement:create,addEventListener:noop};
const env={
  document:doc,window:{addEventListener:noop,devicePixelRatio:1},
  ResizeObserver:class{observe(){}}, location:{hash:''}, matchMedia:()=>({matches:false}),
  devicePixelRatio:1,Path2D,performance:{now:()=>now},
  requestAnimationFrame:fn=>{nextFrame=fn},
  setTimeout(fn,ms){const key={};timers.set(key,{fn,due:now+ms});return key},
  clearTimeout:key=>timers.delete(key)
};
const client=shared+['graphics','poster','client'].map(f=>read('src/'+f+'.js')).join('\n');
const app=new Function(...Object.keys(env),client+
  '\nreturn {get state(){return game}, get aim(){return angle}, get rolling(){return !!film}}')(...Object.values(env));

// Control the same four shots via the table's drag/release path. Only aim and
// power are inputs; the simulation decides which balls drop, and when.
const actions=[
  {release:318,power:89}, // default aim
  {release:558,power:41,aim:-.9424040133953691},
  {release:747,power:56,aim:1.613477784103757},
  {release:922,power:56,aim:-.731623001322394}
];
function input(frame){
  if(frame===92)by('mapBtn').onclick();
  if(frame===139)by('court44').onclick();
  if(frame===177)by('court22').onclick();
  if(frame===230)by('pickStart').onclick();
  for(const shot of actions){
    const i=frame-shot.release+53;
    if(i<0||i>53)continue;
    const event=(type,x,y)=>by('table').handlers[type]({
      button:0,isPrimary:true,pointerId:1,clientX:x,clientY:y
    });
    if(i===0){
      assert.equal(app.rolling,false);
      shot.aim??=app.aim;
      event('pointerdown',W/2,H/2);
    }
    const t=Math.min(1,i/44),distance=(5+1.8*shot.power)*t*t*(3-2*t);
    event(i===53?'pointerup':'pointermove',W/2-distance*Math.cos(shot.aim),H/2-distance*Math.sin(shot.aim));
    if(i===53){
      assert.equal(app.rolling,true);
      assert.equal(+by('power').value,shot.power);
      console.log('frame',frame,'angle',app.aim,'power',shot.power);
    }
  }
}

const frameCanvas=createCanvas(W,H),g=frameCanvas.getContext('2d');
function cue(){
  const c=by('cue');
  if(c.hidden)return;
  const [l,t]=rect(by('cueStage')),[x,y,w,h]=rect(c);
  const [ax,ay]=c.style.transformOrigin.split(' ').map(parseFloat);
  g.save();g.translate(l+x+ax,t+y+ay);
  g.rotate(parseFloat(c.style.transform.slice(7)));
  g.drawImage(c,-ax,-ay,w,h);g.restore();
}

// Only DOM text, CSS transforms and the centered print need compositing.
// The poster, table, balls, guide, cue and pocket print are all game canvases.
function hints(){
  const el=by('hint');
  if(el.hidden||by('play').hidden)return;
  const [x,y,,h]=rect(el),size=parseFloat(el.style.fontSize);
  const pull=el.className==='pull';
  g.save();g.translate(x,y+(el.dataset.dodge==='above'?-0.75:.5)*h);
  g.textBaseline='middle';g.fillStyle='#fff2d2';
  g.font=pull?'400 '+size*1.8+'px Kaiqiu,"Noto Sans CJK SC"':'600 '+size*1.18+'px "Noto Sans CJK SC"';
  if(pull){
    g.beginPath();g.arc(9,-32,8,0,Math.PI*2);g.fill();
    for(let j=22;j<90;j+=10)g.fillRect(j,-33,4,2);
    g.transform(1,0,-.1,1,0,0);
  }
  g.fillText(by('prompt').textContent,0,pull?2:-18);
  g.font=size+'px "Noto Sans CJK SC"';g.fillStyle='#afcebf';
  g.fillText(by('detail').textContent,0,pull?42:20);g.restore();
}
function notice(){
  const el=by('toast');
  if(el.hidden)return;
  const parts=el.textContent.split(' · '),x=W*.03,y=H*.36;
  g.save();g.fillStyle='#102e30ee';g.fillRect(x,y,199,13+36*parts.length);
  g.fillStyle='#ffda51';g.fillRect(x,y,4,13+36*parts.length);
  g.font='500 24px "Noto Sans CJK SC"';g.textBaseline='middle';
  parts.forEach((s,i)=>g.fillText(s,x+16,y+23+i*36));g.restore();
}
function pocketPrint(){
  if(by('potFx').hidden||!animation)return;
  const {start,duration,keys}=animation;
  const u=(now-start)/duration;
  const j=keys.findIndex((k,i)=>i>0&&u<=(k.offset??1));
  if(j<0)return;
  const a=keys[j-1],b=keys[j],offset=a.offset??0,t=(u-offset)/((b.offset??1)-offset);
  function mix(name,unit,base){
    const val=k=>Number(k.transform.split(name+'(')[1]?.split(unit)[0]??base);
    return val(a)*(1-t)+val(b)*t;
  }
  const scale=mix('scale',')',1),w=Math.min(W*.4,H*.68,550),h=.58*w;
  g.save();g.translate(W/2,H/2);g.scale(scale,scale);
  g.globalAlpha=a.opacity*(1-t)+b.opacity*t;
  g.rotate(mix('rotate','deg',0)*Math.PI/180);g.translate(0,mix('translateY','%',0)*h/100);
  g.drawImage(by('potArt'),-w/2,-h/2,w,h);g.restore();
}
function render(){
  g.drawImage(by('floor'),0,0);
  g.drawImage(by('table'),...rect(by('table')));
  g.drawImage(by('ink'),0,0);
  hints();notice();cue();pocketPrint();
  return frameCanvas.data();
}

const smoke=process.argv.includes('--smoke');
const output=smoke?'docs/smoke.mp4':'docs/gameplay.mp4';
const child=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y',
  '-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r',String(FPS),'-i','pipe:0',
  '-c:v','libx264','-preset','veryfast','-threads','4','-crf','17','-pix_fmt','yuv420p',
  '-movflags','+faststart','-an',output],{stdio:['pipe','inherit','inherit']});
const finished=once(child,'close');
try{
  let last='';
  for(let frame=0;frame<(smoke?462:1080);frame++){
    now=1000*frame/FPS;
    for(const [key,timer] of timers)if(timer.due<=now){timers.delete(key);timer.fn()}
    const step=nextFrame;nextFrame=null;
    step?.(now);input(frame);
    const msg=by('potReport').textContent;
    if(msg&&msg!==last)console.log('frame',frame,msg);
    last=msg;
    if(!child.stdin.write(render()))await once(child.stdin,'drain');
  }
}finally{child.stdin.end()}
assert.equal((await finished)[0],0);
const state=app.state;
assert.equal(state.id,22);
assert.equal(state.shots,smoke?1:4);
assert.equal(state.turn,0);
assert.deepEqual(state.groups,smoke?[null,null]:[1,0]);
assert.deepEqual(state.balls.flatMap((p,i)=>p?[]:[i]),smoke?[7,13,15]:[7,9,10,12,13,15]);
console.log(output,state.shots+' shots verified');

