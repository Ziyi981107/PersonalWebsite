import { size, type Layer, type Segment } from '../lib/venus';

type Context = CanvasRenderingContext2D;
const tau = Math.PI * 2;
const paths = new WeakMap<Layer, Path2D>();

function outline(layer: Layer) {
  let path = paths.get(layer);
  if (!path) {
    path = new Path2D();
    for (const s of layer.segments) {
      path.moveTo(s.x0, s.y0);
      path.lineTo(s.x1, s.y1);
    }
    paths.set(layer, path);
  }
  return path;
}

function stroke(ctx: Context, layer: Layer, matrix: DOMMatrix, active: boolean, alpha = 1) {
  const path = new Path2D();
  path.addPath(outline(layer), matrix);
  ctx.strokeStyle = active ? '#fff' : `rgba(230,230,230,${alpha})`;
  ctx.lineWidth = active ? 1.9 : .96;
  ctx.stroke(path);
}

function line(ctx: Context, x: number, y: number, ex: number, ey: number) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(ex, ey);
  ctx.stroke();
}

function circle(ctx: Context, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
}

function plan(ctx: Context, layer: Layer, cx: number, cy: number, scale: number, rings: boolean) {
  ctx.save();
  if (rings) {
    ctx.strokeStyle = '#bbb';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    for (const radius of [layer.radius, layer.second]) {
      if (radius === undefined) continue;
      circle(ctx, cx, cy, Math.abs(radius) * scale);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  stroke(ctx, layer, new DOMMatrix([scale, 0, 0, -scale, cx, cy]), true);
  const r = Math.min(3.5, Math.max(1.85, scale * .95));
  layer.centres.forEach((p, i) => {
    const x = cx + scale * p.x, y = cy - scale * p.y;
    circle(ctx, x, y, r);
    ctx.fillStyle = i < 8 ? '#fff' : '#0a0a0a';
    ctx.strokeStyle = i < 8 ? '#151515' : '#fff';
    ctx.lineWidth = i < 8 ? .9 : 1.5;
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();
}

function marker(ctx: Context, segment: Segment, cx: number, cy: number, scale: number) {
  const x = cx + (segment.x0 + segment.x1) * .5 * scale;
  const y = cy - (segment.y0 + segment.y1) * .5 * scale;
  circle(ctx, x, y, 10);
  ctx.strokeStyle = '#080808';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  circle(ctx, x, y, 4);
  ctx.fillStyle = '#080808';
  ctx.fill();
  ctx.lineWidth = 2;
  line(ctx, cx + segment.x0 * scale, cy - segment.y0 * scale, cx + segment.x1 * scale, cy - segment.y1 * scale);
}

export function fieldView(w: number, h: number, hero: boolean) {
  const compact = hero && w < h + 145;
  const side = Math.min(w - 20, h - (compact ? 100 : hero ? 55 : 24));
  return { cx: w / 2, cy: h / 2 + (compact ? 11 : hero ? -6 : 0), scale: side / size };
}

// Keep a single monochrome raster for the current layer. Picking a different
// segment or looking at the same layer in both views needs no resampling.
let raster: HTMLCanvasElement | undefined;
let rasterField: Float64Array | undefined;
function heatmap(layer: Layer) {
  if (raster && rasterField === layer.field) return raster;
  if (!raster) {
    raster = document.createElement('canvas');
    raster.width = raster.height = size;
  }
  const buffer = raster.getContext('2d')!;
  const pixels = buffer.createImageData(size, size);
  layer.field.forEach((distance, i) => {
    const light = 8 + 112 * Math.max(0, 1 - distance / 30) ** 2;
    pixels.data.fill(light, 4 * i, 4 * i + 3);
    pixels.data[4 * i + 3] = 255;
  });
  buffer.putImageData(pixels, 0, 0);
  rasterField = layer.field;
  return raster;
}

export function drawField(ctx: Context, w: number, h: number, layer: Layer, segment: Segment, hero: boolean, rings: boolean) {
  const { cx, cy, scale } = fieldView(w, h, hero);
  if (scale <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, -scale);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(heatmap(layer), -49.5, -50.5, size, size);
  ctx.lineWidth = .65 / scale;
  for (let i = -40; i <= 40; i += 10) {
    ctx.strokeStyle = i === 0 ? '#ffffff40' : '#ffffff15';
    line(ctx, i, -50, i, 49);
    line(ctx, -49, i, 50, i);
  }
  ctx.strokeStyle = '#ffffff40';
  ctx.strokeRect(-49.5, -50.5, size, size);
  ctx.restore();
  plan(ctx, layer, cx, cy, scale, rings);
  if (!rings) marker(ctx, segment, cx, cy, scale);
}

export function drawStack(ctx: Context, w: number, h: number, layers: Layer[], yaw: number, pitch: number, selected?: Segment) {
  const current = layers[layers.length - 1];
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const tilt = Math.sin(pitch), rise = Math.cos(pitch);
  const diameter = Math.max(86, ...layers.map(l => 2 * (Math.max(Math.abs(l.radius), l.second ?? 0) + l.level)));
  const margin = selected ? 36 : w < 540 ? 105 : 65;
  const scale = Math.min((w - 24) / diameter,
    (h - margin) / Math.max(46, current.z * rise + diameter * tilt));
  if (scale <= 0) return;
  const base = (h + current.z * rise * scale) / 2 + (!selected && w < 540 ? 12 : 0);
  const matrix = new DOMMatrix([scale * cos, -scale * sin * tilt, -scale * sin, -scale * cos * tilt, w / 2, base]);
  ctx.save();
  ctx.transform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f);
  ctx.strokeStyle = '#474747';
  ctx.lineWidth = .65 / scale;
  for (let i = -30; i <= 30; i += 5) {
    line(ctx, -30, i, 30, i);
    line(ctx, i, -30, i, 30);
  }
  ctx.restore();
  layers.forEach((layer, i) => {
    matrix.f = base - layer.z * rise * scale;
    stroke(ctx, layer, matrix, layer === current, .34 + .45 * i / layers.length);
  });
  if (selected) {
    const x = (selected.x0 + selected.x1) / 2, y = (selected.y0 + selected.y1) / 2;
    const screen = matrix.transformPoint({ x, y });
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.2;
    circle(ctx, screen.x, screen.y, 8);
    ctx.stroke();
    return matrix.inverse();
  }

  // On wide screens the plan and T(Z) plot are two projections of the same
  // layer history, including local threshold edits.
  const space = (w - diameter * scale) / 2;
  if (space < 128 || w < 550) return;
  const side = Math.min(space - 30, h * .47, w * .22);
  const cx = space / 2, cy = h * .52;
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#484848';
  line(ctx, cx - side / 2, cy, cx + side / 2, cy);
  line(ctx, cx, cy - side / 2, cx, cy + side / 2);
  plan(ctx, current, cx, cy, side / size, false);
  ctx.font = '11px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#bbb';
  ctx.fillText('XY', cx, cy + side / 2 + 17);

  const right = w - cx, left = right - side * .28, bottom = cy + side / 2;
  const dx = (level: number) => left + (level - 4) / 16 * side * .56;
  const dy = (n: number) => bottom - (n - 1) * side / Math.max(20, layers.length - 1);
  line(ctx, left, bottom - side, left, bottom);
  for (let i = 1; i <= layers.length; i += 5) line(ctx, left - 5, dy(i), left + 2, dy(i));
  ctx.strokeStyle = '#aaa';
  ctx.beginPath();
  for (const layer of layers) ctx.lineTo(dx(layer.level), dy(layer.n));
  ctx.stroke();
  circle(ctx, dx(current.level), dy(current.n), 3);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.fillStyle = '#bbb';
  ctx.fillText('T(Z)', right, bottom + 17);
  ctx.restore();
}
