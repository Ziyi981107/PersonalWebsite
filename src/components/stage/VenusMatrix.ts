import { fit, onModalChange, reduceMotion, scene } from '../../scripts/motion';

const cells = 64;
const stride = cells + 1;
const tau = 2 * Math.PI;
const span = 50;

// Small, independent views of the same scalar samples, reconstructed from the five studies.
function sample(field: Float32Array, iteration: number, phase: number) {
  const count = iteration < 2 ? 3 : iteration === 4 ? 10 : 6;
  const radius = [0.8, 12 + 3 * Math.sin(phase), 14, 12, 9][iteration];
  const points = Array.from({length:count}, (_, i) => {
    const extra = i >= 6;
    const angle = extra ? (i - 6) * tau / 4 + phase * .18 + Math.PI / 4
      : i * tau / Math.min(count, 6) + phase * .35 + Math.PI / 2;
    const r = extra ? 16 + Math.cos(phase) : radius;
    return [r * Math.cos(angle), r * Math.sin(angle)];
  });
  for (let i = 0; i < field.length; ++i) {
    const x = (i % stride / cells - .5) * span;
    const y = (Math.floor(i / stride) / cells - .5) * span;
    let nearest = Infinity;
    for (let j = 0; j < count; ++j) {
      const p = points[j];
      nearest = Math.min(nearest, (x - p[0]) ** 2 + (y - p[1]) ** 2);
    }
    field[i] = Math.sqrt(nearest);
  }
  return iteration === 3 ? 8 + 4 * Math.sin(phase) : [8, 7, 5.5, 0, 5][iteration];
}

// Each intersected triangle contributes one segment. Retain the triangles for the middle row.
function march(field: Float32Array, level: number) {
  const line = new Path2D(), mesh = new Path2D();
  function triangle(a: number, b: number, c: number) {
    const ia = field[a] < level, ib = field[b] < level, ic = field[c] < level;
    if (ia === ib && ib === ic) return;
    if (ia === ic) [a, b] = [b, a];
    else if (ia === ib) [a, c] = [c, a];
    const x = a % stride, y = Math.floor(a / stride);
    const bx = b % stride, by = Math.floor(b / stride);
    const cx = c % stride, cy = Math.floor(c / stride);
    const u = (level - field[a]) / (field[b] - field[a]);
    const v = (level - field[a]) / (field[c] - field[a]);
    line.moveTo(x + (bx - x) * u, y + (by - y) * u);
    line.lineTo(x + (cx - x) * v, y + (cy - y) * v);
    mesh.moveTo(x, y);
    mesh.lineTo(bx, by);
    mesh.lineTo(cx, cy);
    mesh.closePath();
  }
  for (let y = 0; y < cells; ++y) {
    for (let x = 0; x < cells; ++x) {
      const a = y * stride + x;
      triangle(a, a + 1, a + stride);
      triangle(a + 1, a + stride, a + stride + 1);
    }
  }
  return {line, mesh};
}

function renderer(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, iteration: number) {
  const field = new Float32Array(stride * stride);
  const raster = document.createElement('canvas');
  raster.width = raster.height = stride;
  const buffer = raster.getContext('2d')!;
  const pixels = buffer.createImageData(stride, stride);
  return (phase: number) => {
    const {w, h} = fit(canvas, ctx);
    const size = Math.min(w, h) * .91;
    if (!size) return;
    const step = size / cells;
    const level = sample(field, iteration, phase);
    const {line, mesh} = march(field, level);
    for (let i = 0; i < field.length; i++) {
      const t = Math.max(0, 1 - field[i] / 16);
      pixels.data.fill(7 + 180 * t ** 1.6, i * 4, i * 4 + 3);
      pixels.data[i * 4 + 3] = 255;
    }
    buffer.putImageData(pixels, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (let row = 0; row < 3; ++row) {
      ctx.save();
      ctx.translate(w * (w > h ? (row + .5) / 3 : .5) - size / 2,
        h * (h > w ? (row + .5) / 3 : .5) - size / 2);
      ctx.globalAlpha = [1, .65, .18][row];
      ctx.drawImage(raster, .5, .5, cells, cells, 0, 0, size, size);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#99999974';
      ctx.lineWidth = .7;
      ctx.strokeRect(0, 0, size, size);
      ctx.beginPath();
      ctx.moveTo(0, size/2);
      ctx.lineTo(size, size/2);
      ctx.moveTo(size/2, 0);
      ctx.lineTo(size/2, size);
      ctx.stroke();
      ctx.scale(step, step);
      if (row === 1) {
        ctx.strokeStyle = '#ededed70';
        ctx.lineWidth = .55 / step;
        ctx.stroke(mesh);
      }
      if (row > 0) {
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = (row === 1 ? 1 : 1.55) / step;
        ctx.stroke(line);
      }
      ctx.restore();
    }
  };
}

export function mountMatrix(root: HTMLElement) {
  if (typeof Path2D === 'undefined' || !root.querySelector('canvas')?.getContext('2d')) return;
  const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const controls = root.querySelector<HTMLElement>('.transport')!;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let running = !reduceMotion();
  let offset = .34, start = performance.now();
  const phase = () => offset + (running ? (performance.now() - start) * .00085 : 0);

  const wakes = Array.from(root.querySelectorAll('canvas'), (canvas, i) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const draw = renderer(canvas, ctx, i);
    let last = 0;
    return scene(canvas, (_, time) => {
      if (!running || time - last >= 60) {
        draw(phase());
        last = time;
      }
      return running;
    });
  });

  function transport(on: boolean, advance = 0) {
    offset = phase() + advance;
    start = performance.now();
    running = on && !reduceMotion();
    play.dataset.running = String(running);
    play.textContent = running ? play.dataset.pause! : play.dataset.play!;
    wakes.forEach(wake => wake?.());
  }
  play.addEventListener('click', () => transport(!running));
  prev.addEventListener('click', () => transport(false, -.35));
  next.addEventListener('click', () => transport(false, .35));
  let resume = false;
  media.addEventListener('change', () => { resume = false; transport(false); });
  onModalChange(covered => {
    if (covered) {
      resume = running;
      transport(false);
    } else if (resume) {
      resume = false;
      transport(true);
    }
  });
  transport(running);
  controls.hidden = false;
  root.dataset.ready = '';
}
