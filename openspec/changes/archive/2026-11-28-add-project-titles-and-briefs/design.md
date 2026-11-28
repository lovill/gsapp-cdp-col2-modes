# Design

## Context

- `normalize()` in `src/data.js` reads `student` and the six mode columns and ignores the rest, so the new columns are already in the file but nothing reads them. Each student has one `label` (the `student` value). It is used for the pill text, the sort tie-break, the thread tooltip, the accessible name, warnings and the cycle caption.
- Student pills are single-line SVG `<text>`, centred, with no wrapping or measuring. The page pill is 150 × 20u at 12px. The presentation pill is 200 × 23u at 17.5u.
- The longest title, "Routes of Least Resistance" (26 characters), is about 180u wide at 12.5px Inter 500, and about 245u at 17.5u. It fits neither pill today.
- Briefs run 75–119 characters. They can't fit in a pill at any size, so they need their own surface.
- Presentation mode has 640u of body height for 25 students (25.6u per row), so a two-line pill doesn't fit there. That's why the user chose title-only pills in presentation mode.
- The thread tooltip is an HTML element positioned with `position: fixed`, on a single line (`white-space: nowrap`). The auto-cycle calls `view.highlightStudent(id)`, which uses the same highlight as hovering.
- `tests/data.test.mjs` parses the real CSV with a naive `split(',')`, which breaks as soon as a brief contains a quoted comma.

## Goals / Non-Goals

**Goals:**
- Make the project the main thing each student pill says, in both views.
- Show the brief on demand, with one mechanism for hover, focus, pin and the auto-cycle.
- Keep presentation mode within its 16:9, no-scroll and legibility requirements.

**Non-Goals:**
- Fitting text automatically (shrinking or wrapping titles that are too long). Titles are short, and the data-editing guidance caps their length instead.
- Showing modes in the brief card. The highlighted threads already show them.
- Search or filter by project, or a list view of briefs.
- Real student names. They'll be swapped into the CSV later with no code change.

## Decisions

### D1. Student data model: name, title, brief, label
`normalize()` produces `{ id, name, title, brief, label, design, computation }`:
- `name` is the trimmed `student` value, with the existing `row N` fallback.
- `title` and `brief` are trimmed, and `''` when the cell or the column is missing.
- `label` is `title || name`. It is the one string used as the main visible identity: the main pill line, the sort tie-break and the start of the captions.

Warnings use `name`, because the person editing the CSV finds rows by the `student` column. Keeping a derived `label` means `sortStudents()` and most call sites need no change. Only the places that show the name *as well as* the label change.

*Alternative:* store only `name`, `title` and `brief`, and work out the display text at every call site. Rejected because the `title || name` fallback would be repeated in four or more places.

### D2. Page geometry: two-line pill, wider column, taller rows
`geometry(..., 'page')` changes from `students: { x: 425, w: 150 }`, pill height 20 and row height 28 to:

| Value | Now | New |
|---|---|---|
| student column | x 425, w 150 | x 395, w 210 (still centred on 500) |
| student pill height | 20 | 34 |
| row height | 28 | 40 (25 students → 1000u body; modes spread over the same height) |
| title baseline / name baseline | 14 / — | 15 / 28 |

The title is Inter 500 at 12.5px in student ink. The name is Inter 400 at 10px in a new `--student-name-ink` token, a dimmer version of the student ink, so it reads as secondary. Its value is chosen per palette so it still meets 4.5 : 1 on the student pill fill, and it is added to DESIGN.md's contrast table. Thread space between the columns goes from about 195u to 165u per side, which is still clearly readable. When a student has no title, the pill uses the single-line layout: `label` (the name) centred vertically in the title style, and no second line.

*Alternative:* keep 28u rows and put the title and name on one line. Rejected because real names are probably longer than "student 10", and a one-line pill would need about 330u, squeezing the threads.

### D3. Presentation geometry: title-only, wider pill, same height
`geometry(..., 'present')` changes `students: { x: 680, w: 200 }` to `{ x: 640, w: 280 }`, keeping the centre at 780. The pill height stays 23 and the label stays 17.5u, now Inter 500. The renderer draws only `label`, and never the name line, when `g.variant === 'present'`. The pill-content choice comes from the geometry, not a separate flag, because a view is always rebuilt with the geometry for its mode. Thread space goes from about 310u to 270u per side.

