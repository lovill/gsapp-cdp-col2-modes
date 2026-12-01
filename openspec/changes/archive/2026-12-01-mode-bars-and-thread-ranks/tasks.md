# Tasks

## 1. Bar helper and geometry (`src/layout.js`, `tests/layout.test.mjs`; design D1)

- [x] 1.1 Add `barSegments(total, primary, busiest, trackW)` and bar fields (`modeBarX`, `modeBarY`, `modeBarH`, `modeBarW`) to both geometries. Remove `usageLevel` and its tests. Verify with layout tests: 10 of 10 fills the track; 8 total with 1 primary gives totalW = 0.8 × track and primaryW = 0.1 × track; busiest 0 gives 0 and 0; the bar fits inside the pill with at least 4u above and below in both geometries.

## 2. Mode bar (`src/render.js`, `src/style.css`; design D2, D3)

- [x] 2.1 Add the track, total and primary rects to each mode `<g>`, and size them in `updateCounts()` with a 200ms transition through `ms()`. Show the total only in `.mode-count`. Keep the primary count in the accessible name and tooltip. Verify in the browser: with All, Enabling's bar is full and Critique's is a fifth; Generating shows a short solid part and a long lighter part; switching to Primary animates the bars; Archiving under Primary shows only the track and a dashed outline.
- [x] 2.2 Remove `@property --usage`, the `color-mix` fills, the `--*-usage-max` tokens in all three palettes, the `--usage` transition and its reduced-motion entry. Add the bar styles. Verify: `grep -n "usage" src/style.css src/render.js` finds nothing about the gradient; pills have flat fills in Night, Day and lights-down; reduced motion makes the bars jump instead of animating.
- [x] 2.3 Verify contrast with a script: the solid bar against the pill fill is at least 3 : 1, and label and count ink are at least 4.5 : 1, on both sides in Night, Day and lights-down.

## 3. Thread ranks (`src/render.js`, `src/style.css`; design D4)

- [x] 3.1 Set `RANK_WIDTH` to 4.5 / 2 / 1 and dash rank 3 at 3–3. Set the presentation overrides to 7 / 3.2 / 1.6 with a 5–4 dash. Verify in the browser: student 1's thread to Problem-solving is thin and dashed, and its thread to Enabling is thick and solid; hovering student 1 keeps both styles at full brightness; in presentation mode at 1280×720 rank-3 threads are dashed and at least 1px wide; Enabling's fan-in still reads.

## 4. Legend and presentation key (`index.html`, `src/style.css`; design D5)

- [x] 4.1 Update the legend line samples (dashed rank 3), replace the ramp sample with the bar sample, update the legend's `aria-label`, and update the presentation key text. Verify: the legend shows three line styles and the bar sample; presentation mode shows the new key on one line at 1280×720.

## 5. Docs (design D6)

- [x] 5.1 Update `DESIGN.md` (Mode Pill, Thread, Legend, presentation key, contrast tables) and `README.md` (mode bar, dashed rank 3). Verify: every value in DESIGN.md matches `src/style.css`, `src/render.js` and `src/layout.js`, and the contrast figures come from the 2.3 script.

## 6. Integration check

- [x] 6.1 Full pass on the normal page and in presentation mode (1280×720 and 1920×1080, Day and lights down): every scenario in this change's two spec deltas, plus a regression pass of sort, filter, hover, pin, brief cards, keyboard focus, presenter shortcuts and the auto-cycle. Verify: all scenarios pass, there are no console errors, and `node --test tests/*.mjs` passes.

## Workflow follow-up

- Archive this change once it is reviewed.
- On the real projector, check that the dashes and bars read from the back row.
