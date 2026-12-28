import { clamp, fit, reduceMotion, scene } from './motion';

const cells = 64;
const stride = cells + 1;
const span = 80;
const step = span / cells;
const limit = 80;
const cyan = '#4cc9f0';
const tau = Math.PI * 2;

function sample(index: number, count: number) {
  // A rotating, breathing ring for this reconstruction. Coordinates are model units.
  const radius = 15 + 5 * Math.sin(tau * index / 50);
  const centres = Array.from({ length: count }, (_, j) => {
    const a = tau * j / count;
    const r = radius + 4 * Math.cos(3 * a);
    return { x: r * Math.cos(a + index * .05), y: r * Math.sin(a + index * .05) };
  });
  const field = new Float32Array(stride * stride);
  for (let i = 0; i < field.length; ++i) {
    const x = (i % stride) * step - span / 2;
    const y = Math.floor(i / stride) * step - span / 2;
    let nearest = Infinity;
    for (const centre of centres) {
      nearest = Math.min(nearest, (x - centre.x) ** 2 + (y - centre.y) ** 2);
    }
    field[i] = Math.sqrt(nearest);
  }
  return { centres, field };
}

// Marching Triangles. Equality belongs to the outside on both sides of a shared edge.
function contour(field: Float32Array, threshold: number) {
  const path = new Path2D();
  function line(a: number, b: number, c: number) {
    const ax = a % stride, ay = Math.floor(a / stride);
    const t = (threshold - field[a]) / (field[b] - field[a]);
    const u = (threshold - field[a]) / (field[c] - field[a]);
    const x = ax * step - span / 2, y = ay * step - span / 2;
    path.moveTo(x + (b % stride - ax) * step * t, y + (Math.floor(b / stride) - ay) * step * t);
    path.lineTo(x + (c % stride - ax) * step * u, y + (Math.floor(c / stride) - ay) * step * u);
  }
  function triangle(a: number, b: number, c: number) {
    const ia = field[a] < threshold, ib = field[b] < threshold, ic = field[c] < threshold;
    if (ia === ib && ib === ic) return;
    // Start at the vertex on its own side of the contour, so both edges cross.
    if (ib === ic) line(a, b, c);
    else if (ia === ic) line(b, a, c);
    else line(c, a, b);
  }
  for (let y = 0; y < cells; ++y) {
    for (let x = 0; x < cells; ++x) {
      const i = x + y * stride;
      triangle(i, i + 1, i + stride);
      triangle(i + 1, i + stride + 1, i + stride);
    }
  }
  return path;
}

type Layer = ReturnType<typeof sample> & { path: Path2D };

function highlight(ctx: CanvasRenderingContext2D, path: Path2D) {
  ctx.save();
  ctx.strokeStyle = cyan;
  ctx.shadowColor = cyan;
  ctx.shadowBlur = 8;
  ctx.lineWidth = 2;
  ctx.stroke(path);
  ctx.restore();
}

function drawField(ctx: CanvasRenderingContext2D, layer: Layer, w: number, h: number) {
  const size = Math.min(w - 15, h - 78);
  const scale = size / span;
  const cx = w / 2, cy = h / 2 + 7;
  // Show the actual scalar samples behind the interpolated outline.
  const pitch = size / cells;
  layer.field.forEach((value, i) => {
    const t = Math.max(0, 1 - value / 24);
    ctx.fillStyle = `rgb(${6 + t * 12}, ${15 + t * 93}, ${22 + t * 121})`;
    ctx.fillRect(cx - size / 2 + (i % stride - .5) * pitch,
      cy - size / 2 + (Math.floor(i / stride) - .5) * pitch, pitch - .45, pitch - .45);
  });
  drawPlan(ctx, layer, cx, cy, scale);
}

function drawPlan(ctx: CanvasRenderingContext2D, layer: Layer, cx: number, cy: number, scale: number) {
  const plan = new Path2D();
  plan.addPath(layer.path, new DOMMatrix([scale, 0, 0, scale, cx, cy]));
  highlight(ctx, plan);
  ctx.fillStyle = '#fff6e7';
  for (const {x, y} of layer.centres) {
    ctx.beginPath();
    ctx.arc(cx + x * scale, cy + y * scale, Math.min(2.8, scale), 0, tau);
    ctx.fill();
  }
}

