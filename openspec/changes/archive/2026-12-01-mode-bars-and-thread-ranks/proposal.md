# Proposal

## Why

Two parts of the map don't show their differences clearly:
- The usage fill on the mode pills can move only about 40% toward the stroke colour before the labels lose AA contrast. Most modes have 4–6 students, so their pills look the same, and on the projector's Day palette the ramp is almost flat.
- Threads range from 2.5 to 0.6u at one opacity, so a primary thread is barely heavier than a rank-3 one.

## What Changes

- **Length bar on each mode pill.** A bar under the label, as wide as the pill's inner width, 8u tall on the page (about 12u in presentation mode). Its length is the mode's total under the rank filter, on one scale shared by both columns: the busiest mode fills the track. The solid part shows students with this as their primary mode; the lighter part shows rank 2 and 3. An unused mode shows only the empty track. The bar animates when the filter changes.
- **Count text becomes the total only.** It sits after the bar. The primary count is shown by the solid part of the bar, and stays in the accessible name and tooltip.
- **BREAKING (visual):** the usage fill gradient is removed. Mode pills go back to one flat fill per side.
- **Thread rank by width and dash.** Rank 1 is 4.5u solid, rank 2 is 2u solid, rank 3 is 1u dashed (3–3). Presentation mode scales them up to about 7 / 3.2 / 1.6u, with the dash scaled too. Highlighting keeps each thread's width and dash.
- **Legend.** Three line samples (solid thick, solid medium, dashed thin) and a bar sample, "primary / rank 2–3", replace the fill-ramp sample. The presentation key mentions the dashed rank 3.
- Update `DESIGN.md` and `README.md`.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `modes-connected-view`:
  - thread weight encodes rank (adds the dash for rank 3);
  - mode counts (bar plus total text);
  - the usage gradient requirement is removed and replaced by a usage bar requirement.
- `presentation-mode`: the reading key and the legibility requirement mention the dashed rank-3 thread.

## Impact

- `src/render.js`: thread widths and dash, bar rects per mode updated in `updateCounts()`, total-only count text, removal of the `--usage` style.
- `src/layout.js`: a pure helper for the bar segment widths, and bar position in both geometries.
- `src/style.css`: remove `@property --usage`, the `color-mix` fills and the usage-max tokens; add bar, track and dash styles; presentation sizes.
- `index.html`: legend samples and the presentation key text.
- `tests/layout.test.mjs`, `DESIGN.md`, `README.md`.
- No new dependencies and no data changes.
