import { onModalChange, reduceMotion, scene } from './motion';
import { prepareCrowd } from './cityCrowd';

// All emitters and moving highlights follow the same 1024 × 724 projection.
const rotors = [[28,165], [780,602]] as const;
const domes = [[227,326], [687,62]] as const;
const towers = [[29,458], [902,40]] as const;
const carriages = [[438,550], [616,447], [823,331], [1002,228]] as const;
const tau = Math.PI * 2;

function beam(x: number, y: number, dx: number, dy: number, r: number, gain = 1) {
  return { x, y, r, gain, angle:Math.atan2(dx,-dy), length:Math.hypot(dx,dy) };
}
const beams = [
  ...rotors.map(([x,y]) => beam(x,y,0,-178,14)),
  ...domes.map(([x,y]) => beam(x,y,0,-164,8)),
  beam(453,235,-50,-117,7,.8), beam(477,126,42,-50,5,.9),
  beam(477,189,58,-58,5,.9), beam(450,249,-68,-60,5,.8),
  beam(69,465,-7,-133,5,.7),
  ...carriages.flatMap(([x,y]) => [beam(x,y,20,-100,5), beam(x-58,y+32,-66,-43,5,.85)]),
];

// Bake the optical falloff and the fine streaks once. The frame loop can
// move a pulse through the volume without creating a gradient per light.
function lightTextures() {
  const halo = document.createElement('canvas');
  halo.width = halo.height = 96;
  const ctx = halo.getContext('2d')!;
  const falloff = ctx.createRadialGradient(48,48,0,48,48,48);
  falloff.addColorStop(0,'#fff');
  falloff.addColorStop(.28,'#ffffff91');
  falloff.addColorStop(.7,'#ffffff1c');
  falloff.addColorStop(1,'#ffffff00');
  ctx.fillStyle = falloff;
  ctx.fillRect(0,0,96,96);

  const cone = document.createElement('canvas');
  cone.width = 144;
  cone.height = 256;
  const g = cone.getContext('2d')!;
  const light = g.createImageData(cone.width,cone.height);
  const shade = g.createImageData(cone.width,cone.height);
  for (let y = 0; y < cone.height; y++) {
    const v = y / cone.height;
    for (let x = 0; x < cone.width; x++) {
      const u = (x-72) / (52-36*v);
      const i = (y*cone.width+x)*4;
      const streaks = .86 + .09*Math.cos(29*u) + .05*Math.cos(67*u);
      light.data[i] = light.data[i+1] = light.data[i+2] = 255;
      light.data[i+3] = 255 * Math.sqrt(v) * Math.exp(-1.8*u*u) * streaks;
      shade.data[i+3] = 255 * Math.min(1,v*1.55) * Math.exp(-1.15*u*u);
    }
  }
  g.putImageData(light,0,0);
  const shadow = cone.cloneNode() as HTMLCanvasElement;
  shadow.getContext('2d')!.putImageData(shade,0,0);
  return { halo, cone, shadow };
}

