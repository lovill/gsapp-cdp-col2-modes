// Data layer: canonical mode lists and CSV row normalisation.
// Pure module (no D3) so it can be tested with `node --test`.

/** Modes of design, ordered from resolving to questioning. */
export const DESIGN_MODES = [
  'Problem-solving',
  'Infrastructural / tool-making',
  'Informational / educational',
  'Investigative / evidentiary',
  'Participatory',
  'Experiential / poetic',
  'Advocacy / activist',
  'Speculative',
  'Critique',
];

/** Modes of computation, ordered from direct to ambient. */
export const COMPUTATION_MODES = [
  'Low-tech / analog computation',
  'Tool-making / automating',
  'Fabricating / materialising',
  'Mapping / analysing',
  'Data analysis',
  'Data visualization',
  'Simulating / world-building',
  'Generating / predicting',
  'Archiving / recording',
  'Networking / platforming',
  'Sensing / capturing',
];

export const SIDES = ['design', 'computation'];
export const MAX_RANK = 3;

const LISTS = { design: DESIGN_MODES, computation: COMPUTATION_MODES };

const clean = (v) => (v == null ? '' : String(v).trim());

/**
 * Turn parsed CSV rows (objects keyed by header) into the view's data model.
 * @param {Array<Record<string, string>>} rows
 * @returns {{designModes, computationModes, students, links, warnings}}
 */
export function normalize(rows) {
  const modes = {};
  const lookup = {};
  for (const side of SIDES) {
    modes[side] = LISTS[side].map((label, index) => ({
      id: `${side}:${label}`,
      label,
      side,
      index,
    }));
    lookup[side] = new Map(modes[side].map((m) => [m.label, m]));
  }

  const students = [];
  const links = [];
  const warnings = [];

  rows.forEach((row, i) => {
    const values = Object.values(row).map(clean);
    if (values.every((v) => v === '')) return; // blank line

    // `name` is the student; `label` is the main visible identity (the project
    // title, or the name when there is no title).
    const name = clean(row.student) || `row ${i + 2}`;
    const title = clean(row['project title']);
    const brief = clean(row['project brief']);
    const student = {
      id: `student-${students.length}`,
      name,
      title,
      brief,
      label: title || name,
      design: [],
      computation: [],
    };
    const label = name; // warnings point at the CSV row by its student column

    for (const side of SIDES) {
      const seen = new Set();
      for (let rank = 1; rank <= MAX_RANK; rank++) {
        const column = `${side} mode ${rank}`;
        const value = clean(row[column]);
        if (!value) continue;
        const mode = lookup[side].get(value);
        if (!mode) {
          warnings.push({ student: label, column, value, kind: 'unknown' });
          continue;
        }
        if (seen.has(mode.id)) {
          warnings.push({ student: label, column, value, kind: 'duplicate' });
          continue;
        }
        seen.add(mode.id);
        student[side].push({ mode, rank });
        links.push({ id: `${student.id}|${mode.id}`, student, mode, side, rank });
      }
    }
    students.push(student);
  });

  return {
    designModes: modes.design,
    computationModes: modes.computation,
    students,
    links,
    warnings,
  };
}
