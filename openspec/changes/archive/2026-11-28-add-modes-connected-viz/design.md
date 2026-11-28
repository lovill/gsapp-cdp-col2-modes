# Design

## Context

The repository holds only data (`data/students.csv`, 25 students, up to three ranked modes per side, 97 threads in total) and workshop reference material. There is no existing code, build tooling or deployment. The layout follows the "two lists, connected" mock in `reference/positioning-workshop-chat-export/images/12-two-lists-connected-class-mock.svg`, which has the same three columns and primary/secondary line weights. See proposal.md for motivation and the specs for the required behavior.

The site is maintained by an instructor and edited occasionally (mostly the CSV), so it should need no toolchain.

## Goals / Non-Goals

**Goals:**
- Zero-build static site: open the repo, edit the CSV or JS, push, done.
- Readable at about 25 students and about 100 threads on a laptop and a classroom projector.
- Visual language defined by `DESIGN.md` ("Night canopy"): a dark ground, canopy-green design pills, river-turquoise computation pills, sunlit yellow-green student pills and sunlit threads, all taken from `reference/palette-river-canopy.png`. The workshop mock's layout (three columns, curved threads, rank weights) is kept. Its purple, teal and coral colours are replaced.

**Non-Goals:**
- Precedents, "shares a precedent" marks, or editing data in the browser.
- Mobile-optimised layout beyond staying usable (the view may scroll horizontally on narrow screens).
- Persisting the toggle or filter state in the URL (possible later, not needed now).
- Showing student names other than as written in the CSV; the `student` column is shown verbatim.

## Decisions

### D1. Plain HTML + D3 as an ES module from a CDN, no build
`index.html` loads `src/main.js` as `type="module"`, which imports D3 v7 from a pinned CDN URL (for example `https://cdn.jsdelivr.net/npm/d3@7/+esm`).
- *Why:* nothing to install. GitHub Pages serves the files as they are, and the diagram is small enough that a framework adds nothing.
- *Alternatives:* a Vite/React or Svelte app, rejected because it adds a build and a deploy step for a single view. A Claude artifact was rejected because it moves the data out of the repo.

### D2. File layout at the repo root
```
index.html
src/main.js       data load, state, wiring of controls
src/data.js       mode lists, CSV parsing, validation -> { students, links, warnings }
src/layout.js     column positions, sort ordering
src/render.js     SVG drawing, transitions, highlight
src/style.css
data/students.csv (existing)
.nojekyll
```
- *Why:* splitting by concern keeps `data.js` testable on its own (pure functions), while staying small.

### D3. Hosting: GitHub Pages served from the `main` branch root
Pages serves `/` on `main`, and `.nojekyll` disables Jekyll processing. The page fetches `data/students.csv` by relative URL.
- *Why:* simplest option. The CSV stays where it is, with no workflow to maintain.
- *Trade-off:* `reference/` and `openspec/` are also publicly reachable. They contain no student-identifying data (the dataset already uses "student N" labels).
- *Alternative:* a GitHub Actions workflow that copies only `index.html`, `src/` and `data/` into a Pages artifact. It's easy to switch to later without touching the app code.

### D4. Data model
`data.js` normalises the CSV into:
- `designModes` / `computationModes`: canonical ordered arrays (spec order). Each item is `{ id, label, side, index }`.
- `students`: `{ id, label, design: [{mode, rank}], computation: [{mode, rank}] }`.
- `links`: a flat array `{ student, mode, side, rank }`, the single source for threads, counts and adjacency.
- `warnings`: `{ student, column, value, kind: 'unknown' | 'duplicate' }`.

Filtering by rank is `links.filter(l => l.rank <= maxRank)`. Counts and hover adjacency are derived from the filtered links, so all three stay consistent automatically.

### D5. Geometry and drawing
- One SVG with a `viewBox`, scaled to the container width. Fixed row spacing: mode columns spread evenly over the same height as the student column (25 rows), so the outer columns stay aligned with the middle as students are added.
- Threads are horizontal cubic Béziers (`d3.linkHorizontal`) from a pill's edge to the student pill's edge, as in the mock.
- Stroke widths: rank 1 = 2.5px, rank 2 = 1.25px, rank 3 = 0.6px. Sunlit Thread (`#9cbf45`) at 0.42 opacity on the Night Ground, so overlaps build up brightness. The resting opacity is lower than on a light ground because thin bright lines bloom on dark.
- Mode counts are a small numeric label plus a thin bar inside the pill (total length at 35% of the stroke colour, with a solid primary segment).
- All pills are fully rounded (`rx` = height / 2). Mode pill contents are inset 18 units so the label, bar and count clear the rounded ends.

