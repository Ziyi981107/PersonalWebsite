/**
 * figStatic.ts — server-side renderers for the Vault of Light comparison.
 * - renderStaticAxon(): axonometric frame (no-JS fallback + narrative 3D plate)
 * - renderStaticPlan(): plan drawing (narrative 2D draft plate)
 */
import { DOOR, H, MODEL_D, MODEL_W, SOLIDS, STAIR_TREADS, project, type Solid } from './figModel';

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const f = (n: number) => n.toFixed(1);

interface P {
  x: number;
  y: number;
  depth: number;
}

interface View {
  phi: number;
  theta: number;
  zScale: number;
}

function makeProjector(v: View, scale: number, cx: number, cy: number) {
  return (x: number, y: number, z: number): P => project(x, y, z, v.phi, v.theta, scale, cx, cy);
}

const poly = (pts: P[]) => pts.map((p) => `${f(p.x)},${f(p.y)}`).join(' ');

export function renderStaticAxon(t = 0.62, width = 800, height = 600, showHidden = true): string {
  const e = easeInOutCubic(t);
  const v: View = { phi: lerp(90, 35.264, e), theta: lerp(0, 45, e), zScale: e };
  const scale = Math.min(width / 25000, height / 18500);
  const P = makeProjector(v, scale, width / 2, height * 0.56);
  const thetaRad = (v.theta * Math.PI) / 180;
  const cosPhi = Math.cos((v.phi * Math.PI) / 180);
  const out: string[] = [];

  // Ground grid.
  out.push(`<g stroke="var(--pw-grid-major)" stroke-width="0.5">`);
  for (let gx = -9000; gx <= 27000; gx += 3000) {
    const a = P(gx, -9000, 0);
    const b = P(gx, 21000, 0);
    out.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
  }
  for (let gy = -9000; gy <= 21000; gy += 3000) {
    const a = P(-9000, gy, 0);
    const b = P(27000, gy, 0);
    out.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
  }
  out.push(`</g>`);

  const solids = SOLIDS.map((solid) => ({
    solid,
    depth: P((solid.x0 + solid.x1) / 2, (solid.y0 + solid.y1) / 2, ((solid.z0 + solid.z1) / 2) * e).depth,
  })).sort((a, b) => b.depth - a.depth);

  for (const { solid } of solids) {
    const z0 = solid.z0 * e;
    const z1 = solid.z1 * e;
    const base = [P(solid.x0, solid.y0, z0), P(solid.x1, solid.y0, z0), P(solid.x1, solid.y1, z0), P(solid.x0, solid.y1, z0)];
    const top = [P(solid.x0, solid.y0, z1), P(solid.x1, solid.y0, z1), P(solid.x1, solid.y1, z1), P(solid.x0, solid.y1, z1)];
    const normals: Array<[number, number]> = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ];
    const faces = normals.map(([nx, ny], i) => {
      const nxr = nx * Math.cos(thetaRad) - ny * Math.sin(thetaRad);
      const nyr = nx * Math.sin(thetaRad) + ny * Math.cos(thetaRad);
      const j = (i + 1) % 4;
      return { i, j, front: -nyr * cosPhi > 0.0001, nxr, quad: [base[i]!, base[j]!, top[j]!, top[i]!] };
    });

    for (const face of faces) {
      if (!face.front) continue;
      out.push(
        `<polygon points="${poly(face.quad)}" fill="${face.nxr > 0 ? 'var(--pw-fig-face-r)' : 'var(--pw-fig-face-l)'}" />`,
      );
    }
    out.push(`<polygon points="${poly(top)}" fill="var(--pw-fig-face-top)" />`);

    if (solid.kind === 'stair') {
      const treads: string[] = [];
      for (let k = 1; k < STAIR_TREADS; k++) {
        const x = lerp(solid.x0, solid.x1, k / STAIR_TREADS);
        const a = P(x, solid.y0, z1);
        const b = P(x, solid.y1, z1);
        treads.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
      }
      out.push(`<g stroke="var(--pw-fig-edge)" stroke-width="0.75">${treads.join('')}</g>`);
    }

    const edges: Array<{ a: P; b: P; visible: boolean }> = [];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      edges.push({ a: top[i]!, b: top[j]!, visible: true });
      edges.push({ a: base[i]!, b: base[j]!, visible: faces[i]!.front });
      edges.push({ a: base[i]!, b: top[i]!, visible: faces[i]!.front || faces[j]!.front });
    }
    const hidden = edges.filter((edge) => !edge.visible);
    const visibleEdges = edges.filter((edge) => edge.visible);
    if (showHidden && hidden.length) {
      out.push(
        `<g stroke="var(--pw-fig-hidden)" stroke-width="0.75" stroke-dasharray="4 3">${hidden
          .map((edge) => `<line x1="${f(edge.a.x)}" y1="${f(edge.a.y)}" x2="${f(edge.b.x)}" y2="${f(edge.b.y)}" />`)
          .join('')}</g>`,
      );
    }
    out.push(
      `<g stroke="var(--pw-fig-edge)" stroke-width="1" fill="none">${visibleEdges
        .map((edge) => `<line x1="${f(edge.a.x)}" y1="${f(edge.a.y)}" x2="${f(edge.b.x)}" y2="${f(edge.b.y)}" />`)
        .join('')}</g>`,
    );
  }

  // Door swing on the floor.
  const arc: string[] = [];
  for (let k = 0; k <= 16; k++) {
    const a = ((DOOR.from + ((DOOR.to - DOOR.from) * k) / 16) * Math.PI) / 180;
    const p = P(DOOR.hx + Math.cos(a) * DOOR.r, DOOR.hy + Math.sin(a) * DOOR.r, 0);
    arc.push(`${k === 0 ? 'M' : 'L'} ${f(p.x)} ${f(p.y)}`);
  }
  out.push(`<path d="${arc.join(' ')}" fill="none" stroke="var(--pw-fig-edge)" stroke-width="0.75" />`);

  // Height dimension with 45° ticks.
  const a = P(-1800, 6000, 0);
  const b = P(-1800, 6000, H * e);
  out.push(
    `<g stroke="var(--pw-fig-label)" stroke-width="0.75" fill="none">
      <line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />
      <line x1="${f(a.x - 3)}" y1="${f(a.y + 3)}" x2="${f(a.x + 3)}" y2="${f(a.y - 3)}" />
      <line x1="${f(b.x - 3)}" y1="${f(b.y + 3)}" x2="${f(b.x + 3)}" y2="${f(b.y - 3)}" />
    </g>
    <text x="${f(a.x - 8)}" y="${f((a.y + b.y) / 2)}" text-anchor="end" dominant-baseline="middle"
      font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--pw-fig-label)">H ${((H * e) / 1000).toFixed(3)}</text>`,
  );

  return out.join('');
}

