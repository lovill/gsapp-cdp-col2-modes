# Design

## Context

- **Mode pills today** (`src/render.js`, `src/style.css`):
  - Each mode `<g>` has a `rect.pill`, a `text.mode-label` at `modeLabelY` and a right-aligned `text.mode-count` ("8 · 1 primary") at `modeCountY`.
  - `updateCounts()` sets `--usage` (0–1) on the `<g>`. The CSS mixes the fill toward the stroke colour through a registered `@property --usage`, capped by `--design-usage-max` / `--comp-usage-max` per palette.
- **Pill geometry:**

  | | Pill | Label y | Count y | Inner padding | viewBox → px |
  |---|---|---|---|---|---|
  | Page | 200 × 46u | 19 | 36 | 18 | about 1.07 at 1000px |
  | Presentation | 340 × 54u | 25 | 41 | 22 | about 0.82 at 1280×720 |

- **Threads today:**
  - `RANK_WIDTH = { 1: 2.5, 2: 1.25, 3: 0.6 }` is set as an attribute.
  - `html.present .link.rank-N .thread` overrides the widths to 4 / 2.5 / 1.5.
  - Opacity is one `--thread-opacity` per palette: 0.42 Night, 0.55 Day, 0.5 lights-down. Highlighting raises it to 0.95, and dims the rest to 0.06.
- **Bar contrast** against the pill fill, for the solid (stroke-colour) part:

  | Palette | Design | Computation |
  |---|---|---|
  | Night | 4.8 : 1 | 5.5 : 1 |
  | Day | 5.5 : 1 | 4.2 : 1 |

  All are above the 3 : 1 that WCAG asks of graphical objects.
- The preview page used with the user to choose: https://claude.ai/artifact/RTFqQhEJitqPzbWPP1M1JF

## Goals / Non-Goals

**Goals:**
- Usage readable by length, so that 4, 5 and 6 students look different, in both palettes and on a projector.
- Three ranks that read as three kinds of line, even when highlighted.

**Non-Goals:**
- Opacity by rank (option T2 in the preview); the user chose width and dash.
- Changing the per-palette `--thread-opacity` values. They were tuned for each ground and stay.
- Sorting modes by usage. Column order still follows the gradients.

## Decisions

### D1. Bar geometry, as a pure helper
Add `barSegments(total, primary, busiest, trackW)` to `src/layout.js`. It returns `{ totalW, primaryW }`, both 0 when `busiest` is 0, and is unit tested.

Each geometry gets bar fields:

| | Bar x | Bar y (top) | Bar height | Track width | Count |
|---|---|---|---|---|---|
| Page | `modePad` (18) | 29 | 8 | pill width − 2 × pad − 28 = 136 | right-aligned at `w − pad`, y 36 |
| Presentation | `modePad` (22) | 35 | 12 | 340 − 44 − 36 = 260 | right-aligned at `w − pad`, y 45 |

The label moves up slightly where needed, so the label, bar and count fit inside the pill with at least 4u above and below the bar. The exact y values are tuned in the browser and recorded in `DESIGN.md`. The space left of the count fits "10".

*Alternative:* a bar spanning the whole inner width, with the count above it. Rejected: it pushes the count onto the label row, which is already full for "Informational / educational".

### D2. Three rects per pill, sized in JS
Each mode `<g>` gets `rect.bar-track`, `rect.bar-total` and `rect.bar-primary`, all with `rx = height / 2`.
- `updateCounts()` computes `busiest` across both columns under the filter, as today, then transitions `bar-total` and `bar-primary` widths through D3 over 200ms (`ms()` already respects reduced motion).
- Colours:
  - The track is the stroke colour at 18% opacity.
  - `bar-total` is the stroke colour at 50% opacity. It sits under `bar-primary`, so its visible part is rank 2 and 3.
  - `bar-primary` is the solid stroke colour.
- Removed: `@property --usage`, the `--usage` style, the `color-mix` fills, the `--*-usage-max` tokens, the `.viz.is-ready .mode` `--usage` transition, and the `.legend-ramp`. Pills go back to `fill: var(--design-fill)` / `var(--comp-fill)`.
- `usageLevel()` is no longer used. It is removed along with its tests.

*Alternative:* CSS widths through a custom property, as the gradient did. Rejected: SVG `width` from CSS isn't supported consistently, and D3 transitions are already used for the filter.

### D3. Count text
`.mode-count` shows only the total. The accessible name ("Generating, computation: 8 students, 1 as primary.") and the tooltip keep the primary count. The count keeps the side's label ink.

### D4. Thread styles in CSS by rank class
- `RANK_WIDTH` becomes `{ 1: 4.5, 2: 2, 3: 1 }`.
- Add `.link.rank-3 .thread { stroke-dasharray: 3 3; }`.
- Presentation overrides become 7 / 3.2 / 1.6, with `html.present .link.rank-3 .thread { stroke-dasharray: 5 4; }`. At 1280×720, 1.6u is about 1.3px.
- Line caps stay butt, so the dashes stay crisp.
- The highlight rules change only opacity, so width and dash carry through.
- The thread hit area (stroke-width 8) stays wider than the thickest thread.

*Alternative:* a dashed rank 2 and a dotted rank 3. Rejected: two dash patterns are harder to tell apart than "solid vs dashed", and the user chose T3 as previewed.

### D5. Legend and presentation key
- Legend line samples use the new widths, and the rank-3 sample is dashed.
- The fill-ramp sample is replaced by a bar sample, a 28×8 track with a solid left part and a lighter middle, labelled "mode bar: primary / rank 2–3".
- The legend's `aria-label` is updated.
- The presentation key becomes: "Each thread links a student to a mode they chose · thicker threads are ranked higher · dashed threads are third choices".

### D6. Docs
- **DESIGN.md:**
  - Mode Pill: bar geometry and colours, total-only count, flat fills; the usage-fill text and limits are removed.
  - Thread: widths and dash on the page and in presentation mode.
  - Legend and presentation key.
  - Contrast table: the bar figures above; the brightest-fill rows are removed.
- **README.md:** the "Mode fill …" bullet becomes "Mode bar …", and a line explains the dashed rank-3 threads.

## Risks / Trade-offs

- [Thicker rank-1 threads add ink where many primaries converge, such as Enabling with 7] → Opacity stays at today's levels, and highlighting still isolates one student. Check Enabling's fan-in in the browser.
- [Dashes on short, steep curves can look broken] → A 3–3 dash on a 1u line is fine at the page's thread lengths (at least 165u). Check in the browser.
- [The bar takes room from the count text] → The count is now only the total, at most 2 digits.
- [Day computation bar at 4.2 : 1] → It's above the 3 : 1 asked of non-text graphics. Label text is unchanged.

## Migration Plan

No data changes. To roll back, revert the change.
