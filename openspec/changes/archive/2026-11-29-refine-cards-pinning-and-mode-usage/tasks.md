# Tasks

## 1. Pure helpers (`src/layout.js`, `tests/layout.test.mjs`; design D1, D4)

- [x] 1.1 Add `cardPosition({ pill, corridor, bounds, width, height, gap, edge })`: centred under the pill, clamped inside the corridor, flipped above when there's no room below, clamped to bounds. Verify with layout tests: a middle student gets a card below and centred; a card wider than the space on one side shifts but stays inside the corridor; the last student gets a card above; the result never crosses `corridor.left` or `corridor.right`.
- [x] 1.2 Add `usageLevel(total, max)`, returning 0–1 and 0 when `max` is 0. Verify with layout tests: 10 of 10 gives 1, 2 of 10 gives 0.2, 0 gives 0, and max 0 gives 0.

## 2. Usage gradient (`src/render.js`, `src/style.css`, `index.html`; design D4, D5)

- [x] 2.1 Remove the count bar rects and `barMax`. In `updateCounts()`, set `--usage` on each mode `<g>` from `usageLevel(total, busiest total under the filter)`. Add `@property --usage`, the `color-mix` fills, the per-palette `--design-usage-max` / `--comp-usage-max` limits (Night 45% / 39%, Day 39% / 45%), the `--usage` transition, its reduced-motion override, and count text in label ink. Verify in the browser: with All, Enabling is the brightest pill and Critique and Archiving are visibly darker; switching to Primary animates the fills to the new scale; Lights down re-colours the gradient in presentation mode; there are no bars.
- [x] 2.2 Replace the legend's bar sample with the "fewer → more students" gradient sample. Verify: the legend shows thread weights and the new sample, and presentation mode still hides the legend.
- [x] 2.3 Verify contrast with a script: label ink and count ink on the brightest fill of each side, in Night, Day and lights-down, are all ≥ 4.5 : 1.

## 3. Brief card: name line and corridor placement (`src/render.js`, `src/style.css`; design D1, D2)

- [x] 3.1 Build the card as a name line plus brief text, and style the name line for the page and presentation mode. Verify: hovering student 7 shows "student 7" above its brief, and nothing else.
- [x] 3.2 Place the card with `cardPosition()`. The corridor comes from the design pills' right edge and the computation pills' left edge; max width is 360px on the page and 420px in presentation mode. Verify in DevTools at 1000px and 1440px wide, and in presentation mode at 1280×720: the cards for the top, a middle and the bottom student never overlap a mode pill; the bottom student's card sits above its pill; a pinned card stays aligned when the page scrolls.

## 4. Click to pin and briefs inside a pin (`src/render.js`, `src/main.js`; design D3)

- [x] 4.1 Make mouse and pen clicks pin on the normal page (remove `pinOnClick`), and add `unpin()` to the view API. Add an Escape listener in `main.js` that unpins outside presentation mode. Verify: clicking Mapping holds its highlight while the pointer crosses other modes and threads; clicking Mapping again, clicking empty space or pressing Escape releases it; in presentation mode Escape still exits; touch taps behave as before.
- [x] 4.2 Track `litNodes` and `pinnedStudent`. While pinned, hovering or focusing a lit student shows its card; leaving returns to the pinned student's card, or none; anything else is ignored, and focus no longer overrides the pin. Verify against the scenarios in "Briefs within a pinned highlight": with Mapping pinned, hovering student 2 then student 8 changes the card and leaves the highlight; hovering an unconnected student does nothing; tabbing to student 2 shows its card.
- [x] 4.3 Check the cycle interaction in `?idle=3&dwell=1#present`: a click pin still holds off the cycle; hovering lit students inside a pin shows their cards; the cycle card shows the name and brief and doesn't cover the mode columns. Verify against the `presentation-mode` scenarios "Cycle shows the brief", "Cycle stops" and "Mode columns stay clear when projected".

## 5. Docs (design D6)

- [x] 5.1 Update `DESIGN.md`: Mode Pill (usage fill with its limits, no bar, counts in label ink), Brief Card (corridor placement, widths, name line), Highlight State (click pin, Escape, cards inside a pin), Legend, and the contrast tables. Update `README.md` with how to pin and unpin. Verify: every value in DESIGN.md matches `src/style.css` and `src/layout.js`, and the contrast figures come from the 2.3 script.

## 6. Integration check

- [x] 6.1 Full pass on the normal page and in presentation mode (1280×720 and 1920×1080, both palettes): every scenario in this change's two spec deltas, plus a quick regression pass of sort, filter, hover, keyboard focus, touch pin, presenter shortcuts and the auto-cycle. Verify: all scenarios pass, there are no console errors, and `node --test tests/*.mjs` passes.

## Workflow follow-up

- Archive this change once it is reviewed (both target specs are already in `openspec/specs/`).
- On the real projector, check that the usage gradient reads from the back row. If it's too subtle, consider darker base fills in a follow-up change.
