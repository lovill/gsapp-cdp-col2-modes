# Proposal

## Why

The mode columns always follow their gradients (questioning → resolving, direct → ambient). That is good for reading the conceptual spread, but it makes it hard to see at a glance which modes the class leans on most and which are barely used. The usage bars show the counts, but you have to scan the whole column to compare them.

## What Changes

- Add a sort toggle for each mode column, "gradient" or "by connections", so design and computation can be sorted on their own. Both default to "gradient", which is today's view.
- "By connections" orders a column from the most-connected mode at the top to the least at the bottom. It uses the same count as the mode's bar and number under the current rank filter. Ties go to the mode with more primary students, then to gradient order.
- While a column is sorted by connections, its end labels read "↑ most connected" and "↓ fewest" instead of the gradient words.
- Mode pills and their threads move smoothly to their new places when the toggle changes, and when a rank-filter change reorders a sorted column.
- The student sort already places students "following that column's order". It now follows a column's current order, so "by design" with design sorted by connections groups students by most-connected design mode first.
- The two toggles also appear in the presentation strip and carry over into and out of presentation mode, like the student sort and rank filter.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `modes-connected-view`:
  - "Mode columns follow the gradients" becomes the default order rather than the only one.
  - A new requirement covers the per-column mode sort toggles, their order, their end labels and their animation.
  - "Sort toggle for the student column" gains a scenario for following a re-sorted mode column.
- `presentation-mode`: "Enter presentation mode" also keeps the two mode-column sorts.

## Impact

- `src/layout.js`:
  - a new pure `orderModes()`;
  - `sortStudents()` takes the column's current position for each mode instead of always using `visualIndex()`.
- `src/render.js`:
  - mode positions become mutable;
  - a new `setModeSort(side, value)`;
  - `setRankFilter` re-sorts any column sorted by connections;
  - the end labels update.
- `src/main.js`: state and bindings for `designSort` and `computationSort`, passed through on remount.
- `index.html`: two segmented controls in `.controls` and in `.present-controls`.
- `tests/layout.test.mjs`: tests for `orderModes()` and for `sortStudents()` with a custom order.
- `README.md` and `DESIGN.md`: describe the new controls.
