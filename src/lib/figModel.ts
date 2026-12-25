/**
 * figModel.ts — the small original building used by the Vault of Light comparison.
 * Units: millimetres. Overall footprint 18 000 × 12 000, wall height H = 3 600.
 * Shared by the Canvas renderer (client) and the static SVG fallback (SSR).
 */

export const H = 3600;
export const MODEL_W = 18000;
export const MODEL_D = 12000;

export type SolidKind = 'wall' | 'partition' | 'column' | 'stair' | 'plinth';

export interface Solid {
  id: string;
  kind: SolidKind;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  z0: number;
  z1: number;
}

export const SOLIDS: Solid[] = [
  // Envelope walls (300 thick)
  { id: 'wall-s', kind: 'wall', x0: 0, y0: 0, x1: 18000, y1: 300, z0: 0, z1: H },
  { id: 'wall-n', kind: 'wall', x0: 0, y0: 11700, x1: 18000, y1: 12000, z0: 0, z1: H },
  { id: 'wall-w', kind: 'wall', x0: 0, y0: 300, x1: 300, y1: 11700, z0: 0, z1: H },
  { id: 'wall-e', kind: 'wall', x0: 17700, y0: 300, x1: 18000, y1: 11700, z0: 0, z1: H },
  // Partitions (200 thick) with door gaps
  { id: 'part-a', kind: 'partition', x0: 7000, y0: 300, x1: 7200, y1: 5000, z0: 0, z1: H },
  { id: 'part-b', kind: 'partition', x0: 7000, y0: 6200, x1: 7200, y1: 11700, z0: 0, z1: H },
  { id: 'part-c', kind: 'partition', x0: 7200, y0: 6000, x1: 12000, y1: 6200, z0: 0, z1: H },
  { id: 'part-d', kind: 'partition', x0: 13200, y0: 6000, x1: 17700, y1: 6200, z0: 0, z1: H },
  // Six columns (400 × 400) in the west hall
  { id: 'col-1', kind: 'column', x0: 2800, y0: 2800, x1: 3200, y1: 3200, z0: 0, z1: H },
  { id: 'col-2', kind: 'column', x0: 4800, y0: 2800, x1: 5200, y1: 3200, z0: 0, z1: H },
  { id: 'col-3', kind: 'column', x0: 2800, y0: 5800, x1: 3200, y1: 6200, z0: 0, z1: H },
  { id: 'col-4', kind: 'column', x0: 4800, y0: 5800, x1: 5200, y1: 6200, z0: 0, z1: H },
  { id: 'col-5', kind: 'column', x0: 2800, y0: 8800, x1: 3200, y1: 9200, z0: 0, z1: H },
  { id: 'col-6', kind: 'column', x0: 4800, y0: 8800, x1: 5200, y1: 9200, z0: 0, z1: H },
  // Stair core (north-east room)
  { id: 'stair', kind: 'stair', x0: 14400, y0: 8400, x1: 17400, y1: 11400, z0: 0, z1: 1800 },
  // Low plinth marking the entrance threshold
  { id: 'plinth', kind: 'plinth', x0: 6600, y0: 5000, x1: 7000, y1: 6200, z0: 0, z1: 60 },
];

/** Stair treads, drawn on the top face of the stair solid. */
export const STAIR_TREADS = 10;

/** Door leaf: hinge point, radius and swing range (degrees, plan view). */
export const DOOR = { hx: 7200, hy: 5000, r: 1200, from: 90, to: 180 };

/** Skylight: dashed rectangle on the roof plane. */
export const SKYLIGHT = { x0: 3200, y0: 5000, x1: 6000, y1: 7400 };

export const CENTER = { x: MODEL_W / 2, y: MODEL_D / 2 };

export interface Projected {
  x: number;
  y: number;
  depth: number;
}

/**
 * Orthographic projection.
 * @param phi   camera elevation in degrees (90 = plan, 35.264 = isometric)
 * @param theta azimuth in degrees
 */
export function project(
  px: number,
  py: number,
  pz: number,
  phiDeg: number,
  thetaDeg: number,
  scale: number,
  cx: number,
  cy: number,
): Projected {
  const phi = (phiDeg * Math.PI) / 180;
  const theta = (thetaDeg * Math.PI) / 180;
  const x = px - CENTER.x;
  const y = py - CENTER.y;
  const xr = x * Math.cos(theta) - y * Math.sin(theta);
  const yr = x * Math.sin(theta) + y * Math.cos(theta);
  const up = yr * Math.sin(phi) + pz * Math.cos(phi);
  return {
    x: cx + xr * scale,
    y: cy - up * scale,
    depth: yr * Math.cos(phi) - pz * Math.sin(phi),
  };
}