export function animateCity(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas')!;
  const image = stage.querySelector('img')!;
  const button = stage.querySelector<HTMLButtonElement>('[data-play]')!;
  const transport = stage.querySelector<HTMLElement>('.transport')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const pause = button.textContent;
  let paused = false;
  let t = 0;
  let source = '';
  let crowd: ReturnType<typeof prepareCrowd>;
  let textures: ReturnType<typeof lightTextures>;

  const glow = (x: number, y: number, rx: number, ry: number, opacity: number) => {
    ctx.globalAlpha = opacity;
    ctx.drawImage(textures.halo,x-rx,y-ry,rx*2,ry*2);
  };

  // Specular arcs run on the projected rims instead of rotating the drawing.
  const sweep = (x: number, y: number, rx: number, ry: number, a: number, span: number) => {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(x,y,rx,ry,0,a-span*(i+1)/4,a-span*i/4);
      ctx.globalAlpha = .91 - .21*i;
      ctx.stroke();
    }
    glow(x+rx*Math.cos(a),y+ry*Math.sin(a),8,5,.94);
  };

  const project = () => {
    beams.forEach(({x,y,r,gain,angle,length}, i) => {
      const phase = t * (1.52 + i%4*.16) + i*2.4;
      const power = gain * (.6 + .39*Math.sin(phase));
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      // Shade the baked white shaft between surges, even over bright paper.
      ctx.globalAlpha = .69*(1-power);
      ctx.drawImage(textures.shadow,-r*4,-length,r*8,length);
      ctx.rotate(.042*Math.sin(phase*.57));
      ctx.globalAlpha = power;
      ctx.drawImage(textures.cone,-r*4,-length,r*8,length);
      glow(0,-length*.36,r*4.6,length*.79,power*.43);
      glow(0,0,r*4.8,r*2.2,power);
      const rise = (t*(.39+i%3*.047) + i*.39)%1;
      const flash = Math.sin(rise*Math.PI)*gain;
      glow(0,-rise*length,r*(1.6+rise),length*.22,flash*.93);
      glow(0,-rise*length,r*(1.2+rise),2.3,flash*.81);
      ctx.restore();
    });
  };

  const machinery = () => {
    rotors.forEach(([x,y], i) => {
      const spin = t*1.26 + i*2;
      sweep(x,y,48,28,spin,1.38);
      sweep(x,y,72,42,-spin*.73,1.02);
      // Light walks out along the radial fan blades in three ranks.
      for (let j = 0; j < 12; j++) {
        const a = j*tau/12;
        const pulse = Math.max(0,Math.cos(3*a - spin*2));
        if (pulse <= 0) continue;
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(1,.58);
        ctx.rotate(a);
        ctx.translate(103,0);
        ctx.rotate(.46);
        glow(0,0,62,5,pulse*.79);
        glow(-16,0,26,1.5,pulse);
        ctx.restore();
      }
    });
    domes.forEach(([x,y], i) => {
      const spin = t*.87 + i*Math.PI;
      sweep(x,y,37,21,spin*1.8,1.58);
      sweep(x,y+59,80,45,spin,2.3);
      sweep(x,y+64,79,45,spin+.34,1.32);
      const high = .5 + .5*Math.sin(spin*2);
      glow(x,y+28,48,67,.36*high);
      glow(x,y,31,7,.96*high);
    });
    towers.forEach(([x,y], i) => {
      const a = t*1.08 + i*Math.PI;
      sweep(x,y,49,28,a,.88);
      for (let j = 0; j < 6; j++) {
        const theta = j*tau/6;
        const charge = .5+.5*Math.sin(a*3 + theta);
        const f = 1 - Math.abs((t*.75+j*.28)%2 - 1);
        glow(x+46*Math.cos(theta)*f,y+45*Math.sin(theta)*f,7,7,charge*.87);
      }
    });
    carriages.forEach(([x,y], i) => {
      const run = (t*.53 + i*.21)%1;
      glow(x-58+58*run,y+32-32*run,16,9,Math.sin(run*Math.PI)*.87);
      ctx.save();
      ctx.translate(x-29,y+16);
      ctx.rotate(-.51);
      for (let j = -4; j <= 4; j++) {
        const charge = Math.max(0,Math.cos(t*4.2-j*.66+i*1.34));
        glow(j*5,0,1.5,13,.77*charge);
      }
      ctx.restore();
    });
  };

  const sanctuary = () => {
    const breath = .5 + .5*Math.sin(t*1.4);
    const drift = Math.sin(t*.64);
    // The pagoda's high elliptical opening casts a moving column downwards.
    ctx.save();
    ctx.translate(442,74);
    ctx.rotate(Math.PI + .055*drift);
    ctx.globalAlpha = .37 + .46*breath;
    ctx.drawImage(textures.cone,-157,-241,314,241);
    ctx.rotate(.12*Math.sin(t*.83));
    ctx.globalAlpha = .58;
    ctx.drawImage(textures.cone,-36,-213,72,213);
    ctx.restore();
    glow(442,79,102,36,.32+breath*.47);
    glow(445+drift*8,194,42,110,.22 + .32*breath);
    glow(445,284,68,20,.25+.44*breath);
    sweep(445,84,83,48,t*.84,2.2);
    sweep(445,84,77,44,t*.84+Math.PI,1.36);
    sweep(449,347,41,23,-t*1.35,2);

    // Three depths of snow, plus slower, rising motes at the altar.
    const count = canvas.width < 800 ? 156 : 246;
    ctx.fillStyle = '#fff';
    for (let i = 0; i < count; i++) {
      const layer = i%3;
      const dust = i%7 === 0;
      const rate = dust ? .066 : .098 + layer*.06 + (i%13)*.004;
      const age = (i*.618034 + t*rate)%1;
      const y = dust ? 302-age*143 : 49+age*269;
      const x = 444 + ((i*79)%149 - 74)*(.62 + .43*age)
        + 8*Math.sin(i + t*.89 + age*5) + 5*drift;
      const alpha = Math.sin(age*Math.PI) * (.46 + layer*.25);
      const size = .74 + layer*.55;
      if (layer === 2 || dust) glow(x,y,size*2.4,size*2.4,alpha*.56);
      ctx.globalAlpha = alpha;
      ctx.fillRect(x-size/2,y-size/2,size,dust ? size : size*1.36);
    }
  };

  const wake = scene(canvas, dt => {
    if (!image.complete || !image.naturalWidth) return false;
    const width = Math.min(1536, Math.round(canvas.clientWidth * devicePixelRatio));
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(width * 724/1024);
    }
    if (source !== image.currentSrc) {
      textures ??= lightTextures();
      crowd = prepareCrowd(image);
      source = image.currentSrc;
    }
    ctx.setTransform(canvas.width/1024,0,0,canvas.height/724,0,0);
    ctx.clearRect(0,0,1024,724);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.15;
    if (!paused) t += dt;
    crowd(ctx,t);
    project();
    machinery();
    sanctuary();
    return !paused;
  });
  image.addEventListener('load', wake);
  function update(on: boolean) {
    paused = !on || reduceMotion();
    button.dataset.running = String(!paused);
    button.textContent = paused ? button.dataset.play! : pause;
    wake();
  }
  transport.hidden = false;
  button.addEventListener('click', () => update(paused));
  stage.querySelector('[data-step]')!.addEventListener('click', () => {
    t += 1/24;
    update(false);
  });
  update(true);
  let resume = false;
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    resume = false;
    update(false);
  });
  onModalChange(covered => {
    if (covered) {
      resume = !paused;
      update(false);
    } else if (resume) {
      resume = false;
      update(true);
    }
  });
}
