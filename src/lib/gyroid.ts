// One periodic cell. Reuse the first sample at the far seam to avoid round-off gaps.
const n = 96;
const angles = Array.from({ length: n + 1 }, (_, i) => (i % n) * 2 * Math.PI / n);
const sin = angles.map(Math.sin);
const cos = angles.map(Math.cos);

export function sectionPath(step: number): string {
  const z = (step % 120) * Math.PI / 60;
  const sz = Math.sin(z), cz = Math.cos(z);
  const field = sin.map((sy, y) => cos.map((cx, x) => cx * sy + cos[y] * sz + cz * sin[x]));
  const segments: string[] = [];

  // March clockwise from the top edge. Zero belongs to the positive side.
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const a = field[y][x], b = field[y][x+1], c = field[y+1][x+1], d = field[y+1][x];
      if ((a >= 0) === (b >= 0) && (a >= 0) === (c >= 0) && (a >= 0) === (d >= 0)) continue;
      const cuts: string[] = [];
      const point = (u: number, v: number) => cuts.push(u.toFixed(3) + ' ' + v.toFixed(3));
      if ((a >= 0) !== (b >= 0)) point(x + a/(a-b), y);
      if ((b >= 0) !== (c >= 0)) point(x+1, y + b/(b-c));
      if ((d >= 0) !== (c >= 0)) point(x + d/(d-c), y+1);
      if ((a >= 0) !== (d >= 0)) point(x, y + a/(a-d));
      // The bilinear saddle determines which diagonal stays connected.
      if (cuts.length === 4 && a*c < b*d) cuts.push(cuts.shift()!);
      for (let i = 0; i < cuts.length; i += 2) {
        if (cuts[i] !== cuts[i+1]) segments.push('M' + cuts[i] + 'L' + cuts[i+1]);
      }
    }
  }
  return segments.join('');
}
