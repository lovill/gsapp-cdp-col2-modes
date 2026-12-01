# Proposal

## Why

The page needs the course's own name and a simpler masthead for FA26. The middle column now shows project titles first, so "Projects" describes it better than "Students".

## What Changes

- **Title** becomes "CDP Col2 FA26: Modes of Design & Computation". It is used for the page heading, the browser tab and the presentation strip, which currently all say "Modes of design and computation".
- **Subtitle removed.** The lede under the title ("CDP Colloquium 2 · Positioning. Each student is connected …") is deleted. The masthead is the title alone. How to use the map stays in the README.
- **Middle column header** becomes "Projects" instead of "Students", on the page and in presentation mode.
- Update `DESIGN.md` (masthead, type roles, layout) and `README.md` (heading).

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `modes-connected-view`:
  - the three-column layout names its column headers, with "Projects" in the middle;
  - a new requirement for the page title and a masthead with no subtitle.

## Impact

- `index.html`: `<title>`, `<h1>`, the `.lede` paragraph (removed), `.present-title`.
- `src/render.js`: the middle column header text.
- `src/style.css`: the now-unused `.lede` rule, and the masthead gap.
- `DESIGN.md`, `README.md`.
- No data, behaviour or dependency changes. Control labels such as "Sort students" and accessible names that say "students" are not changed.
