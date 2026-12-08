import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm';
import { normalize } from './data.js';
import { createView } from './render.js';
import { geometry, wrapTitle } from './layout.js';
import { setupPresentation } from './present.js';

const DATA_URL = 'data/design-comp-modes-data-normalized.csv';
const WARNING_INLINE_LIMIT = 5;

const chart = document.getElementById('chart');
const banner = document.getElementById('warnings');
const tooltip = document.getElementById('tooltip');
const briefCard = document.getElementById('brief-card');

function showError(message) {
  chart.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'error';
  box.textContent = message;
  chart.append(box);
}

function describe(w) {
  const what = w.kind === 'duplicate' ? 'duplicate mode' : 'unknown mode';
  return `${w.student}, ${w.column}: ${what} “${w.value}”`;
}

function showWarnings(warnings) {
  if (!warnings.length) {
    banner.hidden = true;
    return;
  }
  banner.hidden = false;
  banner.innerHTML = '';
  const title = `${warnings.length} data warning${warnings.length === 1 ? '' : 's'} in ${DATA_URL} (these cells were skipped)`;
  const list = document.createElement('ul');
  for (const w of warnings) {
    const li = document.createElement('li');
    li.textContent = describe(w);
    list.append(li);
  }
  if (warnings.length > WARNING_INLINE_LIMIT) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = title;
    details.append(summary, list);
    banner.append(details);
  } else {
    const p = document.createElement('p');
    p.textContent = title;
    banner.append(p, list);
  }
}

// Every segmented group with the same data-control shows the same selection.
function bindControl(control, onChange) {
  const groups = document.querySelectorAll(`[data-control="${control}"]`);
  for (const group of groups) {
    group.addEventListener('click', (e) => {
      const button = e.target.closest('button[data-value]');
      if (!button) return;
      showSelected(control, button.dataset.value);
      onChange(button.dataset.value);
    });
  }
}

function showSelected(control, value) {
  for (const b of document.querySelectorAll(`[data-control="${control}"] button[data-value]`)) {
    b.setAttribute('aria-pressed', String(b.dataset.value === String(value)));
  }
}

async function main() {
  let rows;
  try {
    rows = await d3.csv(DATA_URL);
  } catch (err) {
    const hint =
      location.protocol === 'file:'
        ? ' Browsers block loading data from a page opened as a file: run `python3 -m http.server` in the repository folder and open http://localhost:8000.'
        : '';
    showError(`Could not load ${DATA_URL}.${hint}`);
    console.error(err);
    return;
  }

  const data = normalize(rows);
  chart.innerHTML = '';
  showWarnings(data.warnings);
  const state = { sort: 'design', designSort: 'gradient', computationSort: 'gradient', maxRank: 3 };
  const modeCounts = [data.designModes.length, data.computationModes.length];
  const wrap = data.students.some((s) => wrapTitle(s.title).length > 1);
  let view = null;

  const presentation = setupPresentation({
    view: () => view,
    studentsById: new Map(data.students.map((s) => [s.id, s])),
    mount(present) {
      view?.destroy();
      view = createView(d3, chart, data, tooltip, {
        geometry: geometry(data.students.length, modeCounts, present ? 'present' : 'page', { wrap }),
        sort: state.sort,
        designSort: state.designSort,
        computationSort: state.computationSort,
        maxRank: state.maxRank,
        card: briefCard,
      });
    },
  });

  bindControl('sort', (value) => {
    state.sort = value;
    view.setSort(value);
  });
  for (const side of ['design', 'computation']) {
    bindControl(`${side}-sort`, (value) => {
      state[`${side}Sort`] = value;
      view.setModeSort(side, value);
    });
    showSelected(`${side}-sort`, state[`${side}Sort`]);
  }
  bindControl('rank', (value) => {
    state.maxRank = Number(value);
    view.setRankFilter(state.maxRank);
  });
  showSelected('sort', state.sort);
  showSelected('rank', state.maxRank);

  // Escape releases a pinned highlight on the normal page. In presentation
  // mode Escape exits instead (present.js), which rebuilds the view.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.documentElement.classList.contains('present')) return;
    view?.unpin();
  });

  presentation.start();
}

main();
