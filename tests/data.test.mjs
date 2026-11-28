import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DESIGN_MODES, COMPUTATION_MODES, normalize } from '../src/data.js';

const row = (student, d = [], c = []) => ({
  student,
  'design mode 1': d[0] ?? '',
  'design mode 2': d[1] ?? '',
  'design mode 3': d[2] ?? '',
  'computation mode 1': c[0] ?? '',
  'computation mode 2': c[1] ?? '',
  'computation mode 3': c[2] ?? '',
});

// Small CSV parser: double-quoted fields may contain commas, newlines and
// "" for a literal quote (what d3.csv accepts in the browser).
function parseCsv(text) {
  const records = [];
  let record = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      record.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      record.push(field);
      records.push(record);
      record = [];
      field = '';
    } else field += ch;
  }
  if (field !== '' || record.length) {
    record.push(field);
    records.push(record);
  }
  const [header, ...rows] = records;
  return rows.map((cells) => Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ''])));
}

test('design modes are ordered resolving -> questioning', () => {
  assert.deepEqual(DESIGN_MODES, [
    'Problem-solving',
    'Enabling',
    'Informational / educational',
    'Investigative / evidentiary',
    'Participatory',
    'Experiential / poetic',
    'Advocacy / activist',
    'Speculation',
    'Critique',
  ]);
});

test('computation modes are ordered direct -> ambient', () => {
  assert.deepEqual(COMPUTATION_MODES, [
    'Analog',
    'Tool-making',
    'Fabricating',
    'Mapping',
    'Simulating',
    'Generating',
    'Automating',
    'Archiving',
    'Networking',
    'Sensing',
  ]);
});

test('all modes are present even when unused', () => {
  const data = normalize([row('a', ['Enabling'], ['Mapping'])]);
  assert.equal(data.designModes.length, 9);
  assert.equal(data.computationModes.length, 10);
});

test('single mode per side', () => {
  const { students, links, warnings } = normalize([row('a', ['Enabling'], ['Mapping'])]);
  assert.equal(students.length, 1);
  assert.deepEqual(students[0].design.map((e) => [e.mode.label, e.rank]), [['Enabling', 1]]);
  assert.deepEqual(students[0].computation.map((e) => [e.mode.label, e.rank]), [['Mapping', 1]]);
  assert.equal(links.length, 2);
  assert.equal(warnings.length, 0);
});

test('three ranked modes on a side', () => {
  const { students } = normalize([row('a', ['Enabling'], ['Analog', 'Generating', 'Simulating'])]);
  assert.deepEqual(
    students[0].computation.map((e) => [e.mode.label, e.rank]),
    [['Analog', 1], ['Generating', 2], ['Simulating', 3]],
  );
});

test('surrounding whitespace is trimmed', () => {
  const { students, warnings } = normalize([row(' a ', [' Enabling'], [' Mapping '])]);
  assert.equal(students[0].label, 'a');
  assert.equal(students[0].computation[0].mode.label, 'Mapping');
  assert.equal(warnings.length, 0);
});

test('unknown mode is reported and skipped, other modes kept', () => {
  const { students, warnings } = normalize([row('student 9', ['Critique'], ['Sensing', 'Mappping'])]);
  assert.deepEqual(warnings, [
    { student: 'student 9', column: 'computation mode 2', value: 'Mappping', kind: 'unknown' },
  ]);
  assert.deepEqual(students[0].computation.map((e) => e.mode.label), ['Sensing']);
  assert.deepEqual(students[0].design.map((e) => e.mode.label), ['Critique']);
});

test('duplicate mode keeps the highest rank and is reported', () => {
  const { students, links, warnings } = normalize([
    row('a', ['Enabling', 'Critique', 'Enabling'], ['Mapping']),
  ]);
  assert.deepEqual(students[0].design.map((e) => [e.mode.label, e.rank]), [['Enabling', 1], ['Critique', 2]]);
  assert.equal(links.filter((l) => l.mode.label === 'Enabling').length, 1);
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0].kind, 'duplicate');
  assert.equal(warnings[0].column, 'design mode 3');
});

test('blank rows are ignored', () => {
  const { students } = normalize([row('a', ['Enabling'], ['Mapping']), row(''), {}]);
  assert.equal(students.length, 1);
});

test('real dataset: 25 students, 97 links, no warnings', () => {
  const text = readFileSync(new URL('../data/students.csv', import.meta.url), 'utf8');
  const { students, links, warnings } = normalize(parseCsv(text));
  assert.equal(students.length, 25);
  assert.equal(links.length, 97);
  assert.deepEqual(warnings, []);
  assert.equal(links.filter((l) => l.rank === 1).length, 50);
});

// ---- project title and brief ----------------------------------------------------

const realData = () =>
  normalize(parseCsv(readFileSync(new URL('../data/students.csv', import.meta.url), 'utf8')));

test('real dataset: name, project title and brief are read', () => {
  const s = realData().students.find((x) => x.name === 'student 7');
  assert.equal(s.title, 'Shadow Zoning');
  assert.equal(s.label, 'Shadow Zoning');
  assert.equal(s.brief, 'A generative tool that teaches planners how future towers will steal light from existing parks.');
});

test('title and brief are trimmed; label falls back to the name', () => {
  const { students } = normalize([
    { ...row('a', ['Enabling'], ['Mapping']), 'project title': '  Heat Ledger ', 'project brief': ' Maps. ' },
    { ...row('b', ['Enabling'], ['Mapping']), 'project title': '', 'project brief': '' },
  ]);
  assert.deepEqual([students[0].name, students[0].title, students[0].brief, students[0].label], ['a', 'Heat Ledger', 'Maps.', 'Heat Ledger']);
  assert.deepEqual([students[1].name, students[1].title, students[1].brief, students[1].label], ['b', '', '', 'b']);
});

test('older CSV without project columns still loads, with no warnings', () => {
  const csv = 'student,design mode 1,design mode 2,design mode 3,computation mode 1,computation mode 2,computation mode 3\nstudent 1,Enabling,,,Analog,,\n';
  const { students, warnings } = normalize(parseCsv(csv));
  assert.equal(students.length, 1);
  assert.deepEqual([students[0].title, students[0].brief, students[0].label], ['', '', 'student 1']);
  assert.deepEqual(warnings, []);
});

test('a quoted brief may contain commas; the mode columns after it are still read', () => {
  const csv =
    'student,project title,project brief,design mode 1,design mode 2,design mode 3,computation mode 1,computation mode 2,computation mode 3\n' +
    'student 1,Block Notes,"Maps, stories and sensors for one ""block"".",Enabling,,,Mapping,Sensing,\n';
  const { students, warnings } = normalize(parseCsv(csv));
  assert.equal(students[0].brief, 'Maps, stories and sensors for one "block".');
  assert.deepEqual(students[0].design.map((e) => e.mode.label), ['Enabling']);
  assert.deepEqual(students[0].computation.map((e) => e.mode.label), ['Mapping', 'Sensing']);
  assert.deepEqual(warnings, []);
});

test('warnings name the student, not the project title', () => {
  const { warnings } = normalize([{ ...row('student 9', ['Critik'], ['Sensing']), 'project title': 'Unbuilt Promises' }]);
  assert.equal(warnings[0].student, 'student 9');
});
