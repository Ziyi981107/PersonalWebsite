// Run with Node 22: node --experimental-strip-types --test tools/venus.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  closest, contour, contoursText, corners, formatRow, gridX, gridY, limit,
  parameters, sample, size, studies, VenusStack,
} from '../src/lib/venus.ts';

function near(actual, expected, epsilon = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= epsilon, `${actual} ≠ ${expected}`);
}

test('final 2.cpp starts with a constructor step, counter-rotation and the literal 90 radian phase', () => {
  const first = parameters('twin', 1);
  assert.equal(first.centres.length, 12);
  const phase = 2 * Math.PI / 50;
  near(first.threshold, 8 + 4 * Math.sin(.1), 1e-7);
  near(first.centres[0].x, (15 + 5 * Math.sin(phase)) * Math.sin(.10), 1e-6);
  near(first.centres[8].y, (20 + 10 * Math.cos(phase)) * Math.cos(-90.06), .0002);
  const second = parameters('twin', 2);
  const cross = i => first.centres[i].x * second.centres[i].y - first.centres[i].y * second.centres[i].x;
  assert.ok(cross(0) < 0 && cross(8) > 0);
  assert.ok(parameters('twin', 25).second < parameters('twin', 25).radius);
});

test('the five single-ring branches keep their distinct signs, phases and + thresholds', () => {
  const fixed = parameters('fixed', 25);
  near(fixed.centres[0].x, 10);
  near(fixed.centres[0].y, 0);
  assert.equal(parameters('i', 30).centres.length, 3);
  assert.ok(parameters('i', 30).radius < 0);
  near(parameters('ii', 25).radius, 15);
  near(parameters('iii', 1).threshold, 15 + 5 * Math.sin(.1), 1e-7);
  near(parameters('iv', 25).radius, 10);
  for (const n of [1, 10, 37, 80]) assert.equal(parameters('iv', n).threshold, 15);
});

test('translated grid and layer 37 reproduce the opening experiment', () => {
  const layer = sample('twin', 37);
  assert.equal(layer.field.length, 10000);
  assert.deepEqual([gridX(0), gridY(0), gridX(9999), gridY(9999)], [-49, -50, 50, 49]);
  for (const i of [0, 1050, 5049, 5980, 9999]) {
    near(layer.field[i], Math.min(...layer.centres.map(p => Math.hypot(gridX(i) - p.x, gridY(i) - p.y))));
  }
  const centre = layer.field[5049];
  assert.ok(layer.level < centre && centre > 10 && centre < 12);
  const inside = s => Math.hypot(s.x0, s.y0) < 6;
  assert.ok(layer.segments.some(inside));
  assert.equal(contour(layer.field, 12).some(inside), false);
});

test('set_valuePt keeps the C++ w < j order for four hits and skips constant edges', () => {
  const field = new Float64Array(size * size).fill(2);
  assert.equal(contour(field, 2).length, 0);
  field[0] = field[size + 1] = 0;
  const segments = contour(field, 1).filter(s => s.cell === 0);
  assert.deepEqual(segments.map(s => [s.a, s.b]), [[0,1], [0,2], [0,3], [1,2], [1,3], [2,3]]);
  assert.deepEqual(segments[0], { cell: 0, a: 0, b: 1, x0: -48.5, y0: -50, x1: -48, y1: -49.5 });
});

test('all six studies produce finite, interpolated, ordered segments throughout the playback range', () => {
  for (const study of Object.keys(studies)) {
    for (let n = 1; n <= limit; ++n) {
      const { field, segments, level, z } = sample(study, n);
      assert.equal(z, 3 * (n - 1));
      assert.ok(segments.length > 0 && level >= 4 && level <= 20);
      let previous = -1;
      for (const { cell, a, b, x0, y0, x1, y1 } of segments) {
        assert.ok(cell >= previous && a < b);
        previous = cell;
        for (const [edge, x, y] of [[a,x0,y0], [b,x1,y1]]) {
          const from = cell + corners[edge], to = cell + corners[(edge + 1) % 4];
          const t = Math.hypot(x - gridX(from), y - gridY(from));
          assert.ok(t <= 1 + 1e-10);
          near(field[from] * (1 - t) + field[to] * t, level);
        }
      }
    }
  }
});

test('threshold edits stay on one layer and one study through seeks, switches, revert and reset', () => {
  const stack = new VenusStack();
  const [first, second, third] = stack.through(3);
  stack.edit(2, 12);
  assert.equal(stack.layer(1), first);
  assert.equal(stack.layer(3), third);
  assert.equal(stack.layer(2).level, 12);
  assert.notEqual(stack.layer(2).segments.length, second.segments.length);
  stack.select('iv');
  assert.equal(stack.layer(2).level, 15);
  stack.edit(2, 8);
  stack.select('twin');
  assert.equal(stack.through(5)[1].level, 12);
  stack.edit(2);
  assert.deepEqual(stack.layer(2).segments, second.segments);
  stack.select('iv');
  assert.equal(stack.layer(2).level, 8);
  stack.reset();
  assert.equal(stack.layer(2).level, 15);
});

test('a manual threshold remains distinguishable even when equal to the displayed or exact default', () => {
  const stack = new VenusStack();
  const original = stack.layer(37);
  assert.equal(original.level.toFixed(2), '5.88');
  assert.equal(stack.hasEdit(37), false);
  stack.edit(37, 5.88);
  assert.notEqual(stack.layer(37).level, original.level);
  assert.equal(stack.hasEdit(37), true);
  stack.select('iv');
  assert.equal(stack.hasEdit(37), false);
  stack.edit(37, 15);
  assert.equal(stack.hasEdit(37), true);
  stack.reset();
  assert.equal(stack.hasEdit(37), false);
  stack.select('twin');
  assert.equal(stack.hasEdit(37), true);
  stack.edit(37);
  assert.equal(stack.hasEdit(37), false);
  assert.equal(stack.layer(37).level, original.level);
});

test('the picked segment maps to the same six-column row in the through-layer export', () => {
  const stack = new VenusStack();
  const [a, b, c] = stack.through(3);
  const index = closest(c.segments, 25, 14);
  const s = c.segments[index];
  assert.equal(closest(c.segments, (s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2), index);
  const text = contoursText([a, b, c]);
  assert.ok(text.startsWith(contoursText([a, b])));
  assert.ok(text.endsWith('\n'));
  const rows = text.trimEnd().split('\n');
  assert.equal(rows.length, a.segments.length + b.segments.length + c.segments.length);
  assert.equal(rows[a.segments.length + b.segments.length + index], formatRow(s, 6));
  for (const row of rows) {
    const numbers = row.split(',').map(item => item.trim());
    assert.equal(numbers.length, 6);
    assert.ok(numbers.every(item => /^-?\d+\.\d{4}$/.test(item)));
    assert.equal(numbers[2], numbers[5]);
  }
});
