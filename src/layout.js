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

/** Titles longer than this wrap onto two lines on the page. */
export const TITLE_WRAP_CHARS = 28;

/**
 * Split a long project title into two lines. A break right after a colon
 * wins when both lines then fit `max`; otherwise the most balanced break.
 * Never breaks next to a middle dot. Short titles (and titles with no space)
 * stay on one line.
 * @returns {string[]} one or two lines
 */
export function wrapTitle(title, max = TITLE_WRAP_CHARS) {
  if (!title || title.length <= max) return [title];
  let best = null;
  for (let i = 0; i < title.length; i++) {
    if (title[i] !== ' ') continue;
    const a = title.slice(0, i).trimEnd();
    const b = title.slice(i + 1).trimStart();
    if (!a || !b || a.endsWith('·') || b.startsWith('·')) continue; // keep "STROLLANE · NYC" together
    const longest = Math.max(a.length, b.length);
    const score = a.endsWith(':') && longest <= max ? -1 : longest;
    if (!best || score < best.score) best = { score, lines: [a, b] };
  }
  return best ? best.lines : [title];
}

/**
 * Fixed geometry for the SVG, in viewBox units.
 * `variant` is 'page' (the normal, near-square view) or 'present' (a wide
 * layout that fits a 16:9 projector screen below the presentation strip).
 * `wrap` (page only) makes room for pills whose title runs onto two lines.
 */
export function geometry(studentCount, modeCounts, variant = 'page', { wrap = false } = {}) {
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
      students: { x: 600, w: 360 },
      computation: { x: 1190, w: 340 },
      modePillH: 54,
      studentPillH: 23,
      studentWrapPillH: null, // titles never wrap in presentation mode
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
      // labels that don't fit shrink to these sizes (15px and 11px on a
      // 1280x720 screen, about 0.785px per unit), then are cut with an ellipsis
      modeLabelMin: 19.2,
      studentLabelMin: 14.1,
      studentPad: 12, // clears the rounded pill ends
      // presentation pills show the project title only
      studentTitleY: null,
      studentNameY: null,
    };
  }
  const width = 1000;
  const top = 96;
  const rowH = wrap ? 50 : 40;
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
    modeLabelMin: 11.5,
    studentLabelMin: 10.5,
    studentPad: 14,
    studentTitleY: 15,
    studentNameY: 28,
    // taller pill for a title on two lines, then the name
    studentWrapPillH: 46,
    studentWrapTitleY: [15, 28],
    studentWrapNameY: 40,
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
 * Where to put the brief card, in screen pixels. It is centred under the pill,
 * or above it when there is no room below, and kept inside the corridor
 * between the two mode columns, so it never covers a mode pill. It never
 * covers its own pill either: when the card fits neither below nor above
 * inside `bounds`, it goes on the side with more room and runs past the
 * bounds, and `fits` is false so the caller can try a smaller card.
 * Rects are {left, right, top, bottom}. Returns {x, y, fits}.
 */
export function cardPosition({ pill, corridor, bounds, width, height, gap = 8, edge = 8 }) {
  const minX = Math.max(corridor.left, bounds.left) + edge;
  const maxX = Math.min(corridor.right, bounds.right) - edge - width;
  const centre = (pill.left + pill.right) / 2;
  const x = Math.max(minX, Math.min(centre - width / 2, maxX));

  const minY = bounds.top + edge;
  const maxY = bounds.bottom - edge - height;
  const below = pill.bottom + gap; // card top when below the pill
  const above = pill.top - gap - height; // card top when above the pill
  if (below <= maxY) return { x, y: Math.max(minY, below), fits: true };
  if (above >= minY) return { x, y: Math.min(maxY, above), fits: true };
  const roomBelow = bounds.bottom - edge - below;
  const roomAbove = pill.top - gap - minY;
  return { x, y: roomBelow >= roomAbove ? below : above, fits: false };
}