export function renderStaticPlan(width = 800, height = 500): string {
  const v: View = { phi: 90, theta: 0, zScale: 0 };
  // Leave room beyond the structural grid for the axis bubbles and labels.
  const scale = Math.min(width / 24000, height / 19000);
  const P = makeProjector(v, scale, width / 2, height * 0.49);
  const out: string[] = [];

  // Structural grid with axis bubbles.
  const gx = [0, 3000, 7000, 12000, 18000];
  const gy = [0, 6000, 12000];
  out.push(`<g stroke="var(--pw-fig-guide)" stroke-width="0.5">`);
  for (const x of gx) {
    const a = P(x, -2400, 0);
    const b = P(x, 14400, 0);
    out.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
  }
  for (const y of gy) {
    const a = P(-2400, y, 0);
    const b = P(20400, y, 0);
    out.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
  }
  out.push(`</g>`);

  out.push(`<g stroke="var(--pw-fig-label)" stroke-width="0.75" fill="none">`);
  gx.forEach((x, i) => {
    const p = P(x, -2400, 0);
    out.push(
      `<circle cx="${f(p.x)}" cy="${f(p.y - 14)}" r="9" /><text x="${f(p.x)}" y="${f(p.y - 10.5)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--pw-fig-label)" stroke="none">${String.fromCharCode(
        65 + i,
      )}</text>`,
    );
  });
  gy.forEach((y, i) => {
    const p = P(-2400, y, 0);
    out.push(
      `<circle cx="${f(p.x - 14)}" cy="${f(p.y)}" r="9" /><text x="${f(p.x - 14)}" y="${f(p.y + 3.5)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--pw-fig-label)" stroke="none">${
        i + 1
      }</text>`,
    );
  });
  out.push(`</g>`);

  // Poché walls and columns (solid cut fill).
  out.push(`<g fill="var(--pw-line-ink)">`);
  for (const solid of SOLIDS) {
    if (solid.kind !== 'wall' && solid.kind !== 'partition' && solid.kind !== 'column') continue;
    const quad = [P(solid.x0, solid.y0, 0), P(solid.x1, solid.y0, 0), P(solid.x1, solid.y1, 0), P(solid.x0, solid.y1, 0)];
    out.push(`<polygon points="${poly(quad)}" />`);
  }
  out.push(`</g>`);

  // Stair, plinth, door.
  const stair = SOLIDS.find((s) => s.kind === 'stair')!;
  const quad = [P(stair.x0, stair.y0, 0), P(stair.x1, stair.y0, 0), P(stair.x1, stair.y1, 0), P(stair.x0, stair.y1, 0)];
  out.push(`<polygon points="${poly(quad)}" fill="none" stroke="var(--pw-fig-edge)" stroke-width="1" />`);
  out.push(`<g stroke="var(--pw-fig-edge)" stroke-width="0.75">`);
  for (let k = 1; k < STAIR_TREADS; k++) {
    const x = lerp(stair.x0, stair.x1, k / STAIR_TREADS);
    const a = P(x, stair.y0, 0);
    const b = P(x, stair.y1, 0);
    out.push(`<line x1="${f(a.x)}" y1="${f(a.y)}" x2="${f(b.x)}" y2="${f(b.y)}" />`);
  }
  out.push(`</g>`);

  const arc: string[] = [];
  for (let k = 0; k <= 16; k++) {
    const a = ((DOOR.from + ((DOOR.to - DOOR.from) * k) / 16) * Math.PI) / 180;
    const p = P(DOOR.hx + Math.cos(a) * DOOR.r, DOOR.hy + Math.sin(a) * DOOR.r, 0);
    arc.push(`${k === 0 ? 'M' : 'L'} ${f(p.x)} ${f(p.y)}`);
  }
  out.push(`<path d="${arc.join(' ')}" fill="none" stroke="var(--pw-fig-edge)" stroke-width="0.75" />`);

  // Dimension chain along the south edge.
  const d0 = P(0, -1200, 0);
  const d1 = P(MODEL_W, -1200, 0);
  const mid = { x: (d0.x + d1.x) / 2, y: (d0.y + d1.y) / 2 };
  out.push(
    `<g stroke="var(--pw-fig-label)" stroke-width="0.75" fill="none">
      <line x1="${f(d0.x)}" y1="${f(d0.y)}" x2="${f(mid.x - 28)}" y2="${f(mid.y)}" />
      <line x1="${f(mid.x + 28)}" y1="${f(mid.y)}" x2="${f(d1.x)}" y2="${f(d1.y)}" />
      <line x1="${f(d0.x - 3)}" y1="${f(d0.y + 3)}" x2="${f(d0.x + 3)}" y2="${f(d0.y - 3)}" />
      <line x1="${f(d1.x - 3)}" y1="${f(d1.y + 3)}" x2="${f(d1.x + 3)}" y2="${f(d1.y - 3)}" />
    </g>
    <text x="${f(mid.x)}" y="${f(mid.y + 3.5)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--pw-fig-label)">${MODEL_W.toLocaleString('en-US').replace(/,/g, ' ')}</text>`,
  );

  const dd0 = P(MODEL_W + 1400, 0, 0);
  const dd1 = P(MODEL_W + 1400, MODEL_D, 0);
  out.push(
    `<g stroke="var(--pw-fig-label)" stroke-width="0.75" fill="none">
      <line x1="${f(dd0.x)}" y1="${f(dd0.y)}" x2="${f(dd1.x)}" y2="${f(dd1.y)}" />
      <line x1="${f(dd0.x - 3)}" y1="${f(dd0.y + 3)}" x2="${f(dd0.x + 3)}" y2="${f(dd0.y - 3)}" />
      <line x1="${f(dd1.x - 3)}" y1="${f(dd1.y + 3)}" x2="${f(dd1.x + 3)}" y2="${f(dd1.y - 3)}" />
    </g>
    <text x="${f(dd0.x + 10)}" y="${f((dd0.y + dd1.y) / 2)}" dominant-baseline="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--pw-fig-label)">${MODEL_D.toLocaleString('en-US').replace(/,/g, ' ')}</text>`,
  );

  return out.join('');
}

export type { Solid };
