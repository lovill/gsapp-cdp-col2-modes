import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/data.js';
import { orderModes, sortStudents, visualIndex } from '../src/layout.js';

const grad = (total) => (m) => visualIndex(m, total);

const row = (student, d = [], c = []) => ({
  student,
  'design mode 1': d[0] ?? '',
  'design mode 2': d[1] ?? '',
  'design mode 3': d[2] ?? '',
  'computation mode 1': c[0] ?? '',
  'computation mode 2': c[1] ?? '',
  'computation mode 3': c[2] ?? '',
});

const labels = (list) => list.map((s) => s.label);

test('design column puts Critique on top, computation puts Analog on top', () => {
  const { designModes, computationModes } = normalize([]);
  const top = (modes) => modes.find((m) => visualIndex(m, modes.length) === 0).label;
  const bottom = (modes) => modes.find((m) => visualIndex(m, modes.length) === modes.length - 1).label;
  assert.equal(top(designModes), 'Critique');
  assert.equal(bottom(designModes), 'Problem-solving');
  assert.equal(top(computationModes), 'Low-tech / analog computation');
  assert.equal(bottom(computationModes), 'Sensing / capturing');
});

test('sort by design groups students by rank-1 design mode in column order', () => {
  const { students } = normalize([
    row('a', ['Problem-solving'], ['Sensing / capturing']),
    row('b', ['Critique'], ['Low-tech / analog computation']),
    row('c', ['Participatory'], ['Mapping / analysing']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['b', 'c', 'a']);
});

test('sort by computation groups students by rank-1 computation mode in column order', () => {
  const { students } = normalize([
    row('a', ['Problem-solving'], ['Sensing / capturing']),
    row('b', ['Critique'], ['Low-tech / analog computation']),
    row('c', ['Participatory'], ['Mapping / analysing']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'computation', grad(10))), ['b', 'c', 'a']);
});

test('tie-break: secondary mode toward questioning sorts higher', () => {
  const { students } = normalize([
    row('plain', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
    row('leans-critique', ['Infrastructural / tool-making', 'Critique'], ['Low-tech / analog computation']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['leans-critique', 'plain']);
});

test('final tie-break is natural label order', () => {
  const { students } = normalize([
    row('student 10', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
    row('student 2', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['student 2', 'student 10']);
});

test('students with no mode on the side sort last', () => {
  const { students } = normalize([
    row('none', [], ['Low-tech / analog computation']),
    row('pslv', ['Problem-solving'], ['Low-tech / analog computation']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['pslv', 'none']);
});

// ---- geometry ---------------------------------------------------------------
import { geometry, spreadY } from '../src/layout.js';

test('page geometry: wider student column and two-line student pills', () => {
  const g = geometry(25, [9, 10]);
  assert.equal(g.variant, 'page');
  assert.equal(g.width, 1000);
  assert.equal(g.top, 96);
  assert.equal(g.bodyHeight, 1000);
  assert.equal(g.totalHeight, 1144);
  assert.deepEqual(g.design, { x: 30, w: 200 });
  assert.deepEqual(g.students, { x: 395, w: 210 });
  assert.deepEqual(g.computation, { x: 770, w: 200 });
  assert.equal(g.modePillH, 46);
  assert.equal(g.studentPillH, 34);
  assert.ok(g.studentTitleY < g.studentNameY && g.studentNameY < g.studentPillH, 'both lines inside the pill');
  assert.deepEqual(geometry(25, [9, 10], 'page'), g);
});

for (const variant of ['page', 'present']) {
  test(`${variant} geometry: 25 student pills don't overlap and the student column is centred`, () => {
    const g = geometry(25, [9, 10], variant);
    assert.ok(g.bodyHeight / 25 >= g.studentPillH, `row step ${g.bodyHeight / 25} < pill ${g.studentPillH}`);
    const left = g.students.x - (g.design.x + g.design.w);
    const right = g.computation.x - (g.students.x + g.students.w);
    assert.equal(left, right);
    assert.ok(left >= 150, `thread gap ${left} too narrow`);
  });
}

test('present geometry shows the project title only', () => {
  const g = geometry(25, [9, 10], 'present');
  assert.equal(g.studentTitleY, null);
  assert.equal(g.studentNameY, null);
  assert.deepEqual(g.students, { x: 600, w: 360 });
});

test('present geometry is a wide 1560 x 800 layout', () => {
  const g = geometry(25, [9, 10], 'present');
  assert.equal(g.width, 1560);
  assert.equal(g.totalHeight, 800);
  assert.ok(g.width / g.totalHeight > 1.9, 'about 2:1 so it fills a 16:9 screen under the strip');
});

test('present geometry fits 25 students and 10 modes without overlap', () => {
  const g = geometry(25, [9, 10], 'present');
  const span = (n, h) => {
    const first = spreadY(0, n, g) - h / 2;
    const last = spreadY(n - 1, n, g) + h / 2;
    return { first, last, step: g.bodyHeight / n };
  };
  const students = span(25, g.studentPillH);
  assert.ok(students.step >= g.studentPillH, `student step ${students.step} < pill ${g.studentPillH}`);
  assert.ok(students.first > g.endY, 'first student clears the top axis caption');
  assert.ok(students.last < g.top + g.bodyHeight + g.endBelow - 20, 'last student clears the bottom axis caption');
  for (const n of [9, 10]) {
    const modes = span(n, g.modePillH);
    assert.ok(modes.step >= g.modePillH, `mode step ${modes.step} < pill ${g.modePillH}`);
    assert.ok(modes.first > g.endY, 'first mode clears the top axis caption');
  }
  assert.ok(g.top + g.bodyHeight + g.endBelow < g.totalHeight, 'bottom caption inside the viewBox');
  // columns stay apart and inside the width
  assert.ok(g.design.x >= 0 && g.design.x + g.design.w < g.students.x);
  assert.ok(g.students.x + g.students.w < g.computation.x);
  assert.ok(g.computation.x + g.computation.w <= g.width);
});

// ---- tie-break by project title ------------------------------------------------

const withTitle = (student, title, d, c) => ({ ...row(student, d, c), 'project title': title });

test('full tie is ordered by project title', () => {
  const { students } = normalize([
    withTitle('student 24', 'Permit Pilot', ['Infrastructural / tool-making'], ['Tool-making / automating']),
    withTitle('student 5', 'Listening Stoops', ['Infrastructural / tool-making'], ['Sensing / capturing']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['Listening Stoops', 'Permit Pilot']);
});

test('a student without a title is ordered by name among titles', () => {
  const { students } = normalize([
    withTitle('student 1', 'Zebra Crossings', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
    withTitle('Maya', '', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
    withTitle('student 2', 'Alley Light', ['Infrastructural / tool-making'], ['Low-tech / analog computation']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', grad(9))), ['Alley Light', 'Maya', 'Zebra Crossings']);
});

// ---- usage bar and card position ----------------------------------------------
import { barSegments, cardPosition, geometry as geom } from '../src/layout.js';

test('barSegments: the busiest mode fills the track', () => {
  assert.deepEqual(barSegments(10, 7, 10, 136), { totalW: 136, primaryW: 136 * 0.7 });
});

test('barSegments: total and primary parts scale to the busiest mode', () => {
  const { totalW, primaryW } = barSegments(8, 1, 10, 100);
  assert.ok(Math.abs(totalW - 80) < 1e-9);
  assert.ok(Math.abs(primaryW - 10) < 1e-9);
});

test('barSegments: nothing connected gives an empty bar', () => {
  assert.deepEqual(barSegments(0, 0, 0, 136), { totalW: 0, primaryW: 0 });
  assert.deepEqual(barSegments(0, 0, 10, 136), { totalW: 0, primaryW: 0 });
});

test('usage bar fits inside the mode pill with room above and below', () => {
  for (const g of [geom(25, [9, 10]), geom(25, [9, 10], 'present')]) {
    assert.ok(g.modeBarY - g.modeLabelY >= 4, `${g.variant}: bar clears the label baseline`);
    assert.ok(g.modePillH - (g.modeBarY + g.modeBarH) >= 4, `${g.variant}: bar clears the pill bottom`);
    assert.ok(g.modePad + g.modeBarW < g.design.w - g.modePad - 20, `${g.variant}: room for the count`);
  }
});

// corridor 250..830 (between the mode columns), chart visible 0..1100 x 0..900
const corridor = { left: 250, right: 830 };
const bounds = { left: 0, right: 1100, top: 0, bottom: 900 };
const pillAt = (top, left = 430, right = 650) => ({ left, right, top, bottom: top + 36 });
const inside = ({ x }, width) => x >= corridor.left && x + width <= corridor.right;

test('card sits centred under a mid-column pill', () => {
  const p = cardPosition({ pill: pillAt(400), corridor, bounds, width: 360, height: 90 });
  assert.equal(p.x, 540 - 180);
  assert.equal(p.y, 436 + 8);
});

test('card shifts but stays inside the corridor', () => {
  const p = cardPosition({ pill: pillAt(400, 700, 820), corridor, bounds, width: 360, height: 90 });
  assert.ok(inside(p, 360));
  assert.equal(p.x + 360, corridor.right - 8);
});

test('card flips above the last pill', () => {
  const p = cardPosition({ pill: pillAt(840), corridor, bounds, width: 360, height: 90 });
  assert.equal(p.y, 840 - 8 - 90);
});

test('card never crosses the corridor edges, for any pill position', () => {
  for (const left of [260, 400, 600, 760]) {
    for (const top of [0, 300, 860]) {
      const p = cardPosition({ pill: pillAt(top, left, left + 60), corridor, bounds, width: 360, height: 90 });
      assert.ok(inside(p, 360), `pill at ${left},${top}: card x ${p.x}`);
      assert.ok(p.y >= 0 && p.y + 90 <= 900);
    }
  }
});

// ---- mode column order -------------------------------------------------------

const modesOf = (side, n) => Array.from({ length: n }, (_, i) => ({ id: `${side}-${i}`, side, index: i, label: `${side} ${i}` }));

test('orderModes: gradient follows the column gradient', () => {
  const design = modesOf('design', 4);
  assert.deepEqual(orderModes(design, 4, 'gradient', () => ({ total: 0, primary: 0 })).map((m) => m.index), [3, 2, 1, 0]);
  const comp = modesOf('computation', 3);
  assert.deepEqual(orderModes(comp, 3, 'gradient', () => ({ total: 0, primary: 0 })).map((m) => m.index), [0, 1, 2]);
});

test('orderModes: connections puts the busiest mode on top', () => {
  const comp = modesOf('computation', 4);
  const totals = [1, 5, 0, 3];
  const order = orderModes(comp, 4, 'connections', (m) => ({ total: totals[m.index], primary: 0 }));
  assert.deepEqual(order.map((m) => m.index), [1, 3, 0, 2]);
});

test('orderModes: ties go to more primary students, then gradient order', () => {
  const design = modesOf('design', 4); // gradient top-to-bottom: 3, 2, 1, 0
  const c = [
    { total: 4, primary: 1 },
    { total: 4, primary: 2 },
    { total: 2, primary: 1 },
    { total: 2, primary: 1 },
  ];
  const order = orderModes(design, 4, 'connections', (m) => c[m.index]);
  assert.deepEqual(order.map((m) => m.index), [1, 0, 3, 2]);
});

test('sortStudents follows a column sorted by connections', () => {
  const comp = modesOf('computation', 3);
  const totals = [1, 2, 5];
  const order = orderModes(comp, 3, 'connections', (m) => ({ total: totals[m.index], primary: 0 }));
  const pos = new Map(order.map((m, i) => [m.id, i]));
  const st = (label, i) => ({ id: label, label, design: [], computation: [{ mode: comp[i], rank: 1 }] });
  const students = [st('a', 0), st('b', 1), st('c', 2)];
  const sorted = sortStudents(students, 'computation', (m) => pos.get(m.id));
  assert.deepEqual(sorted.map((s) => s.label), ['c', 'b', 'a']);
});

test('card that fits neither side never covers its pill, and says so', () => {
  const pill = pillAt(400);
  const p = cardPosition({ pill, corridor, bounds, width: 360, height: 600 });
  assert.equal(p.fits, false);
  assert.ok(p.y >= pill.bottom || p.y + 600 <= pill.top, `card ${p.y}..${p.y + 600} covers pill ${pill.top}..${pill.bottom}`);
});

test('a card that fits reports fits', () => {
  assert.equal(cardPosition({ pill: pillAt(400), corridor, bounds, width: 360, height: 90 }).fits, true);
  assert.equal(cardPosition({ pill: pillAt(840), corridor, bounds, width: 360, height: 90 }).fits, true);
});

// ---- long project titles ------------------------------------------------------

import { wrapTitle, TITLE_WRAP_CHARS } from '../src/layout.js';

test('short titles stay on one line', () => {
  assert.deepEqual(wrapTitle('Grow in the Glow'), ['Grow in the Glow']);
  assert.deepEqual(wrapTitle(''), ['']);
});

test('long titles break after a colon when both lines fit', () => {
  assert.deepEqual(wrapTitle('Pocket Protocol: Urban Sitting'), ['Pocket Protocol:', 'Urban Sitting']);
  assert.deepEqual(wrapTitle('STROLLANE · NYC: Find Your Kind of Walk'), ['STROLLANE · NYC:', 'Find Your Kind of Walk']);
});

test('otherwise the most balanced break', () => {
  assert.deepEqual(wrapTitle('KITKIT: Spatially Adaptive Cat Furniture'), ['KITKIT: Spatially', 'Adaptive Cat Furniture']);
  const [a, b] = wrapTitle('Drawing Intelligence: Sketching as a Computational Language');
  assert.ok(Math.abs(a.length - b.length) <= 4);
  assert.ok(a.length <= TITLE_WRAP_CHARS + 3 && b.length <= TITLE_WRAP_CHARS + 3);
});

test('wrapped geometry: taller rows and every line inside the taller pill', () => {
  const g = geometry(25, [9, 11], 'page', { wrap: true });
  assert.ok(g.rowH >= g.studentWrapPillH + 4, 'room between neighbouring wrapped pills');
  assert.ok(g.studentWrapTitleY[0] < g.studentWrapTitleY[1] && g.studentWrapTitleY[1] < g.studentWrapNameY);
  assert.ok(g.studentWrapNameY < g.studentWrapPillH);
  assert.equal(geometry(25, [9, 11], 'present', { wrap: true }).studentWrapPillH, null);
});

test('label floors: presentation stays at or above the spec minimums at 1280x720', () => {
  const g = geometry(25, [9, 11], 'present');
  // the SVG renders at about 0.785px per unit at 1280x720 (presentation design note)
  assert.ok(g.studentLabelMin * 0.785 >= 11, 'long project titles at least 11px');
  assert.ok(g.modeLabelMin * 0.785 >= 15, 'mode labels at least 15px');
});
