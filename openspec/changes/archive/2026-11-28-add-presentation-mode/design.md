# Design

## Context

See proposal.md (Why) and `specs/presentation-mode/spec.md` for the required behaviour. This builds on the view from `add-modes-connected-viz`:

- `createView()` in `src/render.js` builds one SVG from a fixed `geometry()` (1000 × 844 units, close to square). It holds sort, filter and pin state internally, and exposes only `setSort` and `setRankFilter`.
- All colour and type size come from CSS classes and custom properties (that change's D10). Thread widths are SVG attributes, which CSS can override.
- Pinning a highlight exists, but only for touch (`pointerup` with `pointerType === 'touch'`).
- JS transitions (the 600ms sort, the 200ms filter fade) don't check `prefers-reduced-motion`. Only the CSS highlight fades do.

## Goals / Non-Goals

**Goals:**
- Presentation mode is a different *layout and skin* of the same view, not a second renderer. Sort, filter, highlight and counts stay in one place.
- Everything the projection needs (palette, sizes, weights) is CSS under one class, except the wide geometry.
- The idle and cycle logic can be tested without a browser.

**Non-Goals:**
- Entering browser full screen from the page. Presenters use the browser's own full screen (F11, or Ctrl+Cmd+F on macOS). The Fullscreen API would also capture Escape, which conflicts with the spec's exit key.
- Remembering the lights switch or cycle setting across page loads. "First time in a session" means first time since the page loaded.
- Slides, a script, or presenter notes. Real student names (the CSV labels are shown as written).
- Layouts for non-16:9 projectors beyond letterboxing (see Risks).

## Decisions

### P1. Mode is a class on `<html>`, routed by the URL fragment
`html.present` switches the mode, and `html.lights-down` switches the presentation palette. `src/main.js` treats the `#present` fragment as the single source of truth: the Present button sets `location.hash = 'present'` (a history entry, so Back leaves), and Escape or Exit removes it with `history.replaceState` and applies the change. A `hashchange` listener applies the mode either way.
- *Why:* the direct link, the Back button and the exit controls then all go through one path.
- *Alternative:* a separate `present.html`. Rejected because it duplicates the markup and loses the current sort and filter on switch.

### P2. Wide geometry, chosen by mode; the view is rebuilt on switch
`layout.js` gets `geometry(studentCount, modeCounts, variant)`, with `variant` `'page'` (unchanged) or `'present'`. The present geometry uses a 1560 × 800 viewBox (about 2:1, leaving a strip for the title, reading key and controls in a 16:9 window):

```
  x:  30 ........ 370     680 .... 880     1190 ....... 1530
      [design pills ]  ~~~ [students] ~~~  [computation pills]
      w 340, h 54          w 200, h 23     w 340, h 54
  y:  top 110, body 640 (25 rows x 25.6), bottom 50
```

At 1280×720 the strip takes about 92px, leaving about 628px for the chart, so the SVG renders at about 0.785 px per unit. CSS font sizes in presentation mode are set in user units with a margin above the spec's minimums: column titles 30 (about 23.5px), mode labels and axis captions 20 (about 15.7px), student labels 17.5 (about 13.7px). Mode pills are 340 wide so "Investigative / evidentiary" fits at that size.
- *Revised during implementation:* the first budget assumed 0.8 px per unit and 28 / 19 / 16.5 units with 320-wide pills. At the measured strip height that put sizes at or just under the minimums, so the units and pill width were raised.

`createView()` takes `{ geometry, sort, maxRank, pinOnClick }` and returns a `destroy()` as well. Switching mode destroys the view and creates a new one with the current sort and filter. There's no animated morph between layouts.
- *Why:* the geometry feeds every position, path and transition closure. Rebuilding is simpler and less fragile than re-laying-out in place, and the switch happens once per session.
- *Alternative:* scale the existing square chart to the window height. Rejected because at 1280×720 it would render at about 0.75, putting student labels near 9px and leaving the sides of the screen empty.

### P3. Fit with the SVG viewBox, not JS measuring
In presentation mode, `body` becomes a full-height flex column: the strip, then the chart filling the rest (`flex: 1; min-height: 0`), with the SVG at `width: 100%; height: 100%` and the default `preserveAspectRatio` ("meet"). Larger 16:9 screens scale up; other ratios letterbox. The page's `min-width: 760px` and horizontal scroll don't apply in presentation mode.

### P4. Projection skin in CSS
Under `html.present`, the alias tokens (`--bg`, `--ink`, `--design-fill`, and so on) are redefined to the Day canopy values from `DESIGN.md`. Under `html.present.lights-down` they go back to Night canopy. Thread widths are overridden by rank class: 4 / 2.5 / 1.5 units, at least 1.2px on screen at 0.785 px per unit. Resting thread opacity is 0.55 on Day and 0.5 on Night. The tooltip grows to 16px. The normal view's tokens are untouched, so leaving the mode restores it exactly.

### P5. Presentation controller in its own module
A new `src/present.js` owns the mode (P1), the shortcuts (`1` `2` `3` `D` `C` `A`, and Escape; ignored when Ctrl, Alt or Meta is held, or when focus is in a form field), the lights switch, and the idle cycle. Shortcuts click the matching segmented button, so the on-screen controls stay in sync through the existing `bindSegmented` path.

Pure helpers are exported for `node --test`: `shortcutFor(event)` maps a key event to an action, `nextCycleIndex(i, n)`, and `cycleCaption(student, maxRank)`, which builds "student 20 · design: Enabling, Advocacy / activist · computation: Generating".

### P6. Idle cycle drives the existing highlight
`createView()` gains `highlightStudent(id | null)`, `studentOrder()` (ids in current visual order), `isPinned()`, and a `state` getter. The cycle:

```
  [presenting] --30s no input--> [cycling] --5s--> next student (wraps)
       ^                             |
       +------- any input -----------+   (clears the cycle highlight;
                                          the input's own hover applies)
  pinned highlight or cycle off (A): the idle timer is not armed
```

Input means `keydown`, `pointermove`, `pointerdown`, `wheel` and `touchstart` on `document`. The cycle reads `studentOrder()` on each step, so a re-sort or filter change while it runs is followed. While it runs, the caption line in the strip shows `cycleCaption()` for the highlighted student, in place of the reading key. When the cycle stops, the reading key returns.

### P7. Click-to-pin in presentation mode
With `pinOnClick`, a mouse click pins a highlight the way a touch tap does, and a click on empty space clears it. The normal view keeps touch-only pinning, so its behaviour doesn't change.
- *Why:* the spec's hold behaviour. A presenter on a laptop needs to hold one student (for example, whoever is about to present) without the cycle taking over.

### P8. Reduced motion in JS transitions
`createView()` reads `matchMedia('(prefers-reduced-motion: reduce)')` and uses 0ms for the sort and filter transitions when it matches. This applies to both modes. It's a small, accessibility-only change in the normal view, and consistent with the existing CSS rule.

### P9. DESIGN.md
Day canopy moves from the appendix to a "Projection palette" section with its full token table and contrast checks. A "Presentation" component section covers the strip (title, reading key or cycle caption, controls, lights switch, Exit), presentation type sizes in user units, thread weights, and the cycle timing. The theme line becomes "dark, with a light projection palette".

## Risks / Trade-offs

- [The room's projector isn't 16:9, for example 1024×768 or 1920×1200] → Letterboxing keeps everything visible, but at 1024 wide text falls below the spec minimums. Check the room's resolution before the session. A second geometry is a contained follow-up.
- [Pointer jitter (a nudged trackpad) stops the cycle] → Accepted. It restarts after 30 idle seconds, and the presenter can pin or press `A`.
- [Escape is swallowed while the browser is in full screen] → The first Escape leaves full screen and the second leaves presentation mode. Exit is always visible as well.
- [Google Fonts unreachable on the classroom network] → The fallback stacks (Helvetica Neue / Georgia) have similar metrics. Spec minimums are checked against the fallback too.
- [Rebuilding the view resets a pinned highlight and hover] → Expected. A mode switch is a deliberate reset.
- [The caption line is long for students with six modes] → It truncates with an ellipsis inside the strip. The full detail stays visible in the chart highlight.

## Migration Plan

No data or URL changes for existing links. Archive `add-modes-connected-viz` before this change so `modes-connected-view` exists in the main specs. Rollback means reverting the commit; the normal view doesn't depend on presentation code.

## Open Questions

- Exact wording of the reading key. It can be tuned after a test in the room without changing the spec.
- Idle and dwell times (30s, 5s) are constants in `present.js` and may be tuned after rehearsal. The spec states them, so changing them means a spec update.
