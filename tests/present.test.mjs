import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/data.js';
import { shortcutFor, nextCycleIndex, cycleCaption, timings, IDLE_MS, DWELL_MS } from '../src/present.js';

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
  normalize([{ student: name, 'project title': title, 'design mode 1': 'Problem-solving', 'computation mode 1': 'Networking' }])
    .students[0];

test('caption is the project title and the student name', () => {
  assert.equal(cycleCaption(student('student 10', 'Routes of Least Resistance')), 'Routes of Least Resistance · student 10');
});

test('caption without a title is the name alone', () => {
  assert.equal(cycleCaption(student('student 10', '')), 'student 10');
});

test('idle and dwell default to 30s and 5s, and can be shortened for testing', () => {
  assert.deepEqual(timings(''), { idle: IDLE_MS, dwell: DWELL_MS });
  assert.equal(IDLE_MS, 30_000);
  assert.equal(DWELL_MS, 5_000);
  assert.deepEqual(timings('?idle=3&dwell=1'), { idle: 3000, dwell: 1000 });
  assert.deepEqual(timings('?idle=abc&dwell=-2'), { idle: IDLE_MS, dwell: DWELL_MS });
});
