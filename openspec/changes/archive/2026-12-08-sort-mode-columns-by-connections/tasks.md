# Tasks

## 1. Ordering logic

- [x] 1.1 Add `orderModes(modes, total, mode, counts)` to `src/layout.js`: gradient by `visualIndex`; connections by total desc, primary desc, then `visualIndex`. Verify: new tests in `tests/layout.test.mjs` cover gradient order, connections order, the primary tie-break and the gradient tie-break, and pass with `node --test tests/*.mjs`.
- [x] 1.2 Change `sortStudents(students, side, position)` to take a `position(mode)` function. Update the existing tests to pass `(m) => visualIndex(m, total)`, and add a test where the position comes from a connections order. Verify: `node --test tests/*.mjs` passes.

## 2. View

- [x] 2.1 In `src/render.js`, make `modeY` recomputable from each column's current order and add `state.designSort` / `state.computationSort` (from options, default `'gradient'`). Initial render uses them. Verify: page loads unchanged with both on gradient.
- [x] 2.2 Add one `relayout()` that moves mode pills, student pills and both ends of every thread on one `SORT_MS` transition, reorders `modeSel` and `studentSel` for tab order, and swaps the column end labels. Use it from `setSort`, the new `setModeSort(side, value)` and, when a column is sorted by connections, `setRankFilter`. Verify: no thread kinks while toggling in the browser; `node --test tests/*.mjs` passes.
- [x] 2.3 Expose the new sorts in the `state` getter. Verify: `view.state` in DevTools shows `designSort` and `computationSort`.

## 3. Controls and docs

- [x] 3.1 In `index.html`, add the "Design modes" and "Computation modes" segmented groups (`gradient` / `by connections`) to `.controls`. In presentation mode, show that same `.controls` row (titles and legend) below the strip's title row and above the caption, hide the Present button, and remove the duplicate toggles from the strip; shortcuts click the one row. Put every control title under its toggle (11px, muted), on the page and in presentation mode. In `src/main.js`, bind both groups, keep their values in `state`, and pass them to `createView` on every mount. Verify: a sort set in presentation mode is still set after Exit, and the toggles show it.
- [x] 3.2 Update `README.md` (controls) and `DESIGN.md` (controls list, column end labels, presentation strip row 1). Verify: `grep -n "by connections" README.md DESIGN.md` finds both.

## 4. Check in the browser

- [x] 4.1 At http://localhost:8000 (hard refresh), set Design modes to "by connections". The design column reorders from the longest bar to the shortest, with an animation. Its end labels read "↑ most connected" / "↓ fewest", and the computation column is untouched. Set it back to "gradient" and the old order and labels return. Verify by eye.
- [x] 4.2 With Computation modes on "by connections", switch the filter All → Primary. The column re-sorts to match the new bars. With students sorted "by computation", the students regroup with it. Verify by eye.
- [x] 4.3 Sort a column by connections, then press Present. The page's titled controls (Sort students, Design modes, Computation modes, Show modes) and the legend appear under the title row with the same state, and the column is still sorted. At 1280×720 everything fits without scrolling and student titles are still readable from a distance. The `D`, `C` and `1`–`3` shortcuts still work. Exit keeps the state. Verify by eye.
