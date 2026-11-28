# Proposal

## Why

The class map will be projected to introduce the class to a group of external critics, and then left on screen before the individual presentations start. The current page doesn't work for that. At 1280×720 only about half the chart is visible, the dark Night canopy theme washes out in a lit room, rank-3 threads are too faint to project, and nothing on screen explains how to read the map to people who haven't seen it.

## What Changes

- Add a **presentation mode**, entered with a "Present" button or a `#present` link and left with Escape or an "Exit" control. It changes the screen view only. The normal page is unaffected.
- In presentation mode, the whole chart fits in a 16:9 window with no scrolling, using a wide layout instead of shrinking the normal one.
- Presentation mode uses the light **Day canopy** palette by default, because the room will probably be lit. A "lights down" switch changes to Night canopy.
- Presentation mode shows a one-line reading key, larger column titles and axis captions, heavier thread weights and a larger tooltip, so the map can be read from across the room by people new to it.
- Add keyboard shortcuts in presentation mode for the existing controls: `1` / `2` / `3` for the rank filter and `D` / `C` for the sort. The presenter can then build up the view while talking, for example Primary first and then All.
- Add an **auto-cycle**: when presentation mode has been left alone, the view highlights each student in turn, using the existing hover highlight, so the screen stays readable and alive between the introduction and the presentations. Any key press, click or pointer movement stops it.
- Update `DESIGN.md`: Day canopy goes from "retired" to the projection palette, and the presentation components (reading key, presentation sizes, cycle) are documented.

## Capabilities

### New Capabilities
- `presentation-mode`: Showing the class map for projection: entering and leaving the mode, fitting to a 16:9 screen, the projection palette and legibility, presenter keyboard shortcuts, and the idle auto-cycle of highlights.

### Modified Capabilities
- None. The normal view's requirements (`modes-connected-view`, still in the unarchived change `add-modes-connected-viz`) don't change. Presentation mode reuses its sort, filter and highlight behaviour as they are.

## Impact

- `index.html`: Present button, presentation strip (title, reading key, controls, lights switch, exit).
- `src/style.css`: Day canopy tokens and presentation sizes under a presentation class.
- `src/layout.js`: a second, wide geometry for 16:9.
- `src/render.js`: rebuilding the view for a given geometry, and a hook for the cycle to drive the highlight.
- `src/main.js`: mode state, `#present` routing, keyboard shortcuts, idle timer and cycle.
- `DESIGN.md`: projection palette and presentation components.
- No new dependencies. Archive order: `add-modes-connected-viz` should be archived first, so the base view's spec exists before this one.
