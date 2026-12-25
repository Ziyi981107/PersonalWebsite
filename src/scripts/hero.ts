import { clamp, fit, onThemeChange, reduceMotion, scene } from './motion';

const { sin, cos, hypot, floor } = Math;
function palette() {
  return document.documentElement.dataset.theme === 'light' ? {
    paper: true,
    word: ['#0A0B0A','#141514','#222321','#323431'],
    knot: ['#A6A39B','#8D8A82','#72706A','#595853','#42423E','#2E2F2C','#1E1F1D','#131413','#0B0C0B','#080908','#C63B19','#E6461A'],
    glyphs: '.:;=+*ox%#8@',
    ridge: '#C63B19', spark: '#E6461A', trail: '#141514', dust: '#E6461A'
  } : {
    paper: false,
    glyphs: '.:;=+*ox%#8@',
    word: ['#f6fffa','#d7eee6','#9ac8b8','#68998a'],
    knot: ['#205344','#296854','#2b8464','#2ca76c','#32bc74','#3bdc83','#50ee95','#64f5a7','#80ffbc','#a0ffcd','#c1ffe0','#e4fff3'],
    ridge: '#8dffbe', spark: '#ffd28b', trail: '#ffbd64', dust: '#69ffb2'
  };
}
let colors = palette();
const noise = '·+*:/@';
const trail = document.querySelector<HTMLCanvasElement>('[data-trail]')!;
const brush = trail.getContext('2d')!;
type Point = {x:number;y:number};
type Sample = Point & {time:number;speed:number};
const trace: Sample[] = [];
const sparks: (Sample & {vx:number;vy:number;char:string})[] = [];

// A shared pointer stroke spans both canvases and the whitespace between them.
const flow = scene(trail,(dt,time)=>{
  const {w,h}=fit(trail,brush);
  brush.clearRect(0,0,w,h);
  if(reduceMotion()) trace.length=sparks.length=0;
  while(trace.length && time-trace[0].time>235) trace.shift();
  brush.lineCap='round';
  for(let lane=-1;lane<=1;lane++) {
    for(let i=1;i<trace.length-1;i++) {
      const p=trace[i], a=trace[i-1], b=trace[i+1];
      const life=clamp(1-(time-p.time)/235,0,1);
      const dx=b.x-a.x, dy=b.y-a.y;
      const width=life*(.65+p.speed*1.6);
      const drift=lane*width*(1.3+sin(i*.21+time*.006))/Math.max(1,hypot(dx,dy));
      brush.beginPath();
      brush.moveTo((a.x+p.x)/2-dy*drift,(a.y+p.y)/2+dx*drift);
      brush.quadraticCurveTo(p.x-dy*drift,p.y+dx*drift,(p.x+b.x)/2-dy*drift,(p.y+b.y)/2+dx*drift);
      brush.globalAlpha=life*(lane?.19:.53);
      brush.lineWidth=lane ? width*.32 : width*(colors.paper ? .58 : 1);
      brush.strokeStyle=lane?colors.dust:colors.trail;
      brush.stroke();
    }
  }
  brush.font='12px "IBM Plex Mono",monospace';
  for(let i=sparks.length-1;i>=0;i--) {
    const p=sparks[i], age=(time-p.time)/340;
    if(age>=1) {sparks.splice(i,1);continue}
    p.x+=p.vx*dt;
    p.y+=p.vy*dt;
    brush.fillStyle=i%3?colors.trail:colors.dust;
    brush.globalAlpha=.6*(1-age)**2;
    brush.fillText(p.char,p.x,p.y);
  }
  brush.globalAlpha=1;
  return !!(trace.length || sparks.length);
});
trail.parentElement!.addEventListener('pointermove',event=>{
  if(reduceMotion() || event.pointerType==='touch') return;
  // Never draw a long connecting stroke across the biography or actions.
  if(event.target instanceof Element && event.target.closest('.identity :is(h2,p,.prompt,.actions),.strip,figcaption')) {
    trace.length=0;
    return;
  }
  const box=trail.getBoundingClientRect(), time=performance.now();
  const x=event.clientX-box.left, y=event.clientY-box.top;
  const prev=trace.at(-1);
  if(!prev || time-prev.time>95) {
    trace.length=0;
    trace.push({x,y,time,speed:0});
  } else {
    const dx=x-prev.x, dy=y-prev.y, dist=hypot(dx,dy);
    if(dist<1.2) return;
    const speed=prev.speed*.58+.42*clamp(dist/Math.max(5,time-prev.time)/1.8,0,1);
    const steps=Math.min(10,Math.ceil(dist/8));
    for(let i=1;i<=steps;i++) {
      const k=i/steps;
      const sample={x:prev.x+dx*k,y:prev.y+dy*k,time:prev.time+(time-prev.time)*k,speed};
      trace.push(sample);
      if(Math.random()<.12 && sparks.length<16) {
        const v=(Math.random()-.5)*(50+speed*60)/dist;
        sparks.push({...sample,vx:-dy*v,vy:dx*v-13,char:noise[floor(Math.random()*noise.length)]});
      }
    }
    if(trace.length>84) trace.splice(0,trace.length-84);
  }
  flow();
});

