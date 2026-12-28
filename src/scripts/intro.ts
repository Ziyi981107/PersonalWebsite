import { lake, WALK_SPEED_H, groundDistance } from './lake';
import { clamp, fit, reduceMotion } from './motion';

const intro = document.querySelector<HTMLDialogElement>('#intro')!;
const canvas = intro.querySelector('canvas')!;
const guide = intro.querySelector<HTMLElement>('.guide')!;
const ctx = canvas.getContext('2d')!;
const tilt = intro.querySelector<HTMLButtonElement>('[data-tilt]')!;
const original = tilt.textContent;
const close = intro.querySelector<HTMLButtonElement>('[data-close]')!;
const labels = Array.from(intro.querySelectorAll<HTMLButtonElement>('.gate'));
type Point = { x:number; y:number };
type Sensor = typeof DeviceOrientationEvent & { requestPermission?:()=> Promise<string> };
const directions: Record<string,Point> = {
  w:{x:0,y:-1}, a:{x:-1,y:0}, s:{x:0,y:1}, d:{x:1,y:0}
};
const arrows: Record<string,string> = {arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};

export function play() {
  if (intro.open) return;
  intro.showModal();
  document.dispatchEvent(new Event('introchange'));
  const abort = new AbortController();
  const {signal} = abort;
  const keys = new Set<string>();
  let frame = 0, last = 0, elapsed = 0;
  let world:ReturnType<typeof lake>;
  let w = 0, h = 0, guideTop = 0;
  let px=0, py=0, facing=1, heading=1, pace=0;
  let destination: Point | undefined;
  let baseline: Point | undefined;
  let steer: Point | undefined;
  let timeout = 0, entering = 0, chosen = -1;
  function size() {
    const x = w?px/w:.5, y = h?py/h:.72;
    const goingToGate = destination ? world.gates.indexOf(destination) : -1;
    const target = destination && w && h ? {x:destination.x/w,y:destination.y/h} : undefined;
    ({w,h}=fit(canvas,ctx));
    if(!w || !h) return;
    guideTop=guide.offsetTop;
    world=lake(w,h,canvas.width/w,guideTop);
    ({x:px,y:py}=world.constrain(w*x,h*y));
    destination=goingToGate>=0 ? world.gates[goingToGate] : target && world.constrain(target.x*w,target.y*h);
    world.gates.forEach((gate,i)=>{
      labels[i].style.left=gate.x+'px';
      labels[i].style.top=(gate.y-world.radius*2.85)+'px';
    });
    wake();
  }
  const observer = new ResizeObserver(()=>{
    if (w!==canvas.clientWidth || h!==canvas.clientHeight || guideTop!==guide.offsetTop) size();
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
    if(reduced && destination && skipGateWalk(destination)) return;
    if(!reduced) elapsed+=dt;
    if(entering) {
      const entry=(time-entering)/1000;
      const gate=world.gates[chosen];
      if(reduced) return void finish(labels[chosen].dataset.href);
      const step=clamp(entry/.22,0,1);
      const approach=1-(1-step)**2;
      world.paint(ctx,elapsed,px+(gate.x-px)*approach,py+(gate.y-.17*world.radius-py)*approach,
        pace*(1-step),facing,entry);
      if(entry>=1.75) finish(labels[chosen].dataset.href);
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
    const {gates,radius}=world;
    const travel=groundDistance(px-prevX,py-prevY);
    const walking=travel>.05 && !reduced;
    const ease=1-Math.exp(-dt*14);
    pace=reduced?0:pace+((walking?1:0)-pace)*ease;
    // Keep the last horizontal heading through vertical steps and stops.
    if(Math.abs(px-prevX)>.05) heading=Math.sign(px-prevX);
    facing=reduced?heading:facing+clamp(heading-facing,-dt*12,dt*12);
    world.paint(ctx,reduced?0:elapsed,px,py,pace,facing);
    // Click-to-walk reaches the actual sill depth. Keep a forgiving opening for manual steering.
    chosen=destination && gates.includes(destination) ? -1 : gates.findIndex(gate=>
      Math.abs(px-gate.x)<radius*.68 && Math.abs(py-gate.y+radius*.17)<radius*.31);
    if(chosen>=0) {
      if(reduced) finish(labels[chosen].dataset.href);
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
    if(entering) return;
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
  // A gate can be selected before or during a change to reduced motion.
  function skipGateWalk(point:Point) {
    const index=world.gates.indexOf(point);
    if(index<0) return false;
    void finish(labels[index].dataset.href);
    return true;
  }
  function walkTo(point:Point) {
    if(entering) return;
    if(reduceMotion() && skipGateWalk(point)) return;
    if(tilt.ariaPressed==='true') disableTilt();
    destination=point;
    wake();
  }
  labels.forEach((label,i)=>label.addEventListener('click',()=>walkTo(world.gates[i]),{signal}));
  canvas.addEventListener('pointerdown',e=>{
    if(!world || entering) return;
    const {gates,radius}=world;
    const gate=gates.find(g=>Math.hypot(e.offsetX-g.x,(e.offsetY-g.y+radius)*.55)<radius*1.4);
    walkTo(gate ?? world.constrain(e.offsetX,e.offsetY));
  },{signal});
  function keyboard(e:KeyboardEvent) {
    if(e.key==='Escape') {
      e.preventDefault();
      if(e.type==='keydown') finish();
      return;
    }
    const code=e.key.toLowerCase();
    const key=arrows[code]??code;
    if(!Object.hasOwn(directions,key)) return;
    if(e.type==='keydown' && (e.ctrlKey || e.metaKey || e.altKey)) return;
    e.preventDefault();
    if(e.type==='keydown') {
      destination=undefined;
      keys.add(key);
    }
    else keys.delete(key);
    wake();
  }
  function clear() {keys.clear();last=0}
  window.addEventListener('blur',clear,{signal});
  document.addEventListener('visibilitychange',()=>{clear();wake()},{signal});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',wake,{signal});
  window.addEventListener('keydown',keyboard,{signal});
  window.addEventListener('keyup',keyboard,{signal});
  close.addEventListener('click',()=>finish(),{signal});
  intro.addEventListener('cancel',e=>{e.preventDefault();finish()},{signal});
  function stop() {
    abort.abort();
    observer.disconnect();
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
  }
  async function finish(href?:string) {
    if(signal.aborted) return;
    stop();
    if(!href && !reduceMotion()) {
      intro.classList.add('entering');
      const fade=intro.animate([{opacity:1},{opacity:0}],
        {duration:200,easing:'ease-out'});
      await fade.finished.catch(()=>{});
    }
    intro.close();
    intro.classList.remove('entering');
    document.dispatchEvent(new Event('introchange'));
    if(href) window.location.assign(href);
  }
  window.addEventListener('pagehide',e=>{if(!e.persisted) stop()},{signal});
  size();
}
