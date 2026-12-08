# Design

## Context

Mode positions are fixed once in `createView`: `modeY` comes from `visualIndex()`, the gradient order. `sortStudents(students, side, total)` also uses `visualIndex()`, so the student sort is tied to the gradient. Moving a student pill uses one D3 transition: the student `<g>` translates, and every thread's `d` is re-tweened from the old y to the new one. Counts under the filter come from `byMode`, which is rebuilt in `updateAdjacency()`. Presentation mode re-mounts the view with state held in `main.js`.

## Goals / Non-Goals

**Goals:**
- Each mode column can be in gradient order or sorted by connections, and both columns move independently.
- The order always matches the bars under the current filter.
- The student sort follows whatever order its column currently shows.

**Non-Goals:**
- Presentation keyboard shortcuts for the mode sorts. `D` and `C` are already taken, and none were asked for.
- Remembering the sort across reloads or putting it in the URL.
- Sorting the student column by connections.

## Decisions

1. **Pure ordering in `layout.js`.**
   - `orderModes(modes, total, mode, counts)` returns the column's top-to-bottom array.
   - `mode` is `'gradient'` or `'connections'`. `counts(m)` returns `{ total, primary }`.
   - In `'gradient'` it sorts by `visualIndex()`. In `'connections'` it sorts by total descending, then primary descending, then `visualIndex()`.
   - This keeps it unit-testable like `sortStudents()`.
2. **`sortStudents()` takes a position function.**
   - The signature becomes `sortStudents(students, side, position)`, where `position(mode)` gives the mode's current index in its column.
   - `render.js` passes the index from the column's current order.
   - Tests that used `total` pass `(m) => visualIndex(m, total)`, so existing behaviour is pinned.
   - Alternative: pass the mode order array. A function is simpler to call and to test.
3. **One reorder routine in `render.js`.**
   - `relayout(animate)` recomputes `modeY` for both columns, and `studentY` from the student sort.
   - It runs one shared transition: mode `<g>` transforms, student transforms, and every thread `d` tweened between both endpoints' old and new y.
   - `setSort`, the new `setModeSort(side, value)` and `setRankFilter` all call it. `setRankFilter` only reorders when a column is sorted by connections, and still runs its count and opacity updates on `FILTER_MS`.
   - The reorder uses `SORT_MS` (600ms, cubic in-out) so pills can be followed. `ms()` already returns 0 under reduced motion.
   - Alternative: separate transitions per element type. Rejected because a thread whose two ends move on different timings would visibly kink.
4. **End labels are data-driven.**
   - Keep references to each mode column's two `col-end` texts.
   - On reorder, set the text to the gradient words or to "↑ most connected" / "↓ fewest".
   - Only the text swaps, with no fade. It is a label, not data.
5. **Controls.**
   - Two segmented groups, `data-control="design-sort"` and `data-control="computation-sort"`, each with buttons `gradient` / `by connections`.
   - Visible labels are "Design modes" and "Computation modes" on the page.
   - On the page and in presentation mode, each control's title sits under its toggle in Lichen at 11px, using `column-reverse` so the title stays first in the markup for screen readers.
   - Presentation mode reuses the page's `.controls` row, with its titles and legend, instead of a second copy of the toggles in the strip. The strip's top row keeps only the title, **Lights down**, **Auto-cycle** and **Exit**.
   - CSS `order` puts the strip first, then `.controls`, then the cycle caption (moved out of the strip), then the chart. The Present button is hidden.
   - Presenter shortcuts click the buttons in that one row.
   - Alternative: duplicate the titles and the legend in the strip. Rejected because it means two copies to keep in sync and a wider top row.
   - `main.js` holds `designSort` and `computationSort` in `state`, binds them with `bindControl`, and passes them to `createView` on every mount, so they carry into and out of presentation mode.
6. **Tab order follows the visual order.** After a reorder, `modeSel.sort()` by new y, as `studentSel` already does.

## Risks / Trade-offs

- [The control row with its legend takes a second line above the chart, so the chart renders a little smaller at 1280×720 and may fall under the room-legibility minimums (13px student titles)] → Check at 1280×720 in task 4.3. If it's too small, tighten the row (smaller legend, wrap the legend beside the toggles) before archiving.
- [A filter change now animates for 600ms instead of 200ms when a sorted column reorders] → This is intended, so pills can be followed. Bars and opacity keep the 200ms timing.
- [The student sort can change without the student toggle being touched, which may surprise] → This is the spec's "following that column's order", and threads animate so the move is readable.
- [A pinned or hovered highlight during a reorder] → Clear it on reorder (`resetHighlight()`), as `setSort` and `setRankFilter` already do.