// Only existing ink reacts. Empty cells never turn into a disc of noise.
function field(canvas: HTMLCanvasElement, redraw: () => void) {
  const target = {x:0,y:0};
  const hits: Sample[]=[];
  canvas.addEventListener('pointermove',event=>{
    if(reduceMotion()) return;
    const box=canvas.getBoundingClientRect();
    const x=event.clientX-box.left, y=event.clientY-box.top;
    target.x=x/box.width-.5;
    target.y=y/box.height-.5;
    const last=hits.at(-1);
    if(last && hypot(last.x-x,last.y-y)<3) return;
    hits.push({x,y,time:performance.now(),speed:0});
    if(hits.length>24) hits.shift();
    redraw();
  });
  canvas.addEventListener('pointerleave',()=>{target.x=target.y=0;redraw()});
  return {
    target,
    update(time:number) {
      while(hits.length && (time-hits[0].time>400 || reduceMotion())) hits.shift();
      return hits.length>0;
    },
    paint(ctx:CanvasRenderingContext2D,x:number,y:number,time:number,radius:number) {
      for(let i=hits.length-1;i>=0;i--) {
        const p=hits[i], dx=x-p.x,dy=y-p.y, d2=dx*dx+dy*dy;
        if(d2>radius*radius) continue;
        const age=Math.max(0,time-p.time)/400;
        const power=(1-d2/(radius*radius))*(1-age)**2;
        if(power<.06) continue;
        const spring=power*sin(13*age)*.42;
        ctx.fillStyle=power>.55?colors.spark:colors.ridge;
        ctx.fillText(noise[floor(x+y+time/58)%noise.length],x+dx*spring,y+dy*spring-2*power);
        return true;
      }
      return false;
    }
  };
}

const title = document.querySelector<HTMLCanvasElement>('[data-title]')!;
const pen = title.getContext('2d')!;
// Seven-row letterforms, expanded into individual cells for the wordmark.
const letters = [
  [14,17,17,31,17,17,17], [16,16,16,16,16,16,31], [30,17,17,30,17,17,30],
  [31,16,16,30,16,16,31], [30,17,17,30,20,18,17], [31,4,4,4,4,4,4]
];
const word = field(title,()=>drawTitle());
const drawTitle = scene(title,(_,time)=>{
  const {w,h} = fit(title,pen);
  const step = w/107, row = h/15;
  pen.clearRect(0,0,w,h);
  pen.font = (colors.paper ? '700 ' : '600 ') + step*1.68+'px "IBM Plex Mono",monospace';
  pen.textBaseline='middle';
  pen.textAlign='center';
  const active = word.update(time);
  const moving=!reduceMotion();
  const scan=moving?(time*.016)%170-28:-50;
  const ink=colors.word;
  for(let j=0;j<14;j++) for(let i=0;i<105;i++) {
    const bit = floor(i/3)%6;
    const on = bit<5 && letters[floor(i/18)][floor(j/2)] & (16>>bit);
    const x = (i+1.5)*step, y = (j+.88)*row;
    if(!on) continue;
    if(active && word.paint(pen,x,y,time,clamp(w*.048,15,26))) continue;
    const next = j===13 || !(letters[floor(i/18)][floor((j+1)/2)] & (16>>bit));
    const beam=Math.max(0,1-Math.abs(i+j*.48-scan)/10);
    const density=clamp(floor((j/14)*2.5+((i*7+j*5)%9)/10),0,3);
    pen.globalAlpha=moving?.93+.07*sin(i*.08-time*.002+j*.28):1;
    pen.fillStyle=beam>.5?colors.ridge:ink[next?3:density];
    pen.fillText(next?'=':['@#8%','%#8&','x*+=','+:=-'][density][(i+j*3)%4],x,y);
    pen.globalAlpha=1;
  }
  return moving;
});