function drawStack(ctx: CanvasRenderingContext2D, layers: Layer[], w: number, h: number, yaw: number, pitch: number) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const tilt = Math.sin(pitch), rise = Math.cos(pitch);
  const height = (layers.length - 1) * 2.2;
  const scale = Math.min((w - 24) / 86, (h - 86) / Math.max(60, height * rise + 70 * tilt));
  const base = h / 2 + 7 + height * scale * rise / 2;
  // Orthographic camera. Project cached XY paths without distorting the stroke width.
  const matrix = new DOMMatrix([scale * cos, scale * sin * tilt, -scale * sin, scale * cos * tilt, w / 2, base]);
  ctx.save();
  ctx.transform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f);
  ctx.beginPath();
  for (let i = -30; i <= 30; i += 5) {
    ctx.moveTo(-30, i);
    ctx.lineTo(30, i);
    ctx.moveTo(i, -30);
    ctx.lineTo(i, 30);
  }
  ctx.strokeStyle = '#34505a';
  ctx.lineWidth = .65 / scale;
  ctx.stroke();
  ctx.restore();
  layers.forEach(({path}, i) => {
    matrix.f = base - i * 2.2 * rise * scale;
    const projected = new Path2D();
    projected.addPath(path, matrix);
    if (i === layers.length - 1) highlight(ctx, projected);
    else {
      ctx.strokeStyle = `rgba(249,235,210,${.37 + .48 * i / layers.length})`;
      ctx.lineWidth = 1;
      ctx.stroke(projected);
    }
  });

  // In a wide viewport, keep the active XY section visible beside its projection.
  const size = Math.min(w * .17, h * .41);
  if (w < 610 || size > (w - 86 * scale) / 2 - 30) return;
  const cx = w * .155, cy = h * .52, right = w * .825;
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#263b44';
  ctx.beginPath();
  ctx.moveTo(cx - size / 2, cy);
  ctx.lineTo(cx + size / 2, cy);
  ctx.moveTo(cx, cy - size / 2);
  ctx.lineTo(cx, cy + size / 2);
  ctx.stroke();
  ctx.fillStyle = '#92abb6';
  ctx.textAlign = 'center';
  ctx.font = '11px "IBM Plex Mono",monospace';
  ctx.fillText('XY', cx, cy + size / 2 + 17);
  drawPlan(ctx, layers[layers.length - 1], cx, cy, size / span);
  const delta = 2.2 * rise * scale;
  ctx.fillStyle = '#92abb6';
  ctx.fillText('Z', right, base + 18);
  for (let i = 0; i < layers.length; ++i) {
    const active = i === layers.length - 1;
    ctx.fillStyle = active ? cyan : '#4b626e';
    ctx.fillRect(right, base - i * delta, active ? 27 : i % 10 ? 5 : 15, active ? 2 : 1);
  }
  ctx.restore();
}

