// Presentation mode: #present routing, presenter shortcuts, lights switch and
// the presenter-started auto-cycle. The pure helpers at the top have no DOM dependency so
// they can be tested with `node --test`.

export const DWELL_MS = 5_000;
/** After the last student, the cycle rests on the full map this long before starting again. */
export const REST_MS = 10_000;

const FORM_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

/**
 * Map a keydown event to a presenter action, or null.
 * @returns {null | {type: 'rank', value: number} | {type: 'sort', value: 'design'|'computation'}
 *   | {type: 'cycle'} | {type: 'exit'}}
 */
export function shortcutFor(event) {
  if (event.ctrlKey || event.altKey || event.metaKey) return null;
  const t = event.target;
  if (t && (FORM_TAGS.has(t.tagName) || t.isContentEditable)) return null;
  switch (event.key) {
    case '1':
    case '2':
    case '3':
      return { type: 'rank', value: Number(event.key) };
    case 'd':
    case 'D':
      return { type: 'sort', value: 'design' };
    case 'c':
    case 'C':
      return { type: 'sort', value: 'computation' };
    case 'a':
    case 'A':
      return { type: 'cycle' };
    case 'Escape':
      return { type: 'exit' };
    default:
      return null;
  }
}

/** Next position in a list of n, wrapping; -1 (nothing yet) starts at 0. */
export function nextCycleIndex(i, n) {
  if (n <= 0) return -1;
  if (i < 0) return 0;
  return (i + 1) % n;
}

/** "Routes of Least Resistance · student 10", or just the name without a title. */
export function cycleCaption(student) {
  return student.title ? `${student.title} · ${student.name}` : student.name;
}

/**
 * Dwell per student and the rest on the full map after each full cycle.
 * ?dwell=1 (seconds) shortens both for rehearsing; the rest is twice the dwell.
 */
export function timings(search) {
  const v = Number(new URLSearchParams(search).get('dwell'));
  return v > 0 ? { dwell: v * 1000, rest: v * 2000 } : { dwell: DWELL_MS, rest: REST_MS };
}

// ---- DOM wiring ----------------------------------------------------------------

// After a sort or filter change the pills move for this long; the brief card is
// placed again once they have arrived.
const SETTLE_MS = 650;

/**
 * @param {object} app
 * @param {(present: boolean) => void} app.mount   rebuild the view for the mode
 * @param {() => object} app.view                  the current view
 * @param {Map<string, object>} app.studentsById
 */
export function setupPresentation({ mount, view, studentsById }) {
  const root = document.documentElement;
  const keyLine = document.getElementById('present-key');
  const lightsBtn = document.getElementById('lights-toggle');
  const cycleBtn = document.getElementById('cycle-toggle');
  const { dwell, rest } = timings(location.search);
  const chart = document.getElementById('chart');

  let present = false;
  let running = false;
  let currentId = null;
  let dwellTimer = 0;
  let settleTimer = 0;

  // ---- auto-cycle: started and stopped by the presenter -----------------------
  function showButton() {
    cycleBtn.setAttribute('aria-pressed', String(running));
    cycleBtn.textContent = running ? 'Stop auto-cycle' : 'Start auto-cycle';
  }

  function clearCaption() {
    keyLine.textContent = '';
  }

  function showCurrent() {
    view().highlightStudent(currentId);
    keyLine.textContent = cycleCaption(studentsById.get(currentId));
  }

  function step() {
    const order = view().studentOrder();
    const i = nextCycleIndex(currentId ? order.indexOf(currentId) : -1, order.length);
    if (i < 0) return;
    if (currentId && i === 0) {
      // full cycle done: rest on the whole map (every pill and thread), then start again
      currentId = null;
      view().highlightStudent(null);
      clearCaption();
      dwellTimer = setTimeout(step, rest);
      return;
    }
    currentId = order[i];
    showCurrent();
    dwellTimer = setTimeout(step, dwell);
  }

  function startCycle() {
    if (!present || running) return;
    view().unpin();
    running = true;
    currentId = null;
    view().setHoverSuspended(true);
    showButton();
    step();
  }

  /** Stop the cycle; `quiet` skips touching the view (it is about to be rebuilt). */
  function stopCycle(quiet = false) {
    clearTimeout(dwellTimer);
    clearTimeout(settleTimer);
    const was = running;
    running = false;
    currentId = null;
    clearCaption();
    showButton();
    if (!was || quiet) return;
    view().setHoverSuspended(false);
    view().highlightStudent(null);
  }

  const toggleCycle = () => (running ? stopCycle() : startCycle());

  // A press on the chart takes over: stop first, then the click pins as usual.
  chart.addEventListener('pointerdown', () => running && stopCycle(), { capture: true });

  // A sort or filter change clears the highlight; keep the cycle on its student,
  // and place the card again once the pills have moved.
  function keepCurrent() {
    if (!running || !currentId) return;
    showCurrent();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => running && currentId && showCurrent(), SETTLE_MS);
  }
  document.querySelector('.controls').addEventListener('click', (e) => {
    if (e.target.closest('[data-control] button[data-value]')) keepCurrent();
  });

  // ---- mode --------------------------------------------------------------------
  function apply(next) {
    if (next === present) return;
    present = next;
    stopCycle(true);
    root.classList.toggle('present', present);
    mount(present);
  }

  function exit() {
    if (!present) return;
    history.replaceState(null, '', location.pathname + location.search);
    apply(false);
  }

  window.addEventListener('hashchange', () => apply(location.hash === '#present'));
  document.getElementById('present-enter').addEventListener('click', () => {
    location.hash = 'present';
  });
  document.getElementById('present-exit').addEventListener('click', exit);

  lightsBtn.addEventListener('click', () => {
    const down = !root.classList.contains('lights-down');
    root.classList.toggle('lights-down', down);
    lightsBtn.setAttribute('aria-pressed', String(down));
  });
  cycleBtn.addEventListener('click', toggleCycle);

  // ---- shortcuts ---------------------------------------------------------------
  const press = (control, value) =>
    document.querySelector(`[data-control="${control}"] button[data-value="${value}"]`)?.click();

  document.addEventListener('keydown', (e) => {
    if (!present) return;
    const action = shortcutFor(e);
    if (!action) return;
    e.preventDefault();
    if (action.type === 'rank') press('rank', action.value);
    else if (action.type === 'sort') press('sort', action.value);
    else if (action.type === 'cycle') toggleCycle();
    else if (action.type === 'exit') exit();
  });

  showButton();

  return {
    start() {
      apply(location.hash === '#present');
      if (!present) mount(false);
    },
  };
}
