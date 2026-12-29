import { reduceMotion, scene } from './motion';

// Locations in a 1024 × 724 projection of the original city.
// Emitter, aim point, half-width at the source, relative intensity.
const shafts = [
  // Wukong's two radial machines
  [28, 165, 28, 15, 13, .88], [780, 602, 781, 430, 14, 1],
  // Bajie's domes
  [227, 326, 226, 171, 7, .96], [687, 62, 687, -88, 7, .92],
  // The Tang Priest's lantern and horns
  [453, 235, 403, 118, 7, .62], [477, 126, 519, 76, 5, .76],
  [477, 189, 535, 131, 5, .79], [450, 249, 382, 189, 5, .6],
  // Wujing's polyhedron
  [69, 465, 62, 332, 5, .45],
  // The repeating carriages of the White Dragon Horse
  [438, 550, 457, 450, 4, .85], [380, 582, 314, 540, 4, .65],
  [616, 447, 636, 349, 4, .9], [557, 480, 489, 435, 4, .7],
  [823, 331, 844, 232, 4, .82], [764, 365, 698, 321, 4, .72],
  [1002, 228, 1022, 128, 4, .88], [943, 261, 876, 218, 4, .73],
] as const;

// Isolated walkers with a margin of clear road around each silhouette.
const walkers = [
  [84, 35], [110, 28], [130, 74], [141, 88], [185, 99], [213, 140],
  [705, 258], [758, 216], [875, 107], [955, 35], [902, 386], [915, 384],
  [33, 633], [60, 597], [85, 565], [133, 527], [152, 562],
  [577, 576], [594, 535], [615, 551], [636, 522], [892, 497], [932, 538], [967, 574],
] as const;

function softLight() {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  const g = tile.getContext('2d')!;
  const falloff = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  falloff.addColorStop(0, '#fff');
  falloff.addColorStop(.32, '#ffffff82');
  falloff.addColorStop(.7, '#ffffff1c');
  falloff.addColorStop(1, '#ffffff00');
  g.fillStyle = falloff;
  g.fillRect(0, 0, 128, 128);
  return tile;
}

export function animateCity(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas')!;
  const image = stage.querySelector('img')!;
  const button = stage.querySelector('button')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const light = softLight();
  const pause = button.textContent;
  let paused = false;
  let t = 0;

  const glow = (x: number, y: number, rx: number, ry: number, opacity: number) => {
    ctx.globalAlpha = opacity;
    ctx.drawImage(light, x-rx, y-ry, rx*2, ry*2);
  };

  const wake = scene(canvas, dt => {
    if (reduceMotion()) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return false;
    }
    if (!image.complete || !image.naturalWidth) return false;
    const width = Math.min(1536, Math.round(canvas.clientWidth * devicePixelRatio));
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(width * 724/1024);
    }
    ctx.setTransform(canvas.width/1024, 0, 0, canvas.height/724, 0, 0);
    ctx.clearRect(0, 0, 1024, 724);
    if (!paused) t += dt;
    const sx = image.naturalWidth/1024, sy = image.naturalHeight/724;
    ctx.globalAlpha = 1;
    walkers.forEach(([x,y], i) => {
      const step = Math.sin(t * (1.1 + i%3 * .14) + i*2);
      ctx.drawImage(image, (x-3)*sx, (y-3)*sy, 11*sx, 20*sy,
        x-3 + step*1.35, y-3 - step*.76 - .32*Math.sin(6*t+i), 11, 20);
    });

    // Broad moving washes stay behind the much narrower shafts of light.
    glow(340 + 220*Math.sin(t*.23), 150, 390, 148, .085);
    glow(670 + 245*Math.cos(t*.19), 562, 370, 172, .08);

    shafts.forEach(([x,y,tx,ty,r,k], i) => {
      const phase = t * (1.1 + i%4 * .17) + i*2.4;
      const power = k * (.68 + .29*Math.sin(phase));
      const length = Math.hypot(tx-x,ty-y);
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(Math.atan2(tx-x,y-ty) + .012*Math.sin(phase*.58));
      glow(0, -5, r*4.8, r*2.5, power*.84);
      glow(0, -length*.43, r*3.5, length*.8, power*.28);

      // The centre travels up the beam while the emitter stays fixed.
      const gradient = ctx.createLinearGradient(0,0,0,-length);
      gradient.addColorStop(0, '#ffffff55');
      gradient.addColorStop(.48 + .28*Math.sin(phase), '#ffffffbe');
      gradient.addColorStop(1, '#ffffff00');
      ctx.fillStyle = gradient;
      ctx.globalAlpha = power*.81;
      ctx.beginPath();
      ctx.moveTo(-r,0);
      ctx.lineTo(-r*2.9,-length);
      ctx.lineTo(r*2.9,-length);
      ctx.lineTo(r,0);
      ctx.fill();
      const rise = (t*.3+i*.39)%1;
      glow(0, -rise*length, r*1.7, length*.3, power*Math.sin(rise*Math.PI)*.65);
      ctx.restore();
    });

    // Overhead aperture, moving downlight and scattered dust above the monk.
    const breath = .5 + .5*Math.sin(t*1.52);
    glow(453, 95, 107, 53, .14 + breath*.29);
    glow(450 + 9*Math.sin(.9*t), 171, 59, 146, .21 + breath*.32);
    const fall = (t*.24)%1;
    glow(448, 98 + 162*fall, 38, 67, .3 * Math.sin(Math.PI*fall));
    ctx.fillStyle = '#fff';
    for (let i=0; i<52; i++) {
      const age = (i*.618 + t*(.11 + i%5*.017))%1;
      ctx.globalAlpha = Math.sin(age*Math.PI) * .72;
      ctx.fillRect(410 + (i*37)%84 + Math.sin(i+t)*2, 92+age*196, 1.15, 1.15);
    }
    return !paused;
  });
  image.addEventListener('load', wake);
  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    button.textContent = paused ? button.dataset.play! : pause;
    wake();
  });
}
