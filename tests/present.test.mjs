import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/data.js';
import { shortcutFor, nextCycleIndex, cycleCaption, timings, DWELL_MS, REST_MS } from '../src/present.js';

const key = (k, extra = {}) => ({ key: k, ctrlKey: false, altKey: false, metaKey: false, target: { tagName: 'BODY' }, ...extra });

// ---- shortcuts ----------------------------------------------------------------

test('1, 2, 3 set the rank filter', () => {
  assert.deepEqual(shortcutFor(key('1')), { type: 'rank', value: 1 });
  assert.deepEqual(shortcutFor(key('2')), { type: 'rank', value: 2 });
  assert.deepEqual(shortcutFor(key('3')), { type: 'rank', value: 3 });
});

test('D and C sort, in either case', () => {
  for (const k of ['d', 'D']) assert.deepEqual(shortcutFor(key(k)), { type: 'sort', value: 'design' });
  for (const k of ['c', 'C']) assert.deepEqual(shortcutFor(key(k)), { type: 'sort', value: 'computation' });
});

test('A toggles the cycle and Escape exits', () => {
  assert.deepEqual(shortcutFor(key('a')), { type: 'cycle' });
  assert.deepEqual(shortcutFor(key('A')), { type: 'cycle' });
  assert.deepEqual(shortcutFor(key('Escape')), { type: 'exit' });
});

test('keys with Ctrl, Alt or Meta are left to the browser', () => {
  for (const mod of ['ctrlKey', 'altKey', 'metaKey']) {
    assert.equal(shortcutFor(key('1', { [mod]: true })), null, mod);
    assert.equal(shortcutFor(key('c', { [mod]: true })), null, mod);
  }
});

test('typing in a form field is never a shortcut', () => {
  for (const tagName of ['INPUT', 'TEXTAREA', 'SELECT']) {
    assert.equal(shortcutFor(key('1', { target: { tagName } })), null, tagName);
  }
  assert.equal(shortcutFor(key('d', { target: { tagName: 'DIV', isContentEditable: true } })), null);
});

test('other keys do nothing', () => {
  for (const k of ['4', 'x', ' ', 'Enter', 'ArrowDown']) assert.equal(shortcutFor(key(k)), null, k);
});

// ---- cycle --------------------------------------------------------------------

test('cycle index starts at 0, advances and wraps', () => {
  assert.equal(nextCycleIndex(-1, 25), 0);
  assert.equal(nextCycleIndex(0, 25), 1);
  assert.equal(nextCycleIndex(24, 25), 0);
  assert.equal(nextCycleIndex(-1, 0), -1);
});

// Caption: "project title · student name", or just the name without a title.
const student = (name, title) =>
  normalize([{ student: name, 'project title': title, 'design mode 1': 'Problem-solving', 'computation mode 1': 'Networking / platforming' }])
    .students[0];

test('caption is the project title and the student name', () => {
  assert.equal(cycleCaption(student('student 10', 'Routes of Least Resistance')), 'Routes of Least Resistance · student 10');
});

test('caption without a title is the name alone', () => {
  assert.equal(cycleCaption(student('student 10', '')), 'student 10');
});

test('dwell defaults to 5s and the full-map rest to 10s; both shorten for rehearsing', () => {
  assert.deepEqual(timings(''), { dwell: DWELL_MS, rest: REST_MS });
  assert.equal(DWELL_MS, 5_000);
  assert.equal(REST_MS, 10_000);
  assert.deepEqual(timings('?dwell=1'), { dwell: 1000, rest: 2000 });
  assert.deepEqual(timings('?idle=3'), { dwell: DWELL_MS, rest: REST_MS });
  assert.deepEqual(timings('?dwell=-2'), { dwell: DWELL_MS, rest: REST_MS });
});
