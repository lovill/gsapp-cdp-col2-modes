# Proposal

## Why

`data/students.csv` now gives each student a `project title` and a one-sentence `project brief`. The map ignores both, so the middle column shows only placeholder names. Critics have no way to see what each student is working on. The names will be replaced by real student names, but the project is what a visiting critic needs to read first.

## What Changes

- Read two new CSV columns, `project title` and `project brief`. Both are optional per row. An older CSV without these columns still loads.
- **Student pill (normal view):** the project title becomes the main label, with the student's name in smaller, muted type on a second line inside the same pill. Pills, rows and the student column get bigger to fit, so the page gets taller.
- **Student pill (presentation mode):** shows the project title only, on one line, so all 25 students still fit a 16:9 screen at projection sizes. The name appears in the auto-cycle caption.
- **Project brief card:** a new card that shows only the project brief. It appears next to a student's pill when the student is hovered, focused or pinned, and in presentation mode for each student the auto-cycle highlights. A student with no brief gets no card.
- **Auto-cycle caption:** changes from listing the student's modes to "project title · student name", since the threads already show the modes.
- **Thread tooltip:** names the project title and the student name, as well as the mode and rank.
- **Sort tie-break:** students who tie on mode position are ordered by project title instead of by name.
- **Screen readers:** a student's accessible name includes the project title, the student name and the brief.
- Update `README.md` (new columns, quoting fields that contain commas) and `DESIGN.md` (two-line student pill, the presentation pill, the brief card).

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `modes-data`: the CSV column format adds optional `project title` and `project brief` columns.
- `modes-connected-view`: the student pill's content, the new project brief card, the thread tooltip text, the student's accessible name and the sort tie-break.
- `presentation-mode`: title-only student pills, the legibility requirement for those labels, the auto-cycle caption, and the brief card shown during the cycle.

None of these three capabilities is in `openspec/specs/` yet. `modes-data` and `modes-connected-view` are in the unarchived change `add-modes-connected-viz`, and `presentation-mode` is in `add-presentation-mode`. Both of those changes have to be archived before this one, so the requirements modified here exist in the main specs.

## Impact

- `data/students.csv`: already has the new columns. No further data changes.
- `src/data.js`: reads the title and brief, and keeps the student name separate from the label shown on the pill.
- `src/layout.js`: page geometry (wider student column, two-line pill, taller rows) and presentation geometry (wider student column); title-based tie-break.
- `src/render.js`: two-line or title-only pill, the brief card, thread tooltip text, accessible names, and a hook for the cycle to show the card.
- `src/present.js`: new cycle caption; shows the card during the cycle.
- `index.html`, `src/style.css`: the card element and its styles; pill type styles for both views and both palettes.
- `tests/`: data, layout and caption tests updated. The test helper's CSV splitter can't handle quoted fields, so it changes too.
- `README.md`, `DESIGN.md`.
- No new dependencies.