function mount(root: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const views = root.querySelectorAll<HTMLButtonElement>('button[data-view]');
  const counts = root.querySelectorAll<HTMLButtonElement>('[data-centres]');
  const slider = root.querySelector<HTMLInputElement>('input[type=range]')!;
  const value = root.querySelector<HTMLElement>('[data-threshold]')!;
  const readout = root.querySelector<HTMLElement>('[data-count]')!;
  const add = root.querySelector<HTMLButtonElement>('[data-add]')!;
  const grow = root.querySelector<HTMLButtonElement>('[data-grow]')!;
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]')!;
  const playLabel = grow.textContent!;
  const stackLabel = canvas.getAttribute('aria-label')!;
  let count = 10, depth = 50, threshold = slider.valueAsNumber;
  let yaw = -.5, pitch = .32;
  let growing = false, elapsed = 0;
  let drag: { id: number; x: number; y: number } | undefined;
  const layers: Layer[] = [];

  function play(on: boolean) {
    growing = on && !reduceMotion() && depth < limit;
    grow.textContent = growing ? grow.dataset.pause! : playLabel;
    elapsed = 0;
  }

  let dirty = true;
  const schedule = scene(canvas, dt => {
    if (reduceMotion() && growing) play(false);
    if (growing) {
      elapsed += dt;
      if (elapsed < .12 && !dirty && canvas.width && canvas.height) return true;
      if (elapsed >= .12) {
        depth++;
        elapsed -= .12;
        if (depth >= limit) play(false);
      }
    }
    dirty = false;
    if (threshold !== slider.valueAsNumber) {
      threshold = slider.valueAsNumber;
      for (const layer of layers) layer.path = contour(layer.field, threshold);
    }
    while (layers.length < depth) {
      const data = sample(layers.length, count);
      layers.push({ ...data, path: contour(data.field, threshold) });
    }

    const { w, h } = fit(canvas, ctx);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    if (root.dataset.view === '2d') drawField(ctx, layers[depth - 1], w, h);
    else drawStack(ctx, layers, w, h, yaw, pitch);
    readout.textContent = String(depth).padStart(2, '0');
    value.textContent = threshold.toFixed(1);
    grow.disabled = add.disabled = depth >= limit;
    return growing;
  });

  function wake() {
    dirty = true;
    schedule();
  }

  function advance() {
    play(false);
    depth = Math.min(limit, depth + 1);
    wake();
  }

  function show(view: string) {
    root.dataset.view = view;
    canvas.setAttribute('aria-label', view === '2d' ? canvas.dataset.planLabel! : stackLabel);
    views.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    wake();
  }
  views.forEach(b => b.addEventListener('click', () => show(b.dataset.view!)));
  counts.forEach(b => b.addEventListener('click', () => {
    play(false);
    count = Number(b.dataset.centres);
    counts.forEach(other => other.setAttribute('aria-pressed', String(other === b)));
    layers.length = 0;
    wake();
  }));
  slider.addEventListener('input', () => {
    play(false);
    wake();
  });
  add.addEventListener('click', advance);
  grow.addEventListener('click', () => {
    play(!growing);
    wake();
  });
  reset.addEventListener('click', () => {
    play(false);
    depth = 1;
    layers.length = 0;
    yaw = -.5;
    pitch = .32;
    wake();
  });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.key === '+' || event.code === 'NumpadAdd') {
      // Accept the first keypress when the lab is in view, never steal it from other controls.
      if (event.target !== document.body && !root.contains(event.target as Node)) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= innerHeight) return;
      event.preventDefault();
      if (!event.repeat) advance();
    } else if (event.target === canvas && root.dataset.view === '3d') {
      if (event.key === 'ArrowLeft') yaw -= .12;
      else if (event.key === 'ArrowRight') yaw += .12;
      else if (event.key === 'ArrowUp') pitch = clamp(pitch + .08, .1, 1.25);
      else if (event.key === 'ArrowDown') pitch = clamp(pitch - .08, .1, 1.25);
      else return;
      event.preventDefault();
      wake();
    }
  });

  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.focus({preventScroll:true});
    if (root.dataset.view !== '3d') return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id:e.pointerId, x:e.clientX, y:e.clientY };
  });
  canvas.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    yaw += (e.clientX - drag.x) * .012;
    pitch = clamp(pitch + (e.clientY - drag.y) * .008, .1, 1.25);
    drag.x = e.clientX;
    drag.y = e.clientY;
    wake();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = undefined; });

  function jumpToField() {
    if (location.hash === '#step-field') {
      play(false);
      show('2d');
      canvas.focus({preventScroll:true});
    }
  }
  window.addEventListener('hashchange', jumpToField);
  document.querySelectorAll('a[href="#step-field"]').forEach(link => link.addEventListener('click', jumpToField));
  document.addEventListener('visibilitychange', () => { if (document.hidden) play(false); });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => play(false));
  root.dataset.ready = '';
  jumpToField();
  wake();
}

const root = document.querySelector<HTMLElement>('[data-venus]');
const canvas = root?.querySelector('canvas');
const ctx = canvas?.getContext('2d');
if (root && canvas && ctx) mount(root, canvas, ctx);
