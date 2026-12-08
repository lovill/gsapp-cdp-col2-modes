# Tasks

## 1. View

- [x] 1.1 In `src/render.js`, add `setHoverSuspended(on)`. While suspended, the pointerenter, pointermove, pointerleave, focus and blur handlers do nothing. Expose it in the view API. Verify: `node --test tests/*.mjs` passes. Behaviour is checked in 4.2.

## 2. Cycle control

- [x] 2.1 In `src/present.js`:
  - remove the idle timer, `arm()`, `IDLE_EVENTS`, `IDLE_MS` and the `idle` timing;
  - add `startCycle()` (unpin, suspend hover, step at once) and `stopCycle()` (clear the timer, highlight and caption, resume hover);
  - the button and `A` toggle between them;
  - leaving presentation mode stops the cycle.

  Verify: `grep -n "IDLE\|arm(" src/present.js` prints nothing.
- [x] 2.2 Stop a running cycle on a capture `pointerdown` on `#chart`. After any `.controls` click or presenter shortcut while running, re-highlight the current student and refresh the caption. Verify in 4.2 and 4.3.
- [x] 2.3 In `index.html`, the button starts as "Start auto-cycle" with `aria-pressed="false"`. While running it reads "Stop auto-cycle" with `aria-pressed="true"`. Verify: `grep -n "cycle-toggle" index.html` shows the new initial state.
- [x] 2.4 Update `tests/present.test.mjs` so `timings()` returns `{ dwell }` only, with `?dwell=` still honoured. Verify: `node --test tests/*.mjs` passes.

## 3. Docs

- [x] 3.1 Update `README.md` (the shortcuts table row for `A`, the Auto-cycle bullet and the rehearsal URL `?dwell=1`) and `DESIGN.md` (the Auto-cycle section, the strip row 1 button name and the shortcuts line). Verify: `grep -n "30 seconds\|idle=" README.md DESIGN.md` prints nothing.

## 4. Check in the browser

- [x] 4.1 Open http://localhost:8000/?dwell=1#present (hard refresh) and wait 60 seconds without pressing anything. Nothing cycles. Press "Start auto-cycle": the first student is highlighted at once with its caption and card, and the button reads "Stop auto-cycle". Verify by eye.
- [x] 4.2 With it running, rest and then move the mouse over the chart, across other students and threads. The cycle keeps advancing through all students and wraps, and the highlight stays on the cycled student. Click a student: the cycle stops and that student is pinned. Verify by eye.
- [x] 4.3 Start again and press `1`, `D`, and set "Design modes" to "by connections". The cycle keeps running in the new order. Press `A`: it stops and everything clears. Start, then press Escape: presentation mode exits and nothing is left highlighted. Verify by eye.
