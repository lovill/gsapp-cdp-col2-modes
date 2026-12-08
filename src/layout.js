// Layout: column order, student sort and geometry. Pure module (no D3).

const RANK_WEIGHT = { 1: 3, 2: 2, 3: 1 };

/**
 * Top-to-bottom position of a mode in its column.
 * Design runs questioning (top) -> resolving (bottom), so its canonical
 * resolving -> questioning order is reversed. Computation runs direct (top)
 * -> ambient (bottom), same as its canonical order.
 */
export function visualIndex(mode, total) {
  return mode.side === 'design' ? total - 1 - mode.index : mode.index;
}

/**
 * Top-to-bottom order of one mode column. 'gradient' follows the column's
 * gradient (visualIndex); 'connections' puts the mode with the most students
 * under the current filter first, then more primary students, then gradient.
 * `counts(mode)` returns { total, primary }.
 */
export function orderModes(modes, total, mode, counts) {
  const grad = (m) => visualIndex(m, total);
  if (mode !== 'connections') return [...modes].sort((a, b) => grad(a) - grad(b));
  const c = new Map(modes.map((m) => [m, counts(m)]));
  return [...modes].sort(
    (a, b) =>
      c.get(b).total - c.get(a).total || c.get(b).primary - c.get(a).primary || grad(a) - grad(b),
  );
}

/**
 * Order students by their rank-1 mode on `side` (following the column's
 * current top-to-bottom order, given by `position(mode)`), then by the
 * rank-weighted mean position of all their modes on that side, then by
 * label. Students with no mode on that side go last.
 */
export function sortStudents(students, side, position) {
  const key = (s) => {
    const entries = s[side];
    if (!entries.length) return [Infinity, Infinity];
    const primary = entries.find((e) => e.rank === 1) ?? entries[0];
    let sum = 0;
    let weight = 0;
    for (const e of entries) {
      const w = RANK_WEIGHT[e.rank] ?? 1;
      sum += w * position(e.mode);
      weight += w;
    }
    return [position(primary.mode), sum / weight];
  };
  const keys = new Map(students.map((s) => [s, key(s)]));
  const collator = new Intl.Collator(undefined, { numeric: true });
  return [...students].sort((a, b) => {
    const [a0, a1] = keys.get(a);
    const [b0, b1] = keys.get(b);
    if (a0 !== b0) return a0 - b0;
    if (a1 !== b1) return a1 - b1;
    return collator.compare(a.label, b.label);
  });
}

/**
 * Fixed geometry for the SVG, in viewBox units.
 * `variant` is 'page' (the normal, near-square view) or 'present' (a wide
 * layout that fits a 16:9 projector screen below the presentation strip).
 */
export function geometry(studentCount, modeCounts, variant = 'page') {
  if (variant === 'present') {
    const top = 110;
    const bodyHeight = 640;
    return {
      variant,
      width: 1560,
      top,
      bodyHeight,
      totalHeight: top + bodyHeight + 50,
      rowH: bodyHeight / Math.max(1, studentCount),
      design: { x: 30, w: 340 },
      students: { x: 640, w: 280 },
      computation: { x: 1190, w: 340 },
      modePillH: 54,
      studentPillH: 23,
      // text placement inside pills and around columns
      titleY: 40,
      endY: 82,
      endBelow: 40,
      modePad: 22,
      modeLabelY: 25,
      // usage bar under the label; the total sits to its right, centred on it
      modeBarX: 22,
      modeBarY: 35,
      modeBarH: 12,
      modeBarW: 260,
      modeCountY: 46,
      studentLabelY: 17,
      // presentation pills show the project title only
      studentTitleY: null,
      studentNameY: null,
    };
  }
  const width = 1000;
  const top = 96;
  const rowH = 40;
  const minModeStep = 60;
  const height = Math.max(studentCount * rowH, Math.max(...modeCounts) * minModeStep);
  return {
    variant: 'page',
    width,
    top,
    bodyHeight: height,
    totalHeight: top + height + 48,
    rowH,
    design: { x: 30, w: 200 },
    students: { x: 395, w: 210 },
    computation: { x: 770, w: 200 },
    modePillH: 46,
    studentPillH: 34,
    titleY: 30,
    endY: 56,
    endBelow: 32,
    modePad: 18,
    modeLabelY: 19,
    // usage bar under the label; the total sits to its right, centred on it
    modeBarX: 18,
    modeBarY: 29,
    modeBarH: 8,
    modeBarW: 136,
    modeCountY: 37,
    // two-line pill: project title, then the student's name; a pill with
    // one line centres it at studentLabelY
    studentLabelY: 21.5,
    studentTitleY: 15,
    studentNameY: 28,
  };
}

/** y centre of the i-th of n items spread evenly over the body height. */
export function spreadY(i, n, g) {
  const step = g.bodyHeight / n;
  return g.top + step * (i + 0.5);
}

/** Horizontal cubic Bezier between two points. */
export function threadPath(x0, y0, x1, y1) {
  const mx = (x0 + x1) / 2;
  return `M${x0},${y0}C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
}

/**
 * Widths of a mode's usage bar: `totalW` for every student under the filter,
 * `primaryW` for those with the mode at rank 1, on a track of `trackW` that
 * the busiest mode (across both columns) fills. Both are 0 when nothing is
 * connected.
 */
export function barSegments(total, primary, busiest, trackW) {
  if (!(busiest > 0)) return { totalW: 0, primaryW: 0 };
  const share = (n) => (Math.max(0, Math.min(n, busiest)) / busiest) * trackW;
  return { totalW: share(total), primaryW: share(Math.min(primary, total)) };
}

/**
 * Where to put the brief card, in screen pixels. It is centred under the pill
 * (or above it when there is no room below), kept inside the corridor between
 * the two mode columns and inside `bounds`, so it never covers a mode pill.
 * Rects are {left, right, top, bottom}. Returns {x, y}.
 */
export function cardPosition({ pill, corridor, bounds, width, height, gap = 8, edge = 8 }) {
  const minX = Math.max(corridor.left, bounds.left) + edge;
  const maxX = Math.min(corridor.right, bounds.right) - edge - width;
  const centre = (pill.left + pill.right) / 2;
  const x = Math.max(minX, Math.min(centre - width / 2, maxX));

  const minY = bounds.top + edge;
  const maxY = bounds.bottom - edge - height;
  let y = pill.bottom + gap;
  if (y > maxY) y = pill.top - gap - height;
  y = Math.max(minY, Math.min(y, maxY));
  return { x, y };
}
