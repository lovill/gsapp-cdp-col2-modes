// SVG rendering, transitions and highlighting for the connected view.
import { geometry, sortStudents, spreadY, threadPath, visualIndex } from './layout.js';

const RANK_WIDTH = { 1: 2.5, 2: 1.25, 3: 0.6 };
const SORT_MS = 600;
const FILTER_MS = 200;
const SIDE_NAME = { design: 'mode of design', computation: 'mode of computation' };

/** "Shadow Zoning, student 7. <brief> Design: … Computation: …" (empty parts left out). */
function studentAriaLabel(s) {
  const list = (side) => s[side].map((e) => `${e.mode.label} (rank ${e.rank})`).join(', ') || 'none';
  const who = s.title ? `${s.title}, ${s.name}.` : `${s.name}.`;
  const brief = s.brief ? ` ${s.brief}` : '';
  return `${who}${brief} Design: ${list('design')}. Computation: ${list('computation')}.`;
}

/** "Impossible Gardens · student 1", or just the name without a title. */
export function studentTitleAndName(s) {
  return s.title ? `${s.title} · ${s.name}` : s.name;
}

/** Transition length, or 0 when the user prefers reduced motion. */
function ms(duration) {
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return reduce ? 0 : duration;
}

/**
 * Build the view inside `container`.
 * @param {object} [options]
 * @param {object} [options.geometry]  from layout.geometry(); defaults to the page layout
 * @param {'design'|'computation'} [options.sort]
 * @param {number} [options.maxRank]
 * @param {boolean} [options.pinOnClick]  mouse clicks pin a highlight, as touch taps do
 * @param {(pinned: boolean) => void} [options.onPinChange]
 * @param {HTMLElement} [options.card]  element that shows a highlighted student's project brief
 * @returns {{ setSort, setRankFilter, highlightStudent, studentOrder, isPinned, state, destroy }}
 */
