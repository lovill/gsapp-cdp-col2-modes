# Proposal

## Why

The Week 8 positioning workshop produced a dataset of each student's ranked modes of design and computation (`data/students.csv`, up to three per side). The class needs a shared, explorable view of that landscape for discussion and desk crits. The workshop's "two lists, connected" layout was only mocked up, and a static image can't show 97 threads clearly.

## What Changes

- Add a static, interactive web page that renders the class as three columns: modes of design, students, modes of computation. Each student is linked by threads to each of their ranked modes.
- Encode mode rank (1–3) as thread weight.
- Add a toggle that sorts the student column by design or by computation.
- Add a rank filter (Primary / Top 2 / All) so the primary-only view can be compared with the full blend.
- Highlight on hover: hovering a student, a mode or a thread emphasises connected threads and elements, and fades everything else.
- Load `data/students.csv` at runtime and report unknown mode names visibly, so the data can be edited without code changes.
- Publish the page with GitHub Pages, with no build step.

## Capabilities

### New Capabilities
- `modes-data`: Loading, parsing and validating the student modes dataset (ranked design and computation modes, canonical ordered mode lists).
- `modes-connected-view`: The interactive three-column connected visualization: layout, rank encoding, sort toggle, rank filter, hover highlighting and mode counts.

### Modified Capabilities
- None.

## Impact

- New files: `index.html`, `src/` (script and styles) at the repo root.
- New dependency: D3, loaded from a CDN as an ES module; no package manager or build.
- `data/students.csv` becomes a runtime input; its column format (`design mode 1..3`, `computation mode 1..3`) becomes a contract.
- GitHub Pages must be enabled for the repository. The deployment approach (serve the repo root vs. deploy only the site files through GitHub Actions) is decided in the design.
