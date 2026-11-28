import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/data.js';
import { sortStudents, visualIndex } from '../src/layout.js';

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
  assert.equal(top(computationModes), 'Analog');
  assert.equal(bottom(computationModes), 'Sensing');
});

test('sort by design groups students by rank-1 design mode in column order', () => {
  const { students } = normalize([
    row('a', ['Problem-solving'], ['Sensing']),
    row('b', ['Critique'], ['Analog']),
    row('c', ['Participatory'], ['Mapping']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['b', 'c', 'a']);
});

test('sort by computation groups students by rank-1 computation mode in column order', () => {
  const { students } = normalize([
    row('a', ['Problem-solving'], ['Sensing']),
    row('b', ['Critique'], ['Analog']),
    row('c', ['Participatory'], ['Mapping']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'computation', 10)), ['b', 'c', 'a']);
});

test('tie-break: secondary mode toward questioning sorts higher', () => {
  const { students } = normalize([
    row('plain', ['Enabling'], ['Analog']),
    row('leans-critique', ['Enabling', 'Critique'], ['Analog']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['leans-critique', 'plain']);
});

test('final tie-break is natural label order', () => {
  const { students } = normalize([
    row('student 10', ['Enabling'], ['Analog']),
    row('student 2', ['Enabling'], ['Analog']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['student 2', 'student 10']);
});

test('students with no mode on the side sort last', () => {
  const { students } = normalize([
    row('none', [], ['Analog']),
    row('pslv', ['Problem-solving'], ['Analog']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['pslv', 'none']);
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
  assert.deepEqual(g.students, { x: 640, w: 280 });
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
    withTitle('student 24', 'Permit Pilot', ['Enabling'], ['Automating']),
    withTitle('student 5', 'Listening Stoops', ['Enabling'], ['Sensing']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['Listening Stoops', 'Permit Pilot']);
});

test('a student without a title is ordered by name among titles', () => {
  const { students } = normalize([
    withTitle('student 1', 'Zebra Crossings', ['Enabling'], ['Analog']),
    withTitle('Maya', '', ['Enabling'], ['Analog']),
    withTitle('student 2', 'Alley Light', ['Enabling'], ['Analog']),
  ]);
  assert.deepEqual(labels(sortStudents(students, 'design', 9)), ['Alley Light', 'Maya', 'Zebra Crossings']);
});