export function createView(d3, container, data, tooltip, options = {}) {
  const { designModes, computationModes, students, links } = data;
  const modesBySide = { design: designModes, computation: computationModes };
  const allModes = [...designModes, ...computationModes];
  const g = options.geometry ?? geometry(students.length, [designModes.length, computationModes.length]);
  const pinOnClick = !!options.pinOnClick;
  const card = options.card ?? null;

  const state = { sort: options.sort ?? 'design', maxRank: options.maxRank ?? 3, pinned: null };

  // ---- positions -----------------------------------------------------------
  const modeY = new Map(
    allModes.map((m) => {
      const n = modesBySide[m.side].length;
      return [m.id, spreadY(visualIndex(m, n), n, g)];
    }),
  );
  let studentY = orderStudents(state.sort);

  function orderStudents(side) {
    const ordered = sortStudents(students, side, modesBySide[side].length);
    return new Map(ordered.map((s, i) => [s.id, spreadY(i, ordered.length, g)]));
  }

  function linkPath(l, sy) {
    if (l.side === 'design') {
      return threadPath(g.design.x + g.design.w, modeY.get(l.mode.id), g.students.x, sy);
    }
    return threadPath(g.students.x + g.students.w, sy, g.computation.x, modeY.get(l.mode.id));
  }

  // ---- svg skeleton --------------------------------------------------------
  const svg = d3
    .select(container)
    .append('svg')
    .attr('class', 'viz')
    .attr('viewBox', `0 0 ${g.width} ${g.totalHeight}`)
    .attr('role', 'img')
    .attr('aria-label', 'Students connected to their modes of design and modes of computation');

  const bottom = g.top + g.bodyHeight;
  const headers = [
    { x: g.design.x + g.design.w / 2, title: 'Modes of design', topEnd: 'questioning', bottomEnd: 'resolving' },
    { x: g.students.x + g.students.w / 2, title: 'Students' },
    { x: g.computation.x + g.computation.w / 2, title: 'Modes of computation', topEnd: 'direct', bottomEnd: 'ambient' },
  ];
  const head = svg.append('g').attr('class', 'headers');
  for (const h of headers) {
    head.append('text').attr('class', 'col-title').attr('x', h.x).attr('y', g.titleY).text(h.title);
    if (h.topEnd) {
      head.append('text').attr('class', 'col-end').attr('x', h.x).attr('y', g.endY).text(`↑ ${h.topEnd}`);
      head.append('text').attr('class', 'col-end').attr('x', h.x).attr('y', bottom + g.endBelow).text(`↓ ${h.bottomEnd}`);
    }
  }

  const linkLayer = svg.append('g').attr('class', 'links');
  const modeLayer = svg.append('g').attr('class', 'modes');
  const studentLayer = svg.append('g').attr('class', 'students');

  // ---- threads -------------------------------------------------------------
  const linkSel = linkLayer
    .selectAll('g.link')
    .data(links, (l) => l.id)
    .join('g')
    .attr('class', (l) => `link side-${l.side} rank-${l.rank}`);
  linkSel
    .append('path')
    .attr('class', 'thread')
    .attr('stroke-width', (l) => RANK_WIDTH[l.rank]);
  linkSel.append('path').attr('class', 'hit');
  linkSel.selectAll('path').attr('d', (l) => linkPath(l, studentY.get(l.student.id)));

  // ---- mode pills ----------------------------------------------------------
  const pad = g.modePad; // clears the fully rounded pill ends
  const barW = g.design.w - 2 * pad;
  const barMax = Math.max(1, ...allModes.map((m) => links.filter((l) => l.mode === m).length));

  const modeSel = modeLayer
    .selectAll('g.mode')
    .data(
      [...allModes].sort((a, b) => a.side.localeCompare(b.side) || modeY.get(a.id) - modeY.get(b.id)),
      (m) => m.id,
    )
    .join('g')
    .attr('class', (m) => `mode node side-${m.side}`)
    .attr('tabindex', 0)
    .attr('transform', (m) => {
      const col = g[m.side];
      return `translate(${col.x},${modeY.get(m.id) - g.modePillH / 2})`;
    });
  modeSel.append('rect').attr('class', 'pill').attr('width', g.design.w).attr('height', g.modePillH).attr('rx', g.modePillH / 2);
  modeSel.append('text').attr('class', 'mode-label').attr('x', pad).attr('y', g.modeLabelY).text((m) => m.label);
  modeSel.append('rect').attr('class', 'bar-bg').attr('x', pad).attr('y', g.modeBarY).attr('width', barW * 0.55).attr('height', 5).attr('rx', 2);
  modeSel.append('rect').attr('class', 'bar-total').attr('x', pad).attr('y', g.modeBarY).attr('height', 5).attr('rx', 2);
  modeSel.append('rect').attr('class', 'bar-primary').attr('x', pad).attr('y', g.modeBarY).attr('height', 5).attr('rx', 2);
  modeSel.append('text').attr('class', 'mode-count').attr('x', g.design.w - pad).attr('y', g.modeCountY);

  // ---- student pills -------------------------------------------------------
  const studentSel = studentLayer
    .selectAll('g.student')
    .data(students, (s) => s.id)
    .join('g')
    .attr('class', 'student node')
    .attr('tabindex', 0)
    .attr('transform', (s) => `translate(${g.students.x},${studentY.get(s.id) - g.studentPillH / 2})`)
    .attr('aria-label', studentAriaLabel);
  studentSel.append('rect').attr('class', 'pill').attr('width', g.students.w).attr('height', g.studentPillH).attr('rx', g.studentPillH / 2);
  // Page pills: project title over the student's name. Presentation pills
  // (no name line in the geometry) and students without a title: one line.
  const twoLines = (s) => g.studentNameY != null && !!s.title;
  studentSel
    .append('text')
    .attr('class', 'student-label')
    .attr('x', g.students.w / 2)
    .attr('y', (s) => (twoLines(s) ? g.studentTitleY : g.studentLabelY))
    .text((s) => s.label);
  studentSel
    .filter(twoLines)
    .append('text')
    .attr('class', 'student-name')
    .attr('x', g.students.w / 2)
    .attr('y', g.studentNameY)
    .text((s) => s.name);
  studentSel.sort((a, b) => studentY.get(a.id) - studentY.get(b.id)); // tab order follows visual order

  // ---- filter-derived adjacency and counts --------------------------------
  let byStudent;
  let byMode;

  function updateAdjacency() {
    byStudent = new Map(students.map((s) => [s.id, []]));
    byMode = new Map(allModes.map((m) => [m.id, []]));
    for (const l of links) {
      if (l.rank > state.maxRank) continue;
      byStudent.get(l.student.id).push(l);
      byMode.get(l.mode.id).push(l);
    }
  }

  function updateCounts(animate) {
    const t = animate ? d3.transition().duration(ms(FILTER_MS)) : null;
    const counts = (m) => {
      const ls = byMode.get(m.id);
      return { total: ls.length, primary: ls.filter((l) => l.rank === 1).length };
    };
    const scale = (n) => (barW * 0.55 * n) / barMax;
    const total = modeSel.select('.bar-total');
    const primary = modeSel.select('.bar-primary');
    (t ? total.transition(t) : total).attr('width', (m) => scale(counts(m).total));
    (t ? primary.transition(t) : primary).attr('width', (m) => scale(counts(m).primary));
    modeSel.select('.mode-count').text((m) => {
      const c = counts(m);
      return `${c.total} · ${c.primary} primary`;
    });
    modeSel.classed('is-empty', (m) => counts(m).total === 0);
    modeSel.attr('aria-label', (m) => {
      const c = counts(m);
      return `${m.label}, ${SIDE_NAME[m.side]}: ${c.total} students, ${c.primary} as primary.`;
    });
  }

  function updateLinkVisibility(animate) {
    linkSel.classed('is-off', (l) => l.rank > state.maxRank);
    const sel = animate ? linkSel.transition().duration(ms(FILTER_MS)) : linkSel;
    sel.attr('opacity', (l) => (l.rank > state.maxRank ? 0 : 1));
  }

  // ---- highlight -----------------------------------------------------------
  // `cardStudent` is set only for a student highlight; every other highlight,
  // and clearing, hides the brief card.
  function highlight(nodeIds, linkIds, cardStudent = null) {
    svg.classed('has-hot', !!nodeIds);
    modeSel.classed('is-hot', (m) => !!nodeIds?.has(m.id));
    studentSel.classed('is-hot', (s) => !!nodeIds?.has(s.id));
    linkSel.classed('is-hot', (l) => !!linkIds?.has(l.id));
    showCard(cardStudent);
  }
  const clear = () => highlight(null, null);

  function forStudent(s) {
    const ls = byStudent.get(s.id);
    return [new Set([s.id, ...ls.map((l) => l.mode.id)]), new Set(ls.map((l) => l.id)), s];
  }

  // ---- brief card ------------------------------------------------------------
  const CARD_GAP = 12;
  const EDGE = 8;
  let cardStudent = null;

  function showCard(s) {
    cardStudent = s?.brief ? s : null;
    if (!card) return;
    if (!cardStudent) {
      card.hidden = true;
      return;
    }
    card.textContent = cardStudent.brief;
    card.hidden = false;
    placeCard();
  }

  // Next to the pill (right, or left if there's no room), vertically centred on
  // it, and kept inside the visible part of the chart.
  function placeCard() {
    if (!card || !cardStudent) return;
    const pill = studentSel.filter((d) => d === cardStudent).select('.pill').node();
    if (!pill) return;
    const p = pill.getBoundingClientRect();
    const c = container.getBoundingClientRect();
    const minX = Math.max(c.left, 0) + EDGE;
    const maxX = Math.min(c.right, window.innerWidth) - EDGE;
    const minY = Math.max(c.top, 0) + EDGE;
    const maxY = Math.min(c.bottom, window.innerHeight) - EDGE;
    const w = card.offsetWidth;
    const h = card.offsetHeight;
    let x = p.right + CARD_GAP;
    if (x + w > maxX) x = p.left - CARD_GAP - w;
    x = Math.max(minX, Math.min(x, maxX - w));
    let y = p.top + p.height / 2 - h / 2;
    y = Math.max(minY, Math.min(y, maxY - h));
    card.style.left = `${x}px`;
    card.style.top = `${y}px`;
  }
  const onViewportChange = () => placeCard();
  window.addEventListener('scroll', onViewportChange, { passive: true });
  window.addEventListener('resize', onViewportChange);

  function forMode(m) {
    const direct = byMode.get(m.id);
    const nodes = new Set([m.id]);
    const ids = new Set();
    for (const l of direct) {
      nodes.add(l.student.id);
      ids.add(l.id);
      for (const far of byStudent.get(l.student.id)) {
        if (far.side === m.side) continue;
        nodes.add(far.mode.id);
        ids.add(far.id);
      }
    }
    return [nodes, ids];
  }

  function forLink(l) {
    return [new Set([l.student.id, l.mode.id]), new Set([l.id])];
  }

  function showTooltip(event, l) {
    tooltip.textContent = `${studentTitleAndName(l.student)} · ${l.mode.label} · rank ${l.rank}`;
    tooltip.hidden = false;
    const pad = 12;
    tooltip.style.left = `${event.clientX + pad}px`;
    tooltip.style.top = `${event.clientY + pad}px`;
  }
  const hideTooltip = () => {
    tooltip.hidden = true;
  };

  function setPinned(d) {
    const was = !!state.pinned;
    state.pinned = d;
    if (was !== !!d) options.onPinChange?.(!!d);
  }

  // Touch taps always pin; mouse and pen clicks pin only with `pinOnClick`.
  const pins = (e) => e.pointerType === 'touch' || pinOnClick;

  function bind(sel, compute, onShow) {
    sel
      .on('pointerenter', (e, d) => {
        if (e.pointerType === 'touch' || state.pinned) return;
        highlight(...compute(d));
        onShow?.(e, d);
      })
      .on('pointermove', (e, d) => {
        if (e.pointerType === 'touch' || state.pinned) return;
        onShow?.(e, d);
      })
      .on('pointerleave', (e) => {
        if (e.pointerType === 'touch' || state.pinned) return;
        clear();
        hideTooltip();
      })
      .on('pointerup', (e, d) => {
        if (!pins(e)) return;
        e.stopPropagation();
        if (state.pinned === d) {
          setPinned(null);
          clear();
          hideTooltip();
        } else {
          setPinned(d);
          highlight(...compute(d));
          if (onShow) onShow(e, d);
          else hideTooltip();
        }
      });
  }

  bind(studentSel, forStudent);
  bind(modeSel, forMode);
  bind(linkSel, forLink, showTooltip);

  // Keyboard: focus applies the same highlight as hover.
  studentSel.on('focus', (e, s) => highlight(...forStudent(s))).on('blur', () => state.pinned || clear());
  modeSel.on('focus', (e, m) => highlight(...forMode(m))).on('blur', () => state.pinned || clear());

  // A tap (or, with pinOnClick, a click) on empty space clears a pinned highlight.
  svg.on('pointerup', (e) => {
    if (pins(e) && state.pinned) {
      setPinned(null);
      clear();
      hideTooltip();
    }
  });

  function resetHighlight() {
    setPinned(null);
    clear();
    hideTooltip();
  }

  // ---- initial render ------------------------------------------------------
  updateAdjacency();
  updateCounts(false);
  updateLinkVisibility(false);

  // ---- public API ----------------------------------------------------------
  return {
    setSort(side) {
      if (side === state.sort) return;
      state.sort = side;
      resetHighlight();
      const from = studentY;
      const to = orderStudents(side);
      studentY = to;
      const t = d3.transition().duration(ms(SORT_MS)).ease(d3.easeCubicInOut);
      studentSel
        .transition(t)
        .attr('transform', (s) => `translate(${g.students.x},${to.get(s.id) - g.studentPillH / 2})`);
      linkSel
        .selectAll('path')
        .transition(t)
        .attrTween('d', (l) => {
          const y = d3.interpolateNumber(from.get(l.student.id), to.get(l.student.id));
          return (k) => linkPath(l, y(k));
        });
      studentSel.sort((a, b) => to.get(a.id) - to.get(b.id));
    },
    setRankFilter(maxRank) {
      if (maxRank === state.maxRank) return;
      state.maxRank = maxRank;
      resetHighlight();
      updateAdjacency();
      updateCounts(true);
      updateLinkVisibility(true);
    },
    /** Highlight one student as hovering it would; null clears. Ignored while a highlight is pinned. */
    highlightStudent(id) {
      if (state.pinned) return;
      const s = id == null ? null : students.find((x) => x.id === id);
      if (s) highlight(...forStudent(s));
      else clear();
      hideTooltip();
    },
    /** Student ids in current top-to-bottom order. */
    studentOrder() {
      return [...students].sort((a, b) => studentY.get(a.id) - studentY.get(b.id)).map((s) => s.id);
    },
    isPinned() {
      return !!state.pinned;
    },
    get state() {
      return { sort: state.sort, maxRank: state.maxRank };
    },
    /** Remove the SVG (and with it every listener bound to its elements) and hide the tooltip. */
    destroy() {
      svg.interrupt();
      svg.selectAll('*').interrupt();
      svg.remove();
      hideTooltip();
      showCard(null);
      window.removeEventListener('scroll', onViewportChange);
      window.removeEventListener('resize', onViewportChange);
    },
  };
}
