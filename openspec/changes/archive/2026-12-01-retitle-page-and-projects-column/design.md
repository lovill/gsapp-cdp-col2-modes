# Design

## Context

- The title "Modes of design and computation" appears in three places in `index.html`: `<title>`, the `<h1>` in `.page-header`, and `.present-title` in the presentation strip.
  - The `<h1>` is Inter Tight 700 at 56px (32px under 640px) with `text-wrap: balance`.
  - `.present-title` is 24px and shares row 1 of the strip with the controls.
- The subtitle is `<p class="lede">` under the `<h1>`. `.page-header` is a flex column with a 14px gap.
  - `.lede` is used nowhere else.
  - The presentation reading key (`.present-key`) has its own styles and is not affected.
- The middle column header comes from the `heads` array in `src/render.js` (`title: 'Students'`), and is used by both layouts.

## Goals / Non-Goals

**Goals:**
- One title string, used everywhere the page names itself.
- A masthead that is just the title.

**Non-Goals:**
- Renaming "students" elsewhere: the "Sort students" control, the SVG's accessible name, tooltips and docs that talk about students as people. The column shows projects, but the people are still students.
- Changing the presentation reading key.
- Renaming the repository or the `gsapp-cdp-col2-students-modes-viz` folder.

## Decisions

### D1. Title text, kept as written
The title is written exactly as given, "CDP Col2 FA26: Modes of Design & Computation", with title case and an ampersand. In the HTML it is `&amp;`.

It no longer matches the sentence case used for the column headers ("Modes of design"). That's intended: the title is a proper name, and the headers are labels.

### D2. Remove the lede, not just hide it
Delete the `<p class="lede">` element and the `.lede` CSS rule. With the masthead holding one child, the 14px gap has no effect, and `.page-header` keeps its 48px bottom margin to the controls.

`DESIGN.md` drops the lede from the masthead, the type roles (Cormorant Garamond is then used only for the presentation reading key and the brief card) and the `--text-lede` tokens.

*Alternative:* keep a shorter lede ("CDP Colloquium 2 · Positioning"). Rejected: the user asked for no subtitle, and the new title already names the course.

### D3. Presentation title on one line
At 24px, the new title is about 520px wide. Row 1 of the strip wraps (`flex-wrap: wrap`), so if title and controls don't fit together at 1280px, the controls drop to a new line and push the chart down. Check at 1280×720. If it wraps, reduce `.present-title` to 22px or tighten the controls' gap rather than truncate the title.

### D4. Column header
Change `title: 'Students'` to `title: 'Projects'` in `src/render.js`. The header is centred over the student column, so its length doesn't matter.

## Risks / Trade-offs

- [Losing the lede removes the on-page "hover, tap or tab" hint] → The README keeps the instructions, and hovering is the expected interaction for a chart. The presentation reading key is unchanged.
- [A 45-character title at 56px wraps to two lines on the page] → `text-wrap: balance` splits it evenly. That's acceptable for a masthead.

## Migration Plan

No data changes. To roll back, revert the change.
