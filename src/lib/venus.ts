// The six distinct colorGrid studies in the 2024 Alice sketches. The two other
// radialField sketches use triangles and a different meaning of the + key.
export const studies = {
  // Source line ranges for set_valuePt, '+' and 'w', respectively.
  twin:  { file: 'final 2.cpp',       lines: ['217–224', '371–378', '394–399'] },
  fixed: { file: 'final.cpp',         lines: ['143–150', '275–282', '298–303'] },
  i:     { file: 'prototype I.cpp',   lines: ['158–165', '301–308', '325–330'] },
  ii:    { file: 'Prototype ii.cpp',  lines: ['157–164', '300–307', '324–329'] },
  iii:   { file: 'Prototype iii.cpp', lines: ['158–165', '306–313', '330–335'] },
  iv:    { file: 'Prototype iv.cpp',  lines: ['158–165', '306–313', '330–335'] },
} as const;

export type Study = keyof typeof studies;
export const size = 100;
export const limit = 80; // Browser playback window, not a print layer count.
const tau = 2 * Math.PI;

export interface Point { x: number; y: number }
export interface Segment {
  cell: number;
  a: number;
  b: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

// CS_GridPoints increments x *before* assigning the sample. After originalPt
// shifts both axes by -50, X runs from -49 to 50 and Y from -50 to 49.
export const gridX = (i: number) => i % size - 49;
export const gridY = (i: number) => Math.floor(i / size) - 50;

// In the C++ callbacks the phase counters are floats. The constructor already
// calls set_effectPt once before the first '+'. The 90 literal goes directly
// into sin/cos in the second ring, without a degrees-to-radians conversion.
function phases(initial: number, step: number) {
  const values = new Float32Array(limit + 2);
  values[0] = initial;
  for (let i = 1; i < values.length; i++) values[i] = values[i - 1] + Math.fround(step);
  return values;
}
const spin = phases(0, .05);
const reverse = phases(90, .03);
const wave = phases(0, .1);

export function parameters(study: Study, n: number) {
  const phase = tau * (n + (study === 'iv' ? 62.5 : 0)) / 50;
  const sine = Math.sin(phase);
  const cosine = Math.cos(phase);
  const threshold = {
    twin: 8 + 4 * Math.sin(wave[n]), fixed: 10, i: 15, ii: 10,
    iii: 15 + 5 * Math.sin(wave[n]), iv: 15,
  }[study];
  const radius = {
    twin: 15 + 5 * sine, fixed: 20 + 10 * cosine, i: 10 * sine,
    ii: 15 + 15 * sine, iii: 20 + 5 * sine, iv: 20 + 10 * sine,
  }[study];
  const count = study === 'twin' ? 8 : study === 'i' ? 3 : 6;
  const centres: Point[] = [];
  function ring(count: number, r: number, offset: number) {
    for (let j = 0; j < count; j++) {
      const angle = offset + tau * j / count;
      centres.push(study === 'fixed'
        ? { x: r * Math.cos(angle), y: r * Math.sin(angle) }
        : { x: r * Math.sin(angle), y: r * Math.cos(angle) });
    }
  }
  ring(count, radius, study === 'fixed' ? 0 : spin[n + 1]);
  const second = study === 'twin' ? 20 + 10 * cosine : undefined;
  if (second !== undefined) ring(4, second, -reverse[n + 1]);
  return { study, n, z: 3 * (n - 1), centres, radius, second, threshold };
}

function distances(centres: Point[]) {
  const field = new Float64Array(size * size);
  for (let i = 0; i < field.length; ++i) {
    const x = gridX(i), y = gridY(i);
    let best = Infinity;
    for (const p of centres) {
      best = Math.min(best, (x - p.x) ** 2 + (y - p.y) ** 2);
    }
    field[i] = Math.sqrt(best);
  }
  return field;
}

// Counterclockwise from the lower left. C++ set_valuePt pairs *every*
// qualifying pair w < j, including the six pairs in a four-crossing cell.
export const corners = [0, 1, size + 1, size] as const;
export function contour(field: Float64Array, level: number) {
  const segments: Segment[] = [];
  const x = new Float64Array(4), y = new Float64Array(4);
  const edges = new Uint8Array(4);
  for (let row = 0; row < size - 1; row++) {
    for (let col = 0; col < size - 1; col++) {
      const cell = row * size + col;
      const v0 = field[cell], v1 = field[cell + 1];
      const v2 = field[cell + size + 1], v3 = field[cell + size];
      if (level < Math.min(v0, v1, v2, v3) || level > Math.max(v0, v1, v2, v3)) continue;
      let hits = 0;
      for (let edge = 0; edge < 4; edge++) {
        const start = cell + corners[edge], end = cell + corners[(edge + 1) % 4];
        const delta = field[end] - field[start];
        if (!delta) continue; // A flat edge has no unique interpolation point.
        const t = (level - field[start]) / delta;
        if (t < 0 || t > 1) continue;
        edges[hits++] = edge;
        x[edge] = gridX(start) + (gridX(end) - gridX(start)) * t;
        y[edge] = gridY(start) + (gridY(end) - gridY(start)) * t;
      }
      for (let i = 0; i < hits; i++) {
        for (let j = i + 1; j < hits; j++) {
          const a = edges[i], b = edges[j];
          segments.push({ cell, a, b, x0: x[a], y0: y[a], x1: x[b], y1: y[b] });
        }
      }
    }
  }
  return segments;
}

export function sample(study: Study, n: number, override?: number) {
  const params = parameters(study, n);
  const field = distances(params.centres);
  const level = override ?? params.threshold;
  return { ...params, field, level, segments: contour(field, level) };
}

export type Layer = ReturnType<typeof sample>;

// Keep the playback cursor independent of edits. Revisiting a layer, or
// changing study and coming back, must not overwrite an earlier contour.
export class VenusStack {
  private cache = new Map<number, Layer>();
  private edits = new Map<string, number>();
  private study: Study = 'twin';

