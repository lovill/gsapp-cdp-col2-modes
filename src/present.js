// Presentation mode: #present routing, presenter shortcuts, lights switch and
// the idle auto-cycle. The pure helpers at the top have no DOM dependency so
// they can be tested with `node --test`.

export const IDLE_MS = 30_000;
export const DWELL_MS = 5_000;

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

/** Idle and dwell times, shortened for testing with ?idle=3&dwell=1 (seconds). */
export function timings(search) {
  const params = new URLSearchParams(search);
  const sec = (name, fallback) => {
    const v = Number(params.get(name));
    return v > 0 ? v * 1000 : fallback;
  };
  return { idle: sec('idle', IDLE_MS), dwell: sec('dwell', DWELL_MS) };
}

// ---- DOM wiring ----------------------------------------------------------------

const IDLE_EVENTS = ['keydown', 'pointermove', 'pointerdown', 'pointerover', 'wheel', 'touchstart'];

/**
 * @param {object} app
 * @param {(present: boolean) => void} app.mount   rebuild the view for the mode
 * @param {() => object} app.view                  the current view
 * @param {Map<string, object>} app.studentsById
 */
export function setupPresentation({ mount, view, studentsById }) {
  const root = document.documentElement;
  const keyLine = document.getElementById('present-key');
  const keyText = keyLine.textContent;
  const lightsBtn = document.getElementById('lights-toggle');
  const cycleBtn = document.getElementById('cycle-toggle');
  const { idle, dwell } = timings(location.search);

  let present = false;
  let cycleOn = true;
  let cycling = false;
  let currentId = null;
  let idleTimer = 0;
  let dwellTimer = 0;

  // ---- idle cycle --------------------------------------------------------------
  function showKey() {
    keyLine.textContent = keyText;
    keyLine.classList.remove('is-caption');
  }

  function step() {
    const order = view().studentOrder();
    const i = nextCycleIndex(currentId ? order.indexOf(currentId) : -1, order.length);
    if (i < 0) return;
    currentId = order[i];
    view().highlightStudent(currentId);
    keyLine.textContent = cycleCaption(studentsById.get(currentId));
    keyLine.classList.add('is-caption');
    dwellTimer = setTimeout(step, dwell);
  }

  function stopCycle() {
    clearTimeout(dwellTimer);
    if (!cycling) return;
    cycling = false;
    currentId = null;
    view().highlightStudent(null);
    showKey();
  }

  function arm() {
    clearTimeout(idleTimer);
    if (!present || !cycleOn || cycling || view().isPinned()) return;
    idleTimer = setTimeout(() => {
      cycling = true;
      step();
    }, idle);
  }

  function onInput() {
    if (!present) return;
    stopCycle();
    arm();
  }
  for (const type of IDLE_EVENTS) document.addEventListener(type, onInput, { capture: true, passive: true });

  function onPinChange(pinned) {
    if (pinned) {
      clearTimeout(idleTimer);
      stopCycle();
    } else {
      arm();
    }
  }

  function setCycle(on) {
    cycleOn = on;
    cycleBtn.setAttribute('aria-pressed', String(on));
    cycleBtn.textContent = on ? 'Auto-cycle on' : 'Auto-cycle off';
    if (on) arm();
    else {
      clearTimeout(idleTimer);
      stopCycle();
    }
  }

  // ---- mode --------------------------------------------------------------------
  function apply(next) {
    if (next === present) return;
    present = next;
    clearTimeout(idleTimer);
    clearTimeout(dwellTimer);
    cycling = false;
    currentId = null;
    showKey();
    root.classList.toggle('present', present);
    mount(present);
    arm();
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
  cycleBtn.addEventListener('click', () => setCycle(!cycleOn));

  // ---- shortcuts ---------------------------------------------------------------
  const strip = document.getElementById('present-strip');
  const press = (control, value) =>
    strip.querySelector(`[data-control="${control}"] button[data-value="${value}"]`)?.click();

  document.addEventListener('keydown', (e) => {
    if (!present) return;
    const action = shortcutFor(e);
    if (!action) return;
    e.preventDefault();
    if (action.type === 'rank') press('rank', action.value);
    else if (action.type === 'sort') press('sort', action.value);
    else if (action.type === 'cycle') setCycle(!cycleOn);
    else if (action.type === 'exit') exit();
  });

  return {
    onPinChange,
    start() {
      apply(location.hash === '#present');
      if (!present) mount(false);
    },
  };
}
