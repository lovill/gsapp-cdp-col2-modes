# Proposal

## Why

Using the map with real projects has shown three problems:
- The brief card is 260px wide and sits to the right of the student's pill, so it covers the computation column, where you are reading the modes.
- There is no way to keep a mode's highlight and then read the briefs of the students connected to it. A mouse click pins nothing on the normal page, and while a highlight is pinned, hovering does nothing.
- How heavily each mode is used is only shown by a thin 5px bar and small numbers, which are easy to miss on screen and lost on a projector.

## What Changes

- **Brief card stays clear of the mode columns.** The card is placed in the corridor between the two mode columns: centred under the student's pill, or above it when there isn't room below. It never covers either mode column. It may cover neighbouring students and threads, and doesn't take pointer events.
- **Card shows the student's name.** A small name line goes above the brief. This matters most in presentation mode, where pills show only the project title.
- **Click to pin on the normal page.** A mouse click on a mode, student or thread pins its highlight, as a touch tap already does. Clicking the same element or empty space, or pressing Escape on the normal page, unpins it.
- **Browse briefs inside a pinned highlight.** While a highlight is pinned, hovering or tabbing to a student that is part of it shows that student's card without changing the pinned highlight. Students outside the highlight do nothing.
- **Usage gradient on mode pills.** Each mode's fill brightens toward its stroke colour in proportion to how many students use it under the current rank filter, on one scale shared by both columns. The in-pill count bar is removed. The count text switches to the label ink so it stays readable on the brighter fills. The legend's bar sample becomes a "fewer → more students" fill sample.
- Update `DESIGN.md` (mode pill, brief card, legend, pin behaviour) and `README.md` (click to pin, Escape).

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `modes-connected-view`:
  - brief card position and content;
  - mode counts (the fill gradient replaces the bar);
  - pinning by mouse click and Escape on the normal page;
  - a new requirement for showing cards inside a pinned highlight;
  - a new requirement for the usage gradient.
- `presentation-mode`: the card shown during the auto-cycle includes the name, with minimum text sizes for projection.

## Impact

- `src/render.js`:
  - card placement in the corridor and the card's name line;
  - hovering and focusing students while a highlight is pinned;
  - usage level per mode in place of the count bars;
  - an `unpin()` method on the view.
- `src/layout.js`: pure helpers for the usage level and the card position, so both can be unit tested.
- `src/main.js`: click-to-pin on the normal page and Escape to unpin.
- `src/style.css`: gradient fills with per-palette limits, count text colour, card name line, legend sample.
- `index.html`: legend sample, and the card's two-part content.
- `tests/layout.test.mjs`, `DESIGN.md`, `README.md`.
- No new dependencies and no data changes.
