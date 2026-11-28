# Tasks

## 1. Data model (`src/data.js`, `tests/data.test.mjs`, `README.md`; design D1, D6)

- [x] 1.1 Make `normalize()` produce `name`, `title`, `brief` and `label` (`title || name`) for each student, trimmed, with `''` for missing cells or columns. Warnings keep using `name`. Verify with new `tests/data.test.mjs` cases: student 7 gives name `student 7`, title `Shadow Zoning` and its brief; a row with no title has `label === name`; rows without the two columns load with empty title and brief and no warnings.
- [x] 1.2 Replace the test helper's `split(',')` with a parser that handles double-quoted fields (commas inside quotes, `""` as a quote). Verify: a test with `"Maps, stories and sensors for one block."` as the brief reads it intact and still reads the mode columns after it; the existing test that loads the real `data/students.csv` passes.
- [x] 1.3 Update `README.md` "Editing the data": the new header and example rows, what the title and brief are used for, the guidance to keep titles to about 28 characters, and to wrap any field containing a comma in double quotes. Verify: the README example header matches `data/students.csv` exactly.

## 2. Layout (`src/layout.js`, `tests/layout.test.mjs`; design D2, D3)

- [x] 2.1 Change the page geometry: student column x 395, w 210; pill height 34; row height 40; title and name baselines 15 and 28. Change the presentation geometry: student column x 640, w 280, everything else unchanged. Verify with `tests/layout.test.mjs`: 25 students don't overlap in either variant (row step ≥ pill height); the student column is still centred between the mode columns; presentation still fits 25 students and 10 modes inside the 1560 × 800 viewBox.
- [x] 2.2 Make sure the sort tie-break uses `label`. Verify with a layout test: Listening Stoops and Permit Pilot (both only Enabling on design) come out in that order "by design", and a student with no title is ordered by name.

## 3. Student pill and accessible name (`src/render.js`, `src/style.css`; design D2, D3, D5)

- [x] 3.1 Draw the pill from the geometry. On the page, a student with a title gets the title line plus a name line; without a title, a single centred label line. In presentation mode, a single `label` line only. Add the `.student-title` and `.student-name` styles and the `--student-name-ink` token in Night, Day and lights-down, with the presentation title at 17.5u and weight 500. Verify in the browser: student 10 reads "Routes of Least Resistance" over "student 10" on the page, and only the title in `#present`; that title fits with clear space at both ends in both views; blanking one title in the CSV shows the name alone in the pill.
- [x] 3.2 Update the student `aria-label` to title, name, brief, then modes, and the thread tooltip to `title · name · mode · rank N`. Verify in the browser: the accessibility tree shows student 7's full name with Shadow Zoning and its brief; hovering the thread from student 1 to Simulating shows "Impossible Gardens · student 1 · Simulating · rank 3".

## 4. Brief card (`index.html`, `src/render.js`, `src/style.css`; design D4)

- [x] 4.1 Add `#brief-card` to `index.html`. In `render.js`, show it on every student highlight (hover, focus, pin and `highlightStudent`) with `textContent = brief`, hide it on clear, on mode and thread highlights, on `destroy()`, and when the brief is empty. Verify against the scenarios in `modes-connected-view` "Project brief card": "Hover shows the brief", "Card follows the highlight", "Keyboard and touch", "No brief" and "Mode hover shows no card".
- [x] 4.2 Position the card from the pill's bounding rectangle: 12px to the right and vertically centred, flipped to the left if it would overflow, clamped inside the chart. Style it per D4 for the page and for `html.present` in both palettes. Verify in DevTools: at 1000px and 1440px wide the card for the top and bottom students stays fully visible; in presentation mode at 1280×720 the card text is ≥ 15px, and it flips correctly with lights down.

## 5. Presentation mode (`src/present.js`, `tests/present.test.mjs`, `README.md`; design D4, D5)

- [x] 5.1 Change `cycleCaption(student)` to `title · name` (or just `name`) and drop the `maxRank` argument at the call site. Update `tests/present.test.mjs`: student 10 gives "Routes of Least Resistance · student 10", and a student with no title gives just the name. Verify: `node --test tests/*.mjs` passes.
- [x] 5.2 Check the cycle with `index.html?idle=3&dwell=1#present`: each cycled student shows the new caption and its brief card, the card moves as the cycle advances, and it disappears when the pointer moves. Update the README's auto-cycle line ("with their project and name written under the title, and the brief beside them"). Verify against the scenarios in `presentation-mode` "Cycle shows the brief", "Cycle stops" and "Caption content".

## 6. DESIGN.md (design D7)

- [x] 6.1 Update the Student Pill component, the type scale (`student-title`, `student-name`), the colour tokens and contrast tables (`--student-name-ink` in both palettes), the new Brief Card component, and the presentation sizes table and caption example. Verify: the contrast for name ink and card text is ≥ 4.5 : 1 in both palettes, recomputed with a contrast script, and every size and colour in DESIGN.md matches `src/style.css` and `src/layout.js`.

## 7. Integration check

- [x] 7.1 Full pass in Chrome on the normal page and in presentation mode at 1280×720 and 1920×1080, in both palettes: every spec scenario in this change's three spec deltas, plus a quick pass of sort, filter, hover, keyboard focus, touch pin, presenter shortcuts and lights down to confirm nothing else changed. Verify: all scenarios pass, there are no console errors, presentation mode has no scrollbars, and `node --test tests/*.mjs` passes.

## Workflow follow-up

- Archive `add-modes-connected-viz` first, then `add-presentation-mode`, then this change, so `modes-data`, `modes-connected-view` and `presentation-mode` exist in the main specs before this change modifies them.
- When real student names replace the placeholders, check the longest name in the page pill's second line (210u at 10px).