### D6. Sort key
For side S, each student's key is `[indexOf(rank1 mode), weightedMean, label]`, where `weightedMean = Σ w(rank)·index(mode) / Σ w(rank)` over all their S modes, with `w = {1:3, 2:2, 3:1}`. Indices follow the visual top-to-bottom order of S's column, so ties drift toward the side their secondary modes lean. Students with no mode on side S sort last.
- *Alternative:* barycentre or crossing-minimisation sorting gives fewer crossings, but it has no reading order and the order jumps when the data changes. Rejected.

### D7. Transitions
Sort changes run a single D3 transition of about 600ms. Student pills translate in y, and threads re-interpolate their path `d` using the same eased time, so they stay attached. The rank filter fades threads in and out (about 200ms) and doesn't move anything.

### D8. Highlight model
All highlight states reduce to one function `highlight(nodeSet, linkSet)`. It toggles an `.is-dim` class on everything else and `.is-hot` on the sets.
- Student: their filtered links plus the modes those links reach.
- Mode: its filtered links, those students, and those students' filtered links and modes on the opposite side. Same-side links of those students aren't included, to keep the cross-column read clean.
- Thread: itself, its student and its mode, plus a tooltip `student · mode · rank N`.

Pointer events use `pointerenter` and `pointerleave`. `focus` and `blur` call the same handlers. Tap-toggle on touch is handled by a `pointerup` with `pointerType === 'touch'` plus a background tap to clear. Student and mode groups get `tabindex="0"` and an `aria-label` that includes their connections.

### D9. Error surfaces
A banner above the SVG lists data warnings (collapsed to a count when there are more than 5). A fetch failure replaces the SVG with an error message. Nothing fails silently.

### D10. Colours and type live in CSS, following `DESIGN.md`
`DESIGN.md` is the source of truth for colours, type, spacing and component styling. `src/style.css` declares its tokens as CSS custom properties, and `src/render.js` only assigns classes (plus geometry and rank stroke widths). `index.html` loads Inter, Inter Tight and Cormorant Garamond from Google Fonts and declares `color-scheme: dark`.
- *Why:* a theme change, or a second theme, is a CSS-only change. The presentation mode (separate change `add-presentation-mode`) relies on this.
- *Alternative:* colours in a JS config passed to the renderer. Rejected because it duplicates DESIGN.md's tokens in a second place.

## Risks / Trade-offs

- [Thread clutter at "All" (about 100 curves)] → Rank weights plus low opacity, with hover as the main reading tool. The Primary filter is one click away.
- [CDN unavailable in class] → Pin the D3 version. A fallback is to vendor `d3.min.js` into `src/vendor/` if this proves to be a problem.
- [Opening `index.html` via `file://` fails because `fetch` is blocked] → Document `python3 -m http.server` for local preview, and mention this in the fetch-error message.
- [Projector legibility of 0.6px rank-3 lines] → This is more likely now: on the dark ground at 0.42 opacity, rank-3 threads come out at about 2.3 : 1 against the background before anti-aliasing. The projected case is handled by the presentation mode in `add-presentation-mode` (heavier weights, light palette). On laptops the current weights stay.
- [Dark theme in a lit room] → A projector can't show true black, so the Night Ground washes out to grey-green with the lights on. The colloquium will probably have the lights on, so projection uses the Day canopy palette (see `add-presentation-mode`).
- [Public exposure of reference material under root hosting] → Accepted for now. Switching to the Actions deploy described in D3 is a contained change.

## Migration Plan

1. Merge the implementation to `main`.
2. In the repo settings, set Pages to "Deploy from a branch", `main` / root.
3. Check that the published URL loads the CSV and the diagram. Rollback is disabling Pages or reverting the merge.

## Open Questions

- None. Colours and count-bar styling were settled by `DESIGN.md` (D5, D10).