### D4. Brief card: one HTML element that follows the student highlight
- **Element:** one `<div id="brief-card" class="brief-card" hidden>` in `index.html`, next to `#tooltip`, with `position: fixed` and `pointer-events: none`. HTML rather than SVG, so the text wraps by itself.
- **When it shows:** the view shows the card whenever it applies a *student* highlight, by any route: hover, focus, pin, or `highlightStudent(id)` from the cycle. It hides the card whenever it clears a highlight or applies a mode or thread highlight. Since the auto-cycle already highlights through `highlightStudent`, it gets the card without any change to `present.js`. That makes the requirement "brief card during the auto-cycle" mostly free.
- **Content:** `textContent = student.brief`. When the brief is empty the card stays hidden.
- **Position:** from the pill's `getBoundingClientRect()`, so it's correct at any viewBox scale. The card goes 12px to the right of the pill and is vertically centred on it. If it would overflow the chart's right edge, it goes on the left instead. Its vertical position is clamped to the chart's visible bounds. It's placed again after a sort transition only if it's still showing. In practice a sort clears the highlight, so the card hides.
- **Style:** Cormorant Garamond 300 (the lede's serif, so the brief reads as prose next to the sans labels) at 18px with line-height 1.2 on the page, and 22px in presentation mode (at least 15px at 1280×720, since this is HTML pixels, not SVG units). Width 260px on the page and 340px in presentation mode. Background `--bg`, text `--ink`, a 0.75px `--student-stroke` border so it reads as part of the student, and a 12px radius like the warning panel. Both palettes reuse pairs whose contrast DESIGN.md already lists.
- **Over threads:** the card sits over the computation-side threads while it shows. That's acceptable because it only appears while a student is highlighted and the other threads are faded.

*Alternatives:*
- Put the brief inside the existing thread tooltip. Rejected: that tooltip is one line, follows the pointer, and is about threads.
- A fixed side panel. Rejected: it takes width the three columns need, and in presentation mode it fights the 16:9 fit.

### D5. Captions and accessible names
- **Cycle caption:** `cycleCaption(student)` returns `title · name`, or just `name` when there's no title. It no longer takes `maxRank`, and the call site in `present.js` drops it.
- **Thread tooltip:** `title · name · mode · rank N`, dropping `title ·` when there's no title.
- **Student `aria-label`:** `"{title}, {name}. {brief} Design: … Computation: …"`, leaving out empty parts.

### D6. CSV parsing and the test helper
The page already parses the CSV with `d3.csv`, which handles quoted fields, so it needs no change. The test helper in `tests/data.test.mjs` gets a small parser that understands double-quoted fields, with `""` as an escaped quote and commas inside quotes. A test covers a quoted brief containing a comma. The README tells editors to wrap a field in double quotes if it contains a comma, and to keep titles to about 28 characters or fewer.

### D7. DESIGN.md
- Student Pill component: two lines (title 12.5px Inter 500, name 10px muted), 210 × 34u, and the single-line fallback when there's no title.
- Type scale: `student-label` becomes `student-title` (12.5px/500), and a new `student-name` (10px/400) is added. The `--student-name-ink` colour token is added to both palettes and to the contrast tables.
- New **Brief Card** component (D4).
- Presentation: the pill becomes 280 × 23 with a 17.5u title at 500; the cycle caption example becomes "Routes of Least Resistance · student 10"; add the card size of 22px and width 340px.

## Risks / Trade-offs

- [Real names or future titles longer than the pills allow; SVG text doesn't wrap or clip] → The README caps titles at about 28 characters. The task checks the longest current title in both views. Names are on the smaller line and have the 210u page pill to themselves. A name too long for it is a known limit that can be revisited when real names arrive.
- [The page gets about 300u taller (body 700 → 1000u), so it scrolls more on a laptop] → Accepted. Presentation mode is the one that fits a screen.
- [The card covers some threads on the right] → Only while a student is highlighted, when those threads are already faded. It flips left near the edge.
- [A two-line pill makes the 20 → 34u hit target and the focus ring taller] → That's a benefit for touch, and no change is needed.
- [The archive order depends on two unarchived changes] → Archive `add-modes-connected-viz`, then `add-presentation-mode`, then this change.

## Migration Plan

No data migration: `data/students.csv` already has the columns, and an older file without them still loads (D1). To roll back, revert the change. The CSV can keep the extra columns either way.
