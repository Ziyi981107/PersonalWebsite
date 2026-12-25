import { clamp } from './motion';

const { sin, cos, floor, abs, PI } = Math;
const tau = PI*2;

// Cache the city and its perspective grid per viewport.
export function lake(w:number,h:number,dpr:number,guideTop:number) {
  const layer = document.createElement('canvas');
  layer.width = w*dpr;
  layer.height = h*dpr;
  const bg = layer.getContext('2d')!;
  bg.scale(dpr,dpr);
  bg.fillStyle='#000';
  bg.fillRect(0,0,w,h);
  const unit = clamp(Math.min(w/125,h/94),4.1,9);
  const line = unit*1.45;
  const horizon = h*.405;
  const gate = { x:w*.62, y:h*.515 };
  let seed=781;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const glyph=(set:string)=>set[floor(rand()*set.length)];
  const font = '600 '+unit*1.62+'px "IBM Plex Mono",monospace';
  bg.font=font;
  bg.textAlign='center';
  bg.textBaseline='middle';
  function glow(ctx:CanvasRenderingContext2D,x:number,y:number,r:number,color:string) {
    const fade=ctx.createRadialGradient(x,y,0,x,y,r);
    fade.addColorStop(0,color);
    fade.addColorStop(1,'transparent');
    ctx.fillStyle=fade;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  const vanishing=w*.54;
  const step = clamp(Math.min(w/60,h/96),4.1,9);
  const radius = step*6.4;
  const columnDepth=h*.22, columnWidth=.14, footWidth=.62;
  const innerSlope=(1-columnWidth*footWidth)/columnDepth;
  const clearance=step*5.5/((w-vanishing)*innerSlope);
  const yMin=horizon+Math.max(clamp(clearance,h*.022,h*.08),.60*(gate.y-horizon));
  const yMax=Math.max(gate.y,guideTop-step*1.5);
  const K=.59*(2*radius-1.4*step)/(gate.y-horizon);
  const characterHeightAt=(y:number)=>K*Math.max(0,y-horizon);
  function constrain(x:number,y:number) {
    y=clamp(y,yMin,yMax);
    // Project the inner edge of the column feet back to the vanishing
    // point. Leave room for the swinging coat even at the far end.
    const depth=Math.min(1,(y-horizon)*innerSlope);
    const margin=.24*characterHeightAt(y);
    const left=Math.max(margin,vanishing-Math.max(0,vanishing*depth-margin));
    const right=Math.min(w-margin,vanishing+Math.max(0,(w-vanishing)*depth-margin));
    return {x:clamp(x,left,right),y};
  }
  const code='01/<>|:+*#%アイウエコシナカヌハ';
  glow(bg,vanishing,horizon,h*.55,'#0c533c99');
  // Staggered towers. Recessed vertical strips and rooftop aerials retain
  // a readable silhouette even through the moving rain.
  for(let plane=0;plane<3;plane++) {
    for(let x=0;x<w;) {
      const cols=3+floor(rand()*9);
      const width=unit*cols;
      const height=(.06+rand()*.22+abs(x/w-.54)*.25)*(1-plane*.18)*h;
      const top=horizon-height;
      bg.fillStyle=['#06201b','#041713','#020e0e'][plane];
      bg.fillRect(x,top,width,height);
      bg.fillStyle='#36886c';
      bg.fillRect(x,top,width,1);
      if(rand()>.5) {
        bg.fillRect(x+width*.7,top-line*3,1,line*3);
        glow(bg,x+width*.7,top-line*3,unit*1.6,'#7dffb9ae');
      }
      for(let col=0;col<cols;col++) {
        const cx=x+unit*(col+.5);
        const lit=rand()>.81;
        for(let y=top+line*.62;y<horizon;y+=line) {
          bg.fillStyle=lit?'#337964':rand()<.14?'#285f54':'#0c322b';
          bg.fillText(glyph(lit?code:':.||='),cx,y);
        }
      }
      x+=width+unit*(.4+rand());
    }
  }

  function lineTo(x:number,y:number,endX:number,endY:number,color:string) {
    bg.strokeStyle=color;
    bg.beginPath();bg.moveTo(x,y);bg.lineTo(endX,endY);bg.stroke();
  }
  // Converging overhead beams and lit columns, farthest to closest.
  for(const side of [-1,1]) {
    const reach=side<0?vanishing:w-vanishing;
    const edge=vanishing+side*reach;
    for(let j=0;j<7;j++) {
      lineTo(edge,h*(-.2+j*.051),vanishing,horizon, j===3?'#38836a':'#14513e');
    }
    for(let i=0;i<8;i++) {
      const u=.27+.73*(i/7)**1.75;
      const cx=vanishing+side*reach*u;
      if(abs(cx-gate.x)<radius*1.5) continue;
      const width=reach*u*columnWidth;
      const top=horizon-u*h*.49, base=horizon+u*columnDepth;
      bg.fillStyle='#010807';
      bg.fillRect(cx-width*.5,top,width,base-top);
      bg.fillStyle='#0b2d25';
      bg.fillRect(cx-width*.32,top,width*.64,base-top);
      for(let j=0;j<4;j++){
        const x=cx+side*width*(j/4-.5);
        lineTo(x,top,x,base,j?'#21584b':'#68c497');
      }
      for(let y=top;y<base;y+=line) {
        bg.fillStyle=rand()>.86?'#6ed5a7':'#326956';
        bg.fillText(glyph(code),cx,y);
        if(width>unit*5) {
          bg.fillStyle='#123b34';
          bg.fillText(glyph('[]::'),cx-width*.27,y);
          bg.fillText(glyph('||+:'),cx+width*.27,y);
        }
      }
      for(const y of [top,base-line,base]){
        bg.fillStyle='#306453';bg.fillRect(cx-width*footWidth,y,width*2*footWidth,2);
      }
      glow(bg,cx,base,width*1.3,'#40ff994f');
    }
  }
  for(let i=-12;i<=12;i++) {
    const dx=w*i*.14;
    lineTo(vanishing,horizon,vanishing+dx,h,'#346e5e66');
  }
  for(let i=1;i<16;i++) {
    const y=horizon+(h-horizon)*(i/15)**2;
    lineTo(0,y,w,y,'#275c4e66');
  }
  // Receding chevrons point from the spawn towards the gate.
  for(let i=1;i<=7;i++) {
    const u=i/8;
    const x=w*.36+(gate.x-w*.36)*u, y=h*.68+(gate.y-h*.68)*u;
    const scale=unit*(1.65-.72*u);
    lineTo(x-scale,y,x+scale*.5,y-scale*.46,'#79ebae99');
    lineTo(x+scale*.5,y-scale*.46,x+scale,y+scale*.23,'#79ebae99');
  }
  const streams=Array.from({length:floor(w/unit*.36)},()=>({
    x:rand()*w,y:rand()*horizon,speed:14+rand()*52,length:4+floor(rand()*13)
  }));
  const rain=Array.from({length:Math.min(1300,floor(w*h/1150))},()=>({
    x:rand()*w,y:rand()*h,speed:230+rand()*450
  }));
  const motes=Array.from({length:floor(w/unit*.37)},()=>({
    x:rand()*w,y:(.3+rand()*.58)*h,p:rand()*tau
  }));
  const ripples=Array.from({length:floor(w/unit*.35)},()=>({
    x:rand()*w,y:horizon+rand()*(h-horizon),p:rand(),size:1+rand()*3
  }));
  const mist=Array.from({length:floor(w/unit*2)},()=>({
    x:rand()*w,y:(.38+rand()*.11)*h,p:rand()*tau,s:glyph(code)
  }));
  const waves=Array.from({length:floor(w*h/(unit*line)*.032)},()=>({
    x:rand()*w,y:horizon+rand()*(h-horizon),p:rand()*tau,s:glyph('~─=-_01').repeat(1+floor(rand()*4))
  }));

  function paintStreet(ctx:CanvasRenderingContext2D,t:number) {
    ctx.globalAlpha=1;
    ctx.drawImage(layer,0,0,w,h);
    ctx.font=font;
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    for(let y=0;y<horizon;y+=line*.51) {
      const width=sin(y*.112+t*2)*unit*(.6+y/horizon*3);
      ctx.globalAlpha=.48*(1-y/horizon)**1.35;
      ctx.drawImage(layer,0,(horizon-y-line)*dpr,w*dpr,line*dpr,width,horizon+y*1.32,w,line*.69);
    }
    for(const wave of waves) {
      const phase=wave.p+t*1.45;
      const x=wave.x+sin(phase)*unit*.8;
      ctx.globalAlpha=(.42+sin(phase)*.28)*Math.min(1,(h-wave.y)/(.24*h));
      ctx.fillStyle=abs(x-gate.x)<radius*1.1?'#52be93':'#327060';
      ctx.fillText(wave.s,x,wave.y);
    }
    for(const stream of streams) {
      const head=(stream.y+t*stream.speed)%(horizon+line*stream.length);
      if(abs(stream.x-gate.x)<radius*1.45 && head>horizon*.63) continue;
      for(let j=0;j<stream.length;j++) {
        const y=head-j*line;
        if(y<0 || y>horizon) continue;
        ctx.globalAlpha=.7*(1-j/stream.length)**1.6;
        ctx.fillStyle=j?'#38cf80':'#9debbb';
        ctx.fillText(code[(floor(stream.y+t*3)+j*7)%code.length],stream.x,y);
      }
    }
    ctx.fillStyle='#47d399';
    for(const m of mist) {
      ctx.globalAlpha=.18+.15*sin(m.p+t);
      ctx.fillText(m.s,(m.x+t*14)%w,m.y+sin(m.p+t*.7)*line*1.64);
    }
    ctx.globalAlpha=.24;
    ctx.strokeStyle='#8bf9c4';
    ctx.lineWidth=.7;
    ctx.beginPath();
    for(const drop of rain) {
      const x=(drop.x+w-t*23%w)%w, y=(drop.y+t*drop.speed)%h;
      ctx.moveTo(x,y);ctx.lineTo(x-.55,y+drop.speed*.016);
    }
    ctx.stroke();
    for(const m of ripples) {
      const age=(m.p+t*1.11)%1;
      ctx.globalAlpha=.52*(1-age);
      ctx.beginPath();
      ctx.ellipse(m.x,m.y,age*unit*m.size,age*unit*m.size*.2,0,0,tau);
      ctx.stroke();
    }
    ctx.fillStyle='#bcffca';
    for(const m of motes) {
      ctx.globalAlpha=.5+.48*sin(t*1.7+m.p*4);
      ctx.fillRect(m.x+unit*2*sin(t*.4+m.p),m.y+unit*cos(t+m.p),1.6,1.6);
    }
  }
  let drawTraveller=traveller(gate,radius,h,guideTop),animated=false;
  let shatter:ReturnType<typeof glyphShatter> | undefined;
  return {gate, radius, unit, constrain, heightAt:characterHeightAt, paint(ctx:CanvasRenderingContext2D,t:number,px:number,py:number,_stride:number,pace:number,facing:number,entry=0) {
    const pulse=sin(t*2);
    const r=radius*(1+.025*pulse);
    const cx=gate.x, cy=gate.y-r*1.17;
    if(!shatter) {
      paintStreet(ctx,t);
      ctx.globalAlpha=1;
      glow(ctx,cx,cy,r*2.35,'#00ff8038');
      ctx.font='600 '+step*1.75+'px "IBM Plex Mono",monospace';
      for(let ring=0;ring<3;ring++) for(let i=0;i<52;i++) {
        if(ring===2 && i%4===0) continue;
        const a=tau*i/52 + (ring===2?-.48:.28)*t;
        const x=cx+cos(a)*r*(.76+.19*ring);
        const y=cy+sin(a)*r*(1+.19*ring);
        ctx.fillStyle=['#38b686','#aaffcc','#30fa88'][ring];
        ctx.globalAlpha=.77+sin(a*4+t*2)*.23;
        ctx.fillText('01@/\\*+:'[i%8],x,y);
        ctx.globalAlpha*=.34;
        ctx.fillText('~',x+sin(t*3+y*.35)*step*1.6,gate.y+(gate.y-y)*.63);
      }
      ctx.globalAlpha=1;
      ctx.fillStyle='#aaffc9';
      ctx.shadowColor='#00ff63';
      ctx.shadowBlur=9;
      ctx.font='600 12px "IBM Plex Mono",monospace';
      ctx.globalAlpha=entry?0:1;
      ctx.fillText('[ PORTAL ]',cx,cy-r*1.48-12);
      // Let the visor and head read against the opening on the last step.
      ctx.globalAlpha*=clamp((Math.hypot(px-cx,py-gate.y)/radius-.45)/.8,0,1);
      ctx.font='600 '+step*2.5+'px monospace';
      ctx.fillText('↑',cx,cy+step*pulse);
      ctx.shadowBlur=0;
      if(entry) shatter=glyphShatter(ctx,w,h,px,py,characterHeightAt(py));
    }
    shatter?.(entry);
    if(!t && animated) drawTraveller=traveller(gate,radius,h,guideTop);
    animated=!!t;
    drawTraveller(ctx,t,px,py,characterHeightAt(py),pace,facing,entry);
  }};
}


// PW-009. All rig coordinates and velocities use standing height H as the unit.
export const WALK_SPEED_H=1.25;
export const groundDistance=(x:number,y:number)=>Math.hypot(x,1.25*y);
const D=PI/180, thigh=.225, shin=.233;
const hipKeys=[21,19,14,8,1,-6,-17,-16,-4,12,22,24];
const kneeKeys=[3,14,17,12,6,5,18,40,60,58,32,8];
const footKeys=[18,2,0,0,0,-4,-16,-45,-30,-8,6,16];
const smooth=(v:number)=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const cubic=(v:number)=>v<.5?4*v*v*v:1-4*(1-v)**3;
function hash(c:number,r:number) {
  const v=sin(c*127.1+r*311.7)*43758.5453;
  return v-floor(v);
}
function gait(keys:number[],phase:number) {
  const i=floor(phase*12), u=phase*12-i;
  const a=keys[(i+11)%12], b=keys[i%12], c=keys[(i+1)%12], d=keys[(i+2)%12];
  return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
}
const spring=(x:number)=>({x,v:0});
function integrate(s:ReturnType<typeof spring>,goal:number,w:number,z:number) {
  s.v+=(w*w*(goal-s.x)-2*z*w*s.v)/240;
  s.x+=s.v/240;
}
const panels=[
  {l:.030,seg:.066,splay:.006,rest:[-5,-3,-3,-3],phase:0,r:[.072,.080,.090,.100,.106]},
  {l:-.030,seg:.060,splay:-.006,rest:[-4,-3,-3,-2],phase:.8,r:[.064,.070,.078,.086,.090]},
  {l:.052,seg:.066,splay:.004,rest:[3,2,2,1],phase:2.1,r:[.050,.055,.060,.064,.066]},
  {l:-.052,seg:.066,splay:-.004,rest:[3,2,2,1],phase:2.9,r:[.050,.055,.060,.064,.066]}
];
const drag=[.30,.25,.25,.20], kick=[0,.40,.35,.25], wind=[.6,.9,1.2,1.5];
const lag=[.15,.40,.70,1], omega=[16,12,9,7], frontOmega=[18,14,10.5,8], damping=[.62,.50,.40,.33];
const enum Part { Head, Neck, Collar, Torso, ArmR, ArmL, BackR, BackL, FrontR, FrontL, LegR, BootR, LegL, BootL }
const enum Ink { Back, Seam, Dim, Fuzz, Deep, Mid, Lit, Rim, Visor, Flash }
const colors=['#127552','#0B4A34','#0F6446','#9FF5CC','#1FA86E','#45E3A0','#8CFFD0','#D9FFF1','#F4FFFF','#FFFFFF'];
const opacity=[.58,.70,.26,.34,.76,.84,.92,.96,1,1];
const materials=[['o:c','0Oo9','@0O8'],[':|','[]|','#H'],['1:+=','0x*+1','#%&@$'],[':|','|1!','#H1'],['=:', '=#','#@']];
const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const tangent=(x:number,y:number)=>'─/|\\'[(Math.round(Math.atan2(y,x)*4/PI)+2)&3];
const mono=(size:number)=>'600 '+size+'px "IBM Plex Mono",monospace';
type Joint={f:number;l:number;u:number;x:number;y:number;z:number};
const joint=():Joint=>({f:0,l:0,u:0,x:0,y:0,z:0});

function traveller(gate:{x:number;y:number},radius:number,h:number,guideTop:number) {
  const yaw=spring(118*D), coatYaw=spring(yaw.x), lean=spring(1);
  const cloth=panels.map(panel=>{
    let angle=0;
    return panel.rest.map(delta=>spring(angle+=delta));
  });
  const legs=[1,-1].map(side=>({side,angle:0,kf:0,ku:0,af:0,au:0,hf:0,hu:0,tf:0,tu:0,
    pitch:0,need:0,roll:0,heel:joint()}));
  const drops=Array.from({length:5},()=>({x:0,y:0,H:0,start:-5,idle:false}));
  const scatter=Array.from({length:6},(_,i)=>({x:0,y:0,vx:0,vy:0,start:-5,life:1,seed:hash(i,5)}));
  let last=-1, prevX=0,prevY=0,velocity=0,acc=0,prevSpeed=0,depth=1,side=1,goalYaw=yaw.x;
  let phi=0,idle=0,turn=0,settle=-1,blend=0,brake=0,remainder=0,breathPhase=0;
  let scan=0,nextScan=5.5+3.5*hash(0,2),lastDrop=0,dropIndex=0;
  // Reuse projected joints, capsules and a row-major glyph buffer.
  const points=Array.from({length:112},joint);
  const caps=Array.from({length:46},()=>({part:Part.Head as Part,a:joint(),b:joint(),ra:0,rb:0,
    dx:0,dy:0,inv:0,x0:0,x1:0,y0:0,y1:0,z:0}));
  let np=0,nc=0;
  function point(f:number,l:number,u:number,psi=yaw.x) {
    const p=points[np++], s=sin(psi),c=cos(psi);
    p.f=f;p.l=l;p.u=u;
    p.x=f*s-l*c;p.z=f*c+l*s;p.y=u-.20*p.z;
    return p;
  }
  function offset(p:Joint,f:number,l:number,u:number,twist=0,pitch=0) {
    const forward=f*cos(pitch)+u*sin(pitch);
    return point(p.f+forward*cos(twist)+l*sin(twist),p.l+l*cos(twist)-forward*sin(twist),
      p.u+u*cos(pitch)-f*sin(pitch));
  }
  function capsule(part:Part,a:Joint,b:Joint,ra:number,rb=ra) {
    const q=caps[nc++];
    q.part=part;q.a=a;q.b=b;q.ra=ra;q.rb=rb;
    q.dx=b.x-a.x;q.dy=b.y-a.y;q.inv=1/(q.dx*q.dx+q.dy*q.dy||1e-9);
    q.z=(a.z+b.z)*.5+(part===Part.Head?.02:0);
    q.x0=Math.min(a.x-ra,b.x-rb);q.x1=Math.max(a.x+ra,b.x+rb);
    q.y0=Math.min(a.y-ra,b.y-rb);q.y1=Math.max(a.y+ra,b.y+rb);
  }
  // Project the backward/outward elbow pole onto the plane normal to shoulder → pocket.
  function elbow(a:Joint,b:Joint,sign:number) {
    const f=b.f-a.f,l=b.l-a.l,u=b.u-a.u,d=Math.hypot(f,l,u);
    const along=(.186**2-.152**2+d*d)/(2*d*d);
    const dot=(-f+.35*sign*l)/(d*d);
    const x=-1-dot*f,y=.35*sign-dot*l,z=-dot*u;
    const k=Math.sqrt(Math.max(0,.186**2-(along*d)**2))/Math.hypot(x,y,z);
    return offset(a,along*f+k*x,along*l+k*y,along*u+k*z);
  }
  function ripple(x:number,y:number,H:number,t:number,slow=false) {
    const d=drops[dropIndex++%drops.length];
    d.x=x;d.y=y;d.H=H;d.start=t;d.idle=slow;
  }
  function pose(t:number,px:number,py:number,H:number,pace:number,facing:number) {
    const dt=last<0?0:clamp(t-last,0,.05), dx=px-prevX,dy=py-prevY;
    prevX=px;prevY=py;last=t;
    const speed=pace*WALK_SPEED_H;
    if(dt) {
      velocity+=((groundDistance(dx,dy)/H/dt)-velocity)*(1-Math.exp(-dt/.05));
      acc=clamp(acc+((speed-prevSpeed)/dt-acc)*(1-Math.exp(-dt/.06)),-4,4);
      if(velocity>.05 && (dx||dy)) depth+=(-dy/Math.hypot(dx,dy)-depth)*(1-Math.exp(-dt/.15));
    }
    const slowing=speed<prevSpeed;
    prevSpeed=speed;
    idle=pace<.05?idle+dt:0;
    if(idle>1.4 && abs(gate.x-px)>.3*H) side=Math.sign(gate.x-px);
    else if(pace>.05 && abs(facing)>.15) side=Math.sign(facing);
    const back=depth>=-.3;
    const target=side*(back?112+8*depth:109.6-68*(-.3-depth))*D;
    // Unwrap around the front or back axis, then keep that branch during the turn.
    const axis=back?PI:0;
    goalYaw=target+(back && side<0?tau:0)+tau*Math.round((yaw.x-axis)/tau);
    if(abs(goalYaw-yaw.x)>35*D && pace<.2 && !turn) turn=.6;
    turn=pace>.2?0:Math.max(0,turn-dt);
    const previous=phi;
    const stride=clamp(.6+.4*velocity/WALK_SPEED_H,.6,1.2);
    let frequency=velocity/(.723*Math.max(blend*stride,.25));
    if(turn || pace>.05 && !slowing) {
      blend=turn?.32:smooth(pace);
      frequency=turn?1.7:velocity/(.723*Math.max(blend*stride,.25));
      settle=-1;
      phi+=frequency*dt;
    } else if(blend>0) {
      if(settle<0) {settle=phi<.30?.30:phi<.80?.80:1.30;brake=blend}
      phi=Math.min(settle,phi+dt*Math.max(.9,frequency));
      if(phi===settle) blend=Math.max(0,blend-dt*brake/.22);
      if(phi>=1) settle-=1;
    }
    const contact=floor(phi*2)!==floor(previous*2);
    phi%=1;
    const amp=blend*stride,cycle=phi*tau,weight=sin(t*tau/7.3)*(1-blend);
    const roll=(2.5*amp*sin(cycle)+1.8*weight)*D;
    // Forward kinematics, including both contact candidates in foot space.
    for(const leg of legs) {
      const near=leg.side===1,p=phi+(near?0:.5);
      const a=near?5:-3,b=near?4-3*weight:5+3*weight;
      leg.angle=a+amp*(gait(hipKeys,p)-a);
      const hip=leg.angle*D,knee=hip-(b+amp*(gait(kneeKeys,p)-b))*D;
      const pitch=leg.pitch=amp*gait(footKeys,p)*D;
      leg.kf=thigh*sin(hip);leg.ku=-thigh*cos(hip);
      leg.af=leg.kf+shin*sin(knee);leg.au=leg.ku-shin*cos(knee);
      leg.hf=-.022*cos(pitch)+.030*sin(pitch);leg.hu=-.022*sin(pitch)-.030*cos(pitch);
      leg.tf=.098*cos(pitch)+.032*sin(pitch);leg.tu=.098*sin(pitch)-.032*cos(pitch);
      leg.roll=leg.side*.052*sin(roll);
      leg.need=.022-leg.au-Math.min(leg.hu,leg.tu)-leg.roll;
    }
    const a=legs[0].need,b=legs[1].need;
    const lock=Math.max(a,b)-.003*Math.log1p(Math.exp(-abs(a-b)/.003));
    const pelvis=lock+.007-.014*blend*Math.exp(-(((2*phi%1-.20)/.11)**2));
    const leanGoal=clamp(1+6.5*blend+6*clamp(acc/3,-1,1),-2,11);
    remainder+=dt;
    while(remainder>=1/240) {
      remainder-=1/240;
      integrate(yaw,goalYaw,11,1);integrate(coatYaw,yaw.x,8,.42);integrate(lean,leanGoal,12,.70);
      coatYaw.x=yaw.x+clamp(coatYaw.x-yaw.x,-50*D,50*D);
      for(let j=0;j<4;j++) {
        const panel=panels[j],front=j>=2,chain=cloth[j];
        for(let k=0;k<4;k++) {
          const i=k+1,v=t-remainder,p=panel.phase;
          const wave=wind[k]*(sin(1.7*v-.9*i+p)+.5*sin(2.9*v-1.6*i+1.3+p)+.25*sin(5.3*v-2.1*i+p))/1.75;
          const push=front?(k===1?.9*Math.max(0,legs[j-2].angle):0):-3.5*amp*sin(cycle-.1*tau+j*PI)*kick[k];
          const goal=(k?chain[k-1].x:0)+panel.rest[k]+(-10*velocity-2.6*acc)*drag[k]*(front?.6:1)
            +wave-Math.sign(sin(yaw.x))+push;
          integrate(chain[k],goal,front?frontOmega[k]:omega[k]*(j===1?.88:1),damping[k]*(front?1.1:j===1?.9:1));
          chain[k].x=clamp(chain[k].x,-55,35);
        }
      }
    }

    breathPhase=(breathPhase+dt/(4.6-1.4*blend))%1;
    const br=(breathPhase<.42?smooth(breathPhase/.42):1-smooth((breathPhase-.42)/.58))*(1-.4*blend);
    const hold=.8+.5*hash(scan,7),age=t-nextScan;
    function glance(v:number) {
      return v<0?0:v<.42?cubic(v/.42):1-cubic(clamp((v-.42-hold)/.55,0,1));
    }
    const look=scan%4===0?-40:scan%4===1?35:0;
    const twist=7*amp*cos(cycle)*D;
    const shoulders=(-5*amp*cos(cycle)+.22*look*glance(age-.12))*D;
    const tilt=lean.x*D;
    const headTurn=clamp(-.7*shoulders+.30*(goalYaw-yaw.x)+D*(look*glance(age)
      +.6*sin(tau*.7*t)+.35*sin(tau*1.9*t+1)),-50*D,50*D);
    const pitch=clamp(-.6*tilt+(scan%4===2?8*D*glance(age):0),-12*D,12*D);
    if(age>.97+hold) nextScan=t+5.5+3.5*hash(++scan,2);
    np=nc=0;
    const P=point(0,.012*weight+.011*amp*sin(cycle),pelvis);
    const C=offset(P,0,0,.235+.0035*br,0,tilt);
    const N=offset(P,-.012,0,.325,0,tilt);
    const HC=offset(N,.018,0,.095+.0015*br,headTurn,tilt+pitch);
    const head=(f:number,u:number)=>offset(HC,f,0,u,headTurn,tilt+pitch);
    capsule(Part.Head,head(-.022,.020),head(.012,-.012),.049);
    capsule(Part.Head,head(.010,-.030),head(.034,-.044),.024);
    capsule(Part.Head,head(.048,.006),head(.058,-.012),.011);
    capsule(Part.Neck,N,head(0,-.05),.028);
    const collar=offset(N,-.046,0,.035,shoulders);
    capsule(Part.Collar,offset(N,-.040,0,-.030,shoulders),collar,.030);
    const shoulder=(s:number)=>offset(C,-.008,s*.105,.065-.0007*br-s*.105*sin(D*weight),shoulders,tilt);
    const right=shoulder(1),left=shoulder(-1),expand=1+.025*br;
    capsule(Part.Torso,left,right,.048*expand);
    capsule(Part.Torso,offset(C,.030,0,.020,shoulders,tilt),offset(C,.020,0,-.080,shoulders,tilt),.055*expand);
    capsule(Part.Torso,offset(C,-.035,0,.040,shoulders,tilt),offset(C,-.030,0,-.060,shoulders,tilt),.058*expand);
    for(const leg of legs) {
      const s=leg.side,sh=s>0?right:left;
      capsule(Part.Collar,offset(N,-.010,s*.050,-.035,shoulders),offset(N,-.022,s*.058,.045,shoulders),.022);
      capsule(Part.Torso,offset(C,0,s*.048,.030,shoulders,tilt),offset(P,.006,s*.045,.070,twist,tilt),.068*expand);
      capsule(Part.Torso,offset(P,0,s*.040,.080,twist,tilt),offset(P,0,s*.045,-.020,twist),.070*expand);
      const pocket=offset(P,.045+s*.008*amp*sin(cycle),s*.098,-.020,twist);
      const bend=elbow(sh,pocket,s),arm=s>0?Part.ArmR:Part.ArmL;
      capsule(arm,sh,bend,.036);capsule(arm,bend,pocket,.031);
      // Preserve horizontal ankle travel and pitch when the compression accent lowers the hip.
      const hip=offset(P,0,s*.052,-.007+leg.roll,twist);
      const lift=leg.need+.007-pelvis;
      if(lift>0) {
        leg.au+=lift;
        const d=clamp(Math.hypot(leg.af,leg.au),1e-4,thigh+shin-1e-4);
        const angle=Math.atan2(leg.af,-leg.au)+Math.acos(clamp((thigh**2+d*d-shin**2)/(2*thigh*d),-1,1));
        leg.kf=thigh*sin(angle);leg.ku=-thigh*cos(angle);
      }
      const part=s>0?Part.LegR:Part.LegL,boot=part+1;
      const knee=offset(hip,leg.kf,0,leg.ku,twist),ankle=offset(hip,leg.af,0,leg.au,twist);
      const calf=(k:number,d:number)=>offset(knee,(leg.af-leg.kf)*k-d,0,(leg.au-leg.ku)*k,twist);
      const heel=leg.heel=offset(ankle,leg.hf,0,leg.hu,twist);
      capsule(part,hip,knee,.052,.038);capsule(part,knee,ankle,.038,.027);
      capsule(part,calf(.18,.012),calf(.55,.010),.034);
      capsule(boot,ankle,calf(.65,0),.033);
      capsule(boot,heel,offset(ankle,leg.tf,0,leg.tu,twist),.022);
      capsule(boot,heel,offset(heel,.030*cos(leg.pitch),0,.030*sin(leg.pitch),twist),.026);
    }
    let tail=P;
    for(let j=0;j<4;j++) {
      const panel=panels[j];
      let f=j<2?-.05:.05,u=-.015,node=offset(P,f,panel.l,u,twist);
      for(let i=0;i<4;i++) {
        const angle=cloth[j][i].x*D;
        f+=panel.seg*sin(angle);u-=panel.seg*cos(angle);
        const l=panel.l+(i+1)*panel.splay;
        const end=point(f*cos(twist)+l*sin(twist),P.l+l*cos(twist)-f*sin(twist),pelvis+u,
          yaw.x+lag[i]*(coatYaw.x-yaw.x));
        capsule(Part.BackR+j,node,end,panel.r[i],panel.r[i+1]);
        node=end;
      }
      if(!j) tail=node;
    }
    if(contact) {
      const heel=legs[phi<.5?0:1].heel;
      ripple(px+H*heel.x,py-H*(heel.y-.022),H,t);
    } else if(!blend && t-lastDrop>2.2) {ripple(px,py,H,t,true);lastDrop=t}
    for(let i=0;i<scatter.length;i++) {
      const p=scatter[i];
      if(t-p.start<p.life) continue;
      const k=hash(i,t),source=k<.6?tail:k<.8?collar:left;
      p.life=1.1+.7*hash(i,t+1);
      p.start=p.start<0?t-p.seed*p.life:t;
      p.x=px+source.x*H;p.y=py-source.y*H;
      p.vx=H*(-sin(yaw.x)*(.25+.5*pace)-.15);p.vy=-.12*H;
    }
    return {C,HC,br,headYaw:yaw.x+headTurn,flash:age-.42};
  }

  // Cone SDF. Only visit the cells inside each projected capsule's padded bounds.
  // Per-group minima retain the local normal, independent of the silhouette minimum.
  const groups=Part.BootL+1;
  const cells=Array.from({length:1100},()=>({x:0,y:0,r:0,alpha:0,ch:'',seed:0}));
  const buckets=colors.map(()=>[] as number[]);
  let distances=new Float32Array(1100*groups), winners=new Uint8Array(distances.length);
  let hits=new Uint16Array(1100);
  function sample(H:number,F:number,t:number,px:number,py:number,body:ReturnType<typeof pose>) {
    const {C,HC,br,headYaw,flash}=body;
    const cw=.62*F/H,rh=.86*F/H,cu=Math.sqrt(cw*rh);
    let lo=0,hi=0,top=0;
    for(const q of caps) {
      lo=Math.min(lo,q.x0);hi=Math.max(hi,q.x1);top=Math.max(top,q.y1);
    }
    const start=floor(lo/cw)-1,cols=Math.ceil(hi/cw)+2-start,rows=Math.ceil(top/rh)+1,n=cols*rows;
    if(n>hits.length) {
      hits=new Uint16Array(n*2);distances=new Float32Array(hits.length*groups);
      winners=new Uint8Array(distances.length);
      while(cells.length<hits.length) cells.push({x:0,y:0,r:0,alpha:0,ch:'',seed:0});
    }
    hits.fill(0,0,n);
    for(const bucket of buckets) bucket.length=0;
    for(let i=0;i<nc;i++) {
      const q=caps[i],mask=1<<q.part;
      const x0=Math.ceil((q.x0-.55*cu)/cw),x1=floor((q.x1+.55*cu)/cw);
      const r0=Math.max(0,Math.ceil((q.y0-.55*cu)/rh-.5)),r1=floor((q.y1+.55*cu)/rh-.5);
      for(let r=r0;r<=r1;r++) {
        const y=(r+.5)*rh-q.a.y;
        for(let c=x0;c<=x1;c++) {
          const x=c*cw-q.a.x,u=clamp((x*q.dx+y*q.dy)*q.inv,0,1);
          const dx=x-u*q.dx,dy=y-u*q.dy;
          const d=Math.sqrt(dx*dx+dy*dy)-q.ra-u*(q.rb-q.ra);
          if(d>.55*cu) continue;
          const index=r*cols+c-start,k=index*groups+q.part;
          if(!(hits[index]&mask) || d<distances[k]) {
            hits[index]|=mask;distances[k]=d;winners[k]=i;
          }
        }
      }
    }
    const gx=gate.x-px-H*C.x,gy=py-H*C.y-gate.y+1.17*radius;
    const lz=-.49*clamp((py-gate.y)/(.12*h),0,1);
    const length=Math.sqrt(1-lz*lz)/(Math.hypot(gx,gy)||1);
    const lx=gx*length,ly=gy*length,dist=Math.hypot(px-gate.x,py-gate.y);
    const intensity=1+.35*(1-clamp(dist/(5*radius),0,1));
    const scanRow=(rows-1)*(1-t%(dist<3*radius?1.3:2.6)/.9);
    const eye=floor(HC.y/rh),dir=sin(headYaw)<0?-1:1;
    let edge=-Infinity;
    for(let c=start;c<cols+start;c++) {
      const i=eye*cols+c-start;
      if((hits[i]&1) && distances[i*groups]<0) edge=Math.max(edge,c*dir);
    }
    const front=cos(headYaw)>cos(70*D),rear=cos(headYaw)<cos(140*D);
    const visor=front?3:rear?1:clamp(Math.round(.058*abs(sin(headYaw))/cw),1,3);
    if(front || !Number.isFinite(edge)) edge=Math.round((HC.x+.03*sin(headYaw))/cw)*dir+1;
    let count=0;
    function add(c:number,r:number,ink:Ink,ch:string,alpha:number,seed:number) {
      const cell=cells[count];
      cell.x=px+c*cw*H;cell.y=py-(r+.5)*rh*H;cell.r=r;
      cell.ch=ch;cell.alpha=Math.min(1,alpha);cell.seed=seed;
      buckets[ink].push(count++);
    }
    for(let i=0;i<n;i++) {
      const c=i%cols+start,r=floor(i/cols),x=c*cw,y=(r+.5)*rh;
      const j=edge-dir*c;
      if(r===eye && j>=0 && j<visor) {
        const sweep=floor((t%3.8)/.25*visor)===j;
        add(c,r,sweep?Ink.Flash:Ink.Visor,j===visor-1?'─':'━',rear?.85:1,hash(c,r));
        continue;
      }
      if(!hits[i]) continue;
      let union=Infinity,visible=-Infinity,win=0;
      for(let bits=hits[i];bits;bits&=bits-1) {
        const k=i*groups+31-Math.clz32(bits&-bits),d=distances[k],id=winners[k];
        if(d<union) {union=d;if(visible===-Infinity) win=k}
        if(d<=0 && caps[id].z>visible) {visible=caps[id].z;win=k}
      }
      const seed=hash(c,r);
      if(union>0 && seed>=.5) continue;
      const q=caps[winners[win]],part=q.part,dx=x-q.a.x,dy=y-q.a.y;
      const u=clamp((dx*q.dx+dy*q.dy)*q.inv,0,1),radiusAt=q.ra+u*(q.rb-q.ra);
      const nx=(dx-u*q.dx)/radiusAt,ny=(dy-u*q.dy)/radiusAt;
      const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
      const key=intensity*Math.max(0,nx*lx+ny*ly+nz*lz);
      const light=key+.32*Math.max(0,.857*ny+.514*nz)+.10;
      // With zero occlusion the street shines through. Preserve the dark edge but
      // let interior code emit light, especially when a limb is only one cell wide.
      const core=light+.33*clamp(-union/cu*1.9,0,1)+.14*clamp((90-H)/30,0,1);
      const idx=floor(seed*97+t*(.6+2.8*hash(c+17,r-9)**3));
      let ink:Ink,ch:string;
      if(union>0) {
        ink=key>.42?Ink.Fuzz:Ink.Dim;
        ch=ny>.5?"'":ny<-.5?',':'.';
      } else if(union>=-1.15*cu && key>=.42) {
        ink=Ink.Rim;ch=idx%10?tangent(nx,ny):'1l!]|'[idx/10%5];
      } else if(distances[win]>=-.7*cu && union<-.7*cu && seed<.32) {
        ink=Ink.Seam;ch=tangent(nx,ny);
      } else if(core<.27 || part===Part.FrontL) {
        if(bayer[(r&3)*4+(c&3)]/16>.30+.45*Math.min(1,core/.27)) continue;
        ink=Ink.Back;ch=".:·;'"[idx%5];
      } else {
        ink=core>=.58?Ink.Lit:core>=.40?Ink.Mid:Ink.Deep;
        const mat=part===Part.Head?0:part<=Part.Collar?1:part<Part.LegR?2:
          part===Part.LegR || part===Part.LegL?3:4;
        const set=materials[mat][ink-Ink.Deep];
        ch=set[idx%set.length];
        if(mat===4 && !r) ch='=';
        if(mat===2 && abs(y-.60)<rh*.5) {ink=Ink.Lit;ch='='}
        if(part>=Part.BackR && part<=Part.FrontL && Math.min(abs(nx+.5),abs(nx),abs(nx-.45))<.12) {
          ink=Ink.Mid;ch=tangent(-q.dy,q.dx);
        }
      }
      const pulse=abs(r-scanRow)<.8;
      if(pulse) ch=idx%2?'1':'0';
      const flow=.93+.07*cos(r*.64-t*3+c*1.7);
      add(c,r,ink,ch,opacity[ink]*flow*(pulse?1.22:1)*(part===Part.Torso?1+.06*br:1),seed);
    }
    if(flash>=0 && flash<.14) add((edge+.6)*dir,eye,Ink.Flash,'*',1-flash/.14,.5);
  }

  return (ctx:CanvasRenderingContext2D,t:number,px:number,py:number,H:number,pace:number,facing:number,entry:number)=>{
    if(entry>=.24) return;
    const F=Math.round(4*clamp(H/21.5,5,9))/4;
    sample(H,F,t,px,py,pose(t,px,py,H,pace,facing));
    ctx.save();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=mono(F);
    if(entry<.14) {
      ctx.save();
      ctx.translate(0,py);ctx.scale(1,-.72);ctx.translate(0,-py);
      for(let layer=Ink.Deep;layer<=Ink.Flash;layer++) {
        ctx.fillStyle=layer<Ink.Rim?'#3BAA7E':layer===Ink.Rim?'#7FE9BE':'#CFFFF5';
        for(const i of buckets[layer]) {
          const p=cells[i],dn=(py-p.y)/H;
          if(p.r%3===2 || dn>=1) continue;
          const fade=clamp((guideTop-py-.72*dn*H)/(.12*H),0,1);
          ctx.globalAlpha=p.alpha*.34*(1-dn)**1.5*fade*(layer>=Ink.Visor?1.3:1)*(1-entry/.14);
          ctx.fillText(p.ch,p.x+H*.012*(1+2*dn)*sin(p.r*1.7+t*4.2),p.y);
        }
      }
      ctx.restore();
      ctx.fillStyle='#64EFA8';
      for(const d of drops) {
        const u=(t-d.start)/(d.idle?2.2:.7);
        if(u>=1) continue;
        const rx=d.H*(d.idle?.10+.20*u:.04+.18*u);
        ctx.globalAlpha=(d.idle?.30:.5)*(1-u)*(1-entry/.14);
        for(let i=0;i<14;i++) ctx.fillText('·',d.x+rx*cos(tau*i/14),d.y+.22*rx*sin(tau*i/14));
      }
    }
    // Zero occlusion. Every visible sample, including the additive halo, is a glyph.
    for(let layer=Ink.Back;layer<=Ink.Flash;layer++) {
      if(layer===Ink.Rim) ctx.globalCompositeOperation='lighter';
      if(layer>=Ink.Rim && !entry) {
        ctx.fillStyle=layer===Ink.Rim?'#30FA88':'#7DFFE9';
        ctx.font=mono(F*(layer===Ink.Rim?1.5:1.45));
        ctx.globalAlpha=layer===Ink.Rim?.18:.40;
        for(const i of buckets[layer]) {
          const p=cells[i];ctx.fillText(p.ch,p.x,p.y);
        }
        ctx.font=mono(F);
      }
      ctx.fillStyle=colors[layer];
      for(const i of buckets[layer]) {
        const p=cells[i];
        ctx.globalAlpha=p.alpha;
        if(!entry) {ctx.fillText(p.ch,p.x,p.y);continue}
        const drift=clamp((entry-.02-.065*p.seed)/.155,0,1),s=drift*H/24.55;
        ctx.globalAlpha*=1-drift;
        ctx.fillStyle=drift?'#46D692':colors[layer];
        ctx.fillText(p.ch,p.x+s*(p.seed*9-2),p.y-s*(4+p.seed*10));
      }
    }
    if(!entry) for(let i=0;i<Math.round(3+pace*3);i++) {
      const p=scatter[i],age=t-p.start,u=age/p.life;
      ctx.font=mono(F*(1-.45*u));
      ctx.globalAlpha=.78*(1-u)**2;ctx.fillStyle=u<.6?'#A8FFD6':'#2FBF7F';
      ctx.fillText(u<.6?(p.seed>.5?'0':'1'):'·',p.x+p.vx*age+.02*H*sin(5*t+p.seed),p.y+p.vy*age);
    }
    ctx.restore();
  };
}

// An 18px arrival field with independent 8px offsets and 3px edge teeth.
// The same clock drives both removal and emission, including on dropped frames.
function glyphShatter(ctx:CanvasRenderingContext2D,w:number,h:number,px:number,py:number,H:number) {
  const rand=Math.random;
  const frame=document.createElement('canvas');
  frame.width=ctx.canvas.width;frame.height=ctx.canvas.height;
  frame.getContext('2d')!.drawImage(ctx.canvas,0,0);
  const mask=document.createElement('canvas');
  const cols=mask.width=Math.ceil(w/3),rows=mask.height=Math.ceil(h/3);
  const ink=mask.getContext('2d')!,pixels=ink.createImageData(cols,rows);
  const rgba=new Uint32Array(pixels.data.buffer);
  const across=clamp(Math.round(Math.sqrt(34*w/h)),3,10),down=Math.round(34/across);
  const origins=Array.from({length:across*down},(_,i)=>({
    x:i%across+.2+.6*rand(),y:floor(i/across)+.2+.6*rand(),
    delay:rand()*.22,stretch:.72+.56*rand()
  }));
  const bigCols=Math.ceil(w/18),midCols=Math.ceil(w/8);
  const big=new Float32Array(bigCols*Math.ceil(h/18));
  const mid=Float32Array.from({length:midCols*Math.ceil(h/8)},()=>.22*(rand()-.5));
  for(let i=0;i<big.length;i++) {
    const x=(i%bigCols+.5)*18*across/w,y=(floor(i/bigCols)+.5)*18*down/h;
    let arrival=Infinity;
    for(const o of origins) {
      const dx=abs(x-o.x)*o.stretch,dy=abs(y-o.y)/o.stretch;
      arrival=Math.min(arrival,o.delay+1.32*Math.max(dx,dy)+.16*Math.min(dx,dy));
    }
    big[i]=.10+arrival+.26*(rand()-.5);
  }
  const times=new Float32Array(cols*rows);
  for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) {
    const base=big[floor(y/6)*bigCols+floor(x/6)];
    times[y*cols+x]=clamp(base+mid[floor(y*3/8)*midCols+floor(x*3/8)]+.085*(rand()-.5),.10,1.21+.08*rand());
  }
  const chars='01ACDEFGHXYZ2345789/{}<>+*@#アイウエカキリムサノ하늘빛흐름공간구조構影光流界轉虛築空時陣機';
  const fonts=[9,12,16].map(mono);
  const palette=['#39ed91','#88f9db','#edfffa'];
  // Dust, code, chips and a short character-first burst. Sort once for batched rendering.
  const pool=Array.from({length:1714},(_,n)=>{
    const kind=n<900?0:n<1500?1:n<1650?2:3;
    const burst=kind===3,index=floor(rand()*times.length);
    const birth=burst?rand()*.085:times[index],phase=rand()*tau;
    const size=kind===1?floor(rand()**1.5*3):0;
    const color=burst?(n%3?0:2):rand()<.60?0:rand()<.72?1:2;
    const life=burst?.28+.32*rand():kind===0?.70+.72*rand():kind===1?.50+rand()*.58:.4+rand()*.45;
    return {kind,size,color,batch:kind*9+size*3+color,birth,life:Math.min(life,1.75-birth),
      x:burst?px+H*(rand()-.5)*.26:(index%cols+.5)*3,
      y:burst?py-H*rand(): (floor(index/cols)+.5)*3,
      vx:burst?50+rand()*300:18+rand()*132,vy:burst?100+rand()*340:42+rand()*184,
      phase,seed:floor(rand()*997),span:1+1.5*rand(),curl:sin(phase),swirl:cos(phase)};
  }).sort((a,b)=>a.batch-b.batch);
  const dpr=frame.width/w;
  return (time:number)=>{
    ctx.save();
    ctx.globalAlpha=1;
    if(time<1.30) ctx.drawImage(frame,0,0,w,h);
    else {ctx.fillStyle='#000';ctx.fillRect(0,0,w,h)}
    if(time<.14) {
      const tick=floor(time*48);
      for(let i=0;i<4;i++) {
        const y=h*(.13+i*.23+.045*sin(i+tick)),height=3+i*2;
        const dx=(3+5*hash(i,tick))*(i%2?1:-1);
        ctx.drawImage(frame,0,y*dpr,frame.width,height*dpr,dx,y,w,height);
      }
      ctx.fillStyle='rgba(76,255,177,'+(.055*(1-time/.14))+')';
      ctx.fillRect(0,0,w,h);
    }
    if(time>=.1 && time<1.30) {
      // Opaque black and sparse ice/green edges, packed RGBA for a single nearest-neighbour blit.
      for(let i=0;i<times.length;i++) {
        const age=time-times[i];
        if(age>=0) rgba[i]=age<.036 && i*73%137<19?(i%5?0xff80da35:0xffeeffca):0xff000000;
      }
      ink.putImageData(pixels,0,0);
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(mask,0,0,cols*3,rows*3);
    }
    let batch=-1;
    for(const p of pool) {
      const age=time-p.birth;
      if(age<0 || age>=p.life) continue;
      if(batch!==p.batch) {
        batch=p.batch;ctx.fillStyle=palette[p.color];
        if(p.kind===1 || p.kind===3) ctx.font=fonts[p.size];
      }
      const u=age/p.life,wind=age*(1-.43*u);
      const gust=sin(7*wind+p.phase)-p.curl,eddy=cos(12*wind+p.phase)-p.swirl;
      const x=p.x+p.vx*wind+gust*17+eddy*7,y=p.y-p.vy*wind+gust*6-eddy*10;
      const alpha=(1-smooth((u-.36)/.64))*(.83+.17*cos(45*age+p.phase));
      ctx.globalAlpha=alpha;
      if(p.kind===0) {
        ctx.fillRect(x,y,p.span,p.span);
      } else if(p.kind===2) {
        const spin=p.phase+9*age,s=sin(spin)*(1-u),c=cos(spin)*(1-u);
        ctx.globalAlpha=alpha*.72;
        ctx.beginPath();
        const a=p.seed%2?1:2,b=p.seed%2?2.5:2;
        ctx.moveTo(x-c*a+s*b,y-s*a-c*b);ctx.lineTo(x+c*a+s*b,y+s*a-c*b);
        ctx.lineTo(x+c*a-s*b,y+s*a+c*b);ctx.lineTo(x-c*a-s*b,y-s*a+c*b);
        ctx.fill();
      } else {
        const ch=chars[(p.seed+floor(age*(p.kind===3?42:14))*17)%chars.length];
        if(p.size===2 && p.color===2) {
          ctx.globalAlpha=alpha*.18;ctx.fillText(ch,x-p.vx*.024,y+p.vy*.024);ctx.globalAlpha=alpha;
        }
        ctx.fillText(ch,x,y);
      }
    }
    ctx.restore();
  };
}