  select(study: Study) {
    if (study !== this.study) this.cache.clear();
    this.study = study;
  }

  layer(n: number) {
    let layer = this.cache.get(n);
    if (!layer) {
      layer = sample(this.study, n, this.edits.get(`${this.study}.${n}`));
      this.cache.set(n, layer);
    }
    return layer;
  }

  through(n: number) {
    return Array.from({ length: n }, (_, i) => this.layer(i + 1));
  }

  hasEdit(n: number) {
    return this.edits.has(`${this.study}.${n}`);
  }

  edit(n: number, level?: number) {
    const key = `${this.study}.${n}`;
    if (level === undefined) this.edits.delete(key);
    else this.edits.set(key, level);
    this.cache.delete(n);
  }

  reset() {
    for (const key of this.edits.keys()) {
      if (key.startsWith(this.study + '.')) this.edits.delete(key);
    }
    this.cache.clear();
  }
}

export function closest(segments: Segment[], x: number, y: number) {
  let best = Infinity, index = 0;
  segments.forEach(({ x0, y0, x1, y1 }, i) => {
    const dx = x1 - x0, dy = y1 - y0;
    const length2 = dx * dx + dy * dy;
    const t = length2 ? Math.min(1, Math.max(0, ((x - x0) * dx + (y - y0) * dy) / length2)) : 0;
    const d = (x - x0 - dx * t) ** 2 + (y - y0 - dy * t) ** 2;
    if (d < best) { best = d; index = i; }
  });
  return index;
}

// Match the six fields and spacing of the original sprintf. Model units only.
export function formatRow(s: Segment, z: number) {
  return `${s.x0.toFixed(4)},${s.y0.toFixed(4)},${z.toFixed(4)}, ${s.x1.toFixed(4)}, ${s.y1.toFixed(4)}, ${z.toFixed(4)}`;
}

export function contoursText(layers: Layer[]) {
  return layers.map(({ segments, z }) => segments.map(s => formatRow(s, z) + '\n').join('')).join('');
}
