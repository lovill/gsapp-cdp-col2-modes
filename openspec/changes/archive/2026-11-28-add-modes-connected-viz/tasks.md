# Tasks

## 1. Scaffolding

- [x] 1.1 Create `index.html` (loads `src/style.css` and `src/main.js` as a module), `src/main.js` importing pinned D3 v7 from the CDN, empty `src/data.js`, `src/layout.js`, `src/render.js`, and `.nojekyll`. Verify: `python3 -m http.server` then opening `http://localhost:8000` shows the page title and no console errors, and `d3.version` logs 7.x.

## 2. Data loading and validation (`modes-data`)

- [x] 2.1 In `src/data.js`, define the canonical ordered design and computation mode lists exactly as in the spec. Verify with a `node --test` test (`tests/data.test.mjs`) that asserts both lists and their order.
- [x] 2.2 Implement `normalize(rows)` in `src/data.js`. It takes already-parsed row objects (no D3 dependency, so Node can test it) and returns `{ designModes, computationModes, students, links, warnings }` per design D4: whitespace trimming, empty cells skipped, blank rows ignored, unknown names reported with student and column, and same-side duplicates keeping the highest rank plus a warning. Verify: `node --test` covers a single-mode row, a three-mode row, a misspelled mode, a duplicate, and a blank trailing row.
- [x] 2.3 Add a test that runs `normalize` on the real `data/students.csv` (parsed with a minimal splitter in the test) and asserts 25 students, 97 links and zero warnings. Verify: `node --test` passes.
- [x] 2.4 In `src/main.js`, fetch `data/students.csv` with `d3.csv`, pass the rows to `normalize`, and render a warnings banner (collapsed to a count when more than 5) and a fetch-failure message that mentions using a local server. Verify in the browser: temporarily misspell a mode and the banner names student, column and value; rename the CSV and the error message appears. Revert both.

## 3. Layout and static rendering (`modes-connected-view`)

- [x] 3.1 Implement in `src/layout.js` the column x positions and y positions: modes spread evenly over the student-column height, design column with Critique at the top, computation column with Analog at the top. Verify: the page shows three columns with gradient end labels (questioning/resolving, direct/ambient).
- [x] 3.2 Implement the sort key per design D6 (`sortStudents(students, side)`), exported as a pure function. Verify: `node --test` cases for primary-mode grouping, the weighted-mean tie-break (Enabling + Critique sits above plain Enabling when sorted by design), and students missing a side sorting last.
- [x] 3.3 In `src/render.js`, draw the mode pills (design and computation), student pills and threads as horizontal Béziers with rank stroke widths (2.5 / 1.25 / 0.6) and a legend for the three weights. Verify: with the real data, student 1 shows a thick thread to Enabling and thin threads to Problem-solving and Simulating, and Archiving shows exactly one medium thread.
- [x] 3.4 Add mode counts (total and primary) to each pill, computed from the filtered links. Verify: with All, Generating shows 8 total / 1 primary and Archiving shows 1 / 0. Every mode is drawn even at 0.

## 4. Controls

- [x] 4.1 Add the sort toggle ("by design" default / "by computation") with an animated reorder of about 600ms, where threads stay attached during the transition (D7). Verify: toggling moves the pills smoothly, threads never detach, and the order matches the 3.2 tests.
- [x] 4.2 Add the rank filter (Primary / Top 2 / All, default All) that fades threads in and out and updates counts without changing the student order. Verify: Primary shows exactly 50 threads (25 design + 25 computation), All shows 97, and Generating's count goes from 8 to 1 between All and Primary.

## 5. Highlighting

- [x] 5.1 Implement `highlight(nodes, links)` with the dim and hot classes, and student hover per D8. Verify: hovering student 20 emphasises Enabling, Advocacy / activist and Generating plus its 3 threads, and everything else dims. Leaving clears it.
- [x] 5.2 Implement mode hover, including the opposite-column reach, respecting the current filter. Verify: with Primary, hovering Mapping emphasises students 2, 8, 12 and 17, and their rank-1 design modes (Participatory, Investigative / evidentiary, Advocacy / activist, Informational / educational). A zero-count mode highlights only itself.
- [x] 5.3 Implement thread hover with a tooltip `student · mode · rank N`. Verify: hovering the student 1 to Simulating thread shows "student 1 · Simulating · rank 3".
- [x] 5.4 Add keyboard focus (`tabindex`, `aria-label`, focus and blur calling the hover handlers) and tap-to-toggle on touch with a background tap to clear. Verify: tabbing through modes applies the highlights, and in the browser's device emulation, tapping a student highlights it and tapping empty space clears it.

## 6. Documentation

- [x] 6.1 Add `README.md` covering the purpose, the CSV format (columns, ranks, allowed mode names), local preview with `python3 -m http.server`, running the tests with `node --test`, and the Pages setup. Verify: following the README from a fresh clone gives a working local preview and passing tests.

## 7. Visual language (Night canopy, D5 and D10)

- [x] 7.1 Rewrite `src/style.css` on the `DESIGN.md` tokens: Night canopy colours, the Inter / Inter Tight / Cormorant Garamond type scale, capsule segmented toggles, inverted tooltip, 12px-radius warning and error panels, threads at 0.42 resting opacity, and `color-scheme: dark`. Verify: `node --test tests/*.mjs` still passes (16 tests).
- [x] 7.2 Load the three Google Fonts in `index.html` and declare `color-scheme` and `theme-color`.
- [x] 7.3 Make mode pills fully rounded in `src/render.js` (`rx` = height / 2) and inset the label, bar and count by 18 units.
- [x] 7.4 Check in the browser: every mode label fits inside its pill (the longest is "Investigative / evidentiary"), the toggles, tooltip and warning banner match DESIGN.md, and the highlight still fades unconnected elements to 0.18.

## Workflow follow-up

Deferred by decision on 2026-11-25: publishing waits until the project is complete, and the site is previewed locally for now.

- Publish: enable GitHub Pages (Deploy from a branch: `main` / root) after merge, then check that the published URL renders the diagram from `data/students.csv`.
- Projector pass: moved to the `add-presentation-mode` change (fit to 1280×720, projection weights and palette).
- Archive the change after review.
