import { lake, WALK_SPEED_H, groundDistance } from './lake';
import { clamp, fit, reduceMotion } from './motion';

const intro = document.querySelector<HTMLDialogElement>('#intro')!;
const canvas = intro.querySelector('canvas')!;
const guide = intro.querySelector<HTMLElement>('.guide')!;
const ctx = canvas.getContext('2d')!;
const tilt = intro.querySelector<HTMLButtonElement>('[data-tilt]')!;
const original = tilt.textContent;
const skip = intro.querySelector<HTMLButtonElement>('[data-skip]')!;
skip.onclick = null;
type Point = { x:number; y:number };
type Sensor = typeof DeviceOrientationEvent & { requestPermission?:()=> Promise<string> };
const directions: Record<string,Point> = {
  w:{x:0,y:-1}, a:{x:-1,y:0}, s:{x:0,y:1}, d:{x:1,y:0}
};
const arrows: Record<string,string> = {arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};

function play() {
  if (!intro.open) intro.showModal();
  document.dispatchEvent(new Event('introchange'));
  const abort = new AbortController();
  const {signal} = abort;
  const keys = new Set<string>();
  let frame = 0, last = 0, elapsed = 0;
  let world:ReturnType<typeof lake>;
  let w = 0, h = 0;
  let px=0, py=0, facing=1, heading=1, pace=0;
  let destination: Point | undefined;
  let baseline: Point | undefined;
  let steer: Point | undefined;
  let timeout = 0, entering = 0;
  function size() {
    const x = w?px/w:.36, y = h?py/h:.68;
    const goingToGate = world && destination===world.gate;
    const target = destination && w && h ? {x:destination.x/w,y:destination.y/h} : undefined;
    ({w,h}=fit(canvas,ctx));
    if(!w || !h) return;
    world=lake(w,h,canvas.width/w,guide.offsetTop);
    ({x:px,y:py}=world.constrain(w*x,h*y));
    destination=goingToGate ? world.gate : target && world.constrain(target.x*w,target.y*h);
    wake();
  }
  const observer = new ResizeObserver(entries=>{
    if (w!==canvas.clientWidth || h!==canvas.clientHeight || entries.some(e=>e.target===guide)) size();
  });
  observer.observe(canvas);
  observer.observe(guide);
  if(document.fonts.status==='loading') {
    document.fonts.ready.then(()=>{ if(!signal.aborted && !entering) size() });
  }
  function wake() {
    if(!frame && !signal.aborted && !document.hidden) frame=requestAnimationFrame(update);
  }
  function update(time:number) {
    frame=0;
    if(!w || !h || document.hidden) return;
    const dt=Math.min(.05,(time-last)/1000);
    last=time;
    const reduced=reduceMotion();
    if(!reduced) elapsed+=dt;
    if(entering) {
      const entry=(time-entering)/1000;
      if(reduced) return void finish();
      const step=clamp(entry/.22,0,1);
      const approach=1-(1-step)**2;
      world.paint(ctx,elapsed,px+(world.gate.x-px)*approach,py+(world.gate.y-.17*world.radius-py)*approach,
        0,pace*(1-step),facing,entry);
      const reveal=clamp((entry-1.5)/.25,0,1);
      intro.style.opacity=String(1-reveal*reveal*(3-2*reveal));
      if(entry>=1.75) finish(true);
      else wake();
      return;
    }
    let x=0,y=0;
    const speed=WALK_SPEED_H*world.heightAt(py);
    if(keys.size) {
      for(const key of keys) {x+=directions[key].x; y+=directions[key].y}
    } else if(destination) {
      x=destination.x-px; y=destination.y-py;
      if(groundDistance(x,y)<=speed*dt+1) {
        px=destination.x; py=destination.y;
        destination=undefined;
        x=y=0;
      }
    } else if(steer) ({x,y}=steer);
    const distance = groundDistance(x,y);
    const scale=speed*dt/Math.max(distance,1);
    const prevX=px, prevY=py;
    const next=world.constrain(px+x*scale,py+y*scale);
    // Keep a constant walking speed when sliding along a steep side wall.
    const slide=Math.min(1,speed*dt/(groundDistance(next.x-px,next.y-py)||1));
    px+=(next.x-px)*slide;
    py+=(next.y-py)*slide;
    const {gate,radius}=world;
    const travel=groundDistance(px-prevX,py-prevY);
    const walking=travel>.05 && !reduced;
    const ease=1-Math.exp(-dt*14);
    pace=reduced?0:pace+((walking?1:0)-pace)*ease;
    // Keep the last horizontal heading through vertical steps and stops.
    if(Math.abs(px-prevX)>.05) heading=Math.sign(px-prevX);
    facing=reduced?heading:facing+clamp(heading-facing,-dt*12,dt*12);
    world.paint(ctx,reduced?0:elapsed,px,py,0,pace,facing);
    // Click-to-walk reaches the actual sill depth. Keep a forgiving opening for manual steering.
    const atGate=destination!==gate &&
      Math.abs(px-gate.x)<radius*.68 && Math.abs(py-gate.y+radius*.17)<radius*.31;
    if(atGate) {
      if(reduced) finish();
      else {
        entering=time;
        intro.classList.add('entering');
        disableTilt();
        wake();
      }
      return;
    }
    if(!reduced || distance>0) wake();
  }
  function disableTilt(unavailable=false) {
    clearTimeout(timeout);
    window.removeEventListener('deviceorientation',orientation);
    baseline=steer=undefined;
    tilt.textContent=unavailable?tilt.dataset.off!:original;
    tilt.setAttribute('aria-pressed','false');
    tilt.disabled=unavailable;
  }
  function orientation(event:DeviceOrientationEvent) {
    if(event.beta===null || event.gamma===null) return;
    clearTimeout(timeout);
    baseline ??= { x:event.gamma, y:event.beta };
    const angle=(screen.orientation?.angle ?? 0)*Math.PI/180;
    const x=event.gamma-baseline.x,y=event.beta-baseline.y;
    const axis=(value:number)=>Math.abs(value)<3?0:value/16;
    steer={x:axis(x*Math.cos(angle)+y*Math.sin(angle)),y:axis(y*Math.cos(angle)-x*Math.sin(angle))};
    wake();
  }
  disableTilt();
  tilt.addEventListener('click',async()=>{
    if(tilt.ariaPressed==='true') return disableTilt();
    const sensor=window.DeviceOrientationEvent as Sensor | undefined;
    if(!sensor) return disableTilt(true);
    tilt.disabled=true;
    try {
      const allowed=!sensor.requestPermission || await sensor.requestPermission()==='granted';
      if(signal.aborted || entering) return;
      if(!allowed) return disableTilt(true);
      destination=undefined;
      tilt.disabled=false;
      tilt.ariaPressed='true';
      tilt.textContent=tilt.dataset.on!;
      window.addEventListener('deviceorientation',orientation,{signal});
      timeout=window.setTimeout(()=>disableTilt(true),2000);
    } catch { if(!signal.aborted) disableTilt(true) }
  },{signal});
  canvas.addEventListener('pointerdown',e=>{
    if(tilt.ariaPressed==='true') disableTilt();
    if(!world || entering) return;
    const {gate,radius}=world;
    destination=Math.hypot(e.offsetX-gate.x,(e.offsetY-gate.y+radius)*.55)<radius*1.4
      ? gate : world.constrain(e.offsetX,e.offsetY);
    wake();
  },{signal});
  function keyboard(e:KeyboardEvent) {
    if(e.key==='Escape' || (e.key==='Enter' && e.target!==tilt)) {
      e.preventDefault();
      if(e.type==='keydown') finish();
      return;
    }
    const code=e.key.toLowerCase();
    const key=arrows[code]??code;
    if(!Object.hasOwn(directions,key)) return;
    if(e.type==='keydown' && (e.ctrlKey || e.metaKey || e.altKey)) return;
    e.preventDefault();
    destination=undefined;
    if(e.type==='keydown') keys.add(key);
    else keys.delete(key);
    wake();
  }
  function clear() {keys.clear();last=0}
  window.addEventListener('blur',clear,{signal});
  document.addEventListener('visibilitychange',()=>{clear();wake()},{signal});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',wake,{signal});
  window.addEventListener('keydown',keyboard,{signal});
  window.addEventListener('keyup',keyboard,{signal});
  skip.addEventListener('click',()=>finish(),{signal});
  intro.addEventListener('cancel',e=>{e.preventDefault();finish()},{signal});
  function stop() {
    abort.abort();
    observer.disconnect();
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
  }
  async function finish(revealed=false) {
    if(signal.aborted) return;
    stop();
    try {sessionStorage.setItem('pw-intro','1')} catch {}
    if(!revealed) {
      intro.classList.add('entering');
      const fade=intro.animate([{opacity:getComputedStyle(intro).opacity},{opacity:0}],
        {duration:reduceMotion()?120:200,easing:'ease-out'});
      await fade.finished.catch(()=>{});
    }
    intro.close();
    intro.style.removeProperty('opacity');
    intro.classList.remove('entering');
    document.dispatchEvent(new Event('introchange'));
  }
  window.addEventListener('pagehide',e=>{if(!e.persisted) stop()},{signal});
  size();
}

document.querySelector('[data-replay]')?.addEventListener('click',play);
if(intro.open) play();