// A tube swept along a closed trefoil curve. Precompute the surface and its
// normals once. Per frame only rotate, depth-test and shade visible cells.
function trefoil() {
  const points:number[] = [];
  for (let i=0; i<400; i++) {
    const a = i*Math.PI/200;
    const x = sin(a)+2*sin(2*a), y = cos(a)-2*cos(2*a), z = -1.1*sin(3*a);
    const u = cos(a)+4*cos(2*a), v = -sin(a)+4*sin(2*a), w = -3.3*cos(3*a);
    const r = hypot(u,v), m = hypot(r,w);
    for (let j=0;j<52;j++) {
      const b = j*Math.PI/26;
      const nx = (-v*cos(b)-u*w/m*sin(b))/r;
      const ny = (u*cos(b)-v*w/m*sin(b))/r;
      const nz = r/m*sin(b);
      const radius = .69+.035*cos(b*10+a*12);
      points.push(x+nx*radius,y+ny*radius+.42,z+nz*radius,nx,ny,nz,cos(b*10+a*12));
    }
  }
  return new Float32Array(points);
}
const mesh = trefoil();
const art = document.querySelector<HTMLCanvasElement>('[data-knot]')!;
const ctx = art.getContext('2d')!;
const pointer = field(art,()=>render());
const button = document.querySelector<HTMLButtonElement>('[data-freeze]')!;
const pause = button.ariaLabel!;
let spinning = true;
button.addEventListener('click',()=>{
  spinning = !spinning;
  button.ariaLabel = spinning ? pause : button.dataset.resume!;
  button.textContent = spinning ? 'Ⅱ' : '▷';
  render();
});
let rx=0, ry=0, angle=0;
let depth = new Float32Array(), shade = new Float32Array();
const render = scene(art,(dt,time)=>{
  const {w,h} = fit(art,ctx);
  if(!w || !h) return false;
  ctx.clearRect(0,0,w,h);
  const moving = !reduceMotion();
  const active = pointer.update(time);
  if(spinning && moving) angle+=dt*.19;
  const k = 1-Math.exp(-6*dt);
  rx += ((moving?pointer.target.x:0)-rx)*k;
  ry += ((moving?pointer.target.y:0)-ry)*k;
  const a = .25+angle+rx*.75, b = -.16+.29*sin(angle*2)+ry*1.5, c = .24*cos(angle)+rx*1.35;
  const sa=sin(a), ca=cos(a), sb=sin(b), cb=cos(b), sc=sin(c), cc=cos(c);
  const scale = Math.min(w,h)/7.8;
  const dx = clamp(w/112,3.7,6.3), dy=dx*1.44;
  const cols = Math.ceil(w/dx), rows = Math.ceil(h/dy);
  if(depth.length!==cols*rows) {
    depth=new Float32Array(cols*rows);
    shade=new Float32Array(cols*rows);
  }
  depth.fill(-Infinity);
  for(let i=0;i<mesh.length;i+=7) {
    const x=mesh[i]*cc+mesh[i+2]*sc, z=-mesh[i]*sc+mesh[i+2]*cc;
    const y=mesh[i+1]*cb-z*sb, d=mesh[i+1]*sb+z*cb;
    const s=scale*14/(14-d);
    const col=floor((w/2+(x*ca-y*sa)*s)/dx);
    const row=floor((h/2+(x*sa+y*ca)*s)/dy);
    if(col<0 || col>=cols || row<0 || row>=rows) continue;
    const index=row*cols+col;
    if(depth[index]>=d) continue;
    depth[index]=d;
    const nx=mesh[i+3]*cc+mesh[i+5]*sc, nz=-mesh[i+3]*sc+mesh[i+5]*cc;
    const ny=mesh[i+4]*cb-nz*sb;
    const lighting = -.35*(nx*ca-ny*sa)-.65*(nx*sa+ny*ca)+.55*(mesh[i+4]*sb+nz*cb);
    const raw = 3.8+lighting*6+d*1.12+mesh[i+6]*1.2;
    shade[index]=colors.paper
      ? (raw>11.35 ? 11 : raw>10.55 ? 10 : clamp(floor(raw*.84),0,9))
      : clamp(floor(raw),0,11);
  }
  const ink = colors.knot;
  ctx.font=(colors.paper?'600 ':'500 ')+dx*1.63+'px "IBM Plex Mono",monospace';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  for(let i=0;i<depth.length;i++) {
    const blank = depth[i]===-Infinity;
    const dust = (i*6257%7919)<54;
    if(blank && !dust) continue;
    const x=(i%cols+.5)*dx, y=(floor(i/cols)+.5)*dy;
    if(!blank && active && pointer.paint(ctx,x,y,time,clamp(w*.04,16,25))) continue;
    // On paper, sculpt 10 monotonic graphite-to-obsidian engraving tones and reserve
    // surgical vermilion for peak helical crests and front occlusion silhouettes.
    const edge = colors.paper && depth[i] > .75 &&
      (depth[i]-depth[i-1] > 1.15 || depth[i]-depth[i-cols] > 1.15);
    const tone = edge ? 11 : shade[i];
    ctx.fillStyle=ink[blank ? (colors.paper ? i%2 : i%4) : tone];
    ctx.fillText(blank?i%3===0?'+':'.':colors.glyphs[tone],x,y);
  }
  return moving && (spinning || active || Math.abs(pointer.target.x-rx)+Math.abs(pointer.target.y-ry)>.001);
});

onThemeChange(() => {
  colors = palette();
  drawTitle();
  render();
  flow();
});
