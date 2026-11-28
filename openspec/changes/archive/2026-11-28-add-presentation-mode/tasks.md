# Tasks

## 1. View API for a second layout (`src/render.js`, design P2, P6, P7, P8)

- [x] 1.1 Change `createView()` to take `{ geometry, sort, maxRank, pinOnClick }` and return `destroy()`, which removes the SVG and its listeners and hides the tooltip. Update `src/main.js` to pass the page geometry, `sort: 'design'`, `maxRank: 3`, `pinOnClick: false`. Verify: `node --test tests/*.mjs` passes, and in the browser the normal view looks and behaves as before (sort, filter, hover, touch pin).
- [x] 1.2 Add `highlightStudent(id | null)`, `studentOrder()` (ids in current top-to-bottom order), `isPinned()` and a read-only `state` (`sort`, `maxRank`) to the view API. Verify in the browser console: `view.highlightStudent('<id of student 20>')` highlights Enabling, Advocacy / activist and Generating plus 3 threads, `view.highlightStudent(null)` clears it, and `studentOrder()` changes after toggling the sort.
- [x] 1.3 Implement `pinOnClick`: a mouse click pins a highlight as a touch tap does, a second click on the same element or on empty space clears it, and hover doesn't override a pin. Verify: with `pinOnClick: true`, clicking student 7 holds its highlight while the pointer moves over other students. With `false` (normal view), a mouse click pins nothing.
- [x] 1.4 Use 0ms sort and filter transitions when `prefers-reduced-motion: reduce` matches. Verify: with reduced motion emulated in DevTools, toggling the sort moves students instantly. Without it, the 600ms animation is unchanged.

## 2. Wide geometry (`src/layout.js`, design P2)

- [x] 2.1 Add a `variant` argument to `geometry()`: `'page'` returns today's values unchanged, and `'present'` returns the 1560 × 800 layout (design x 30, w 340, mode pill h 54; students x 680, w 200, pill h 23; computation x 1190, w 340; top 110, bottom 50; see design P2 for the revision). Verify with new `tests/layout.test.mjs` cases: the page geometry is unchanged; in the present geometry, 25 students and 10 modes fit within the viewBox, student pills don't overlap (row step ≥ pill height), and mode pills don't overlap.

## 3. Projection skin and DESIGN.md (`src/style.css`, design P3, P4, P9)

- [x] 3.1 Add the presentation layout CSS under `html.present`: full-height flex body, a strip, and the chart filling the rest, with the SVG at 100% × 100%. The page's `min-width` and horizontal scroll are off, and the masthead, normal controls and legend are hidden. Verify: in DevTools at 1280×720 and 1920×1080 with `html.present` set by hand, the page has no scrollbars.
- [x] 3.2 Add the Day canopy token overrides under `html.present`, and Night canopy again under `html.present.lights-down`. Add presentation sizes in user units (column titles 30, mode labels and axis captions 20, student labels 17.5, counts 15), thread widths by rank (4 / 2.5 / 1.5), resting thread opacity (0.55 Day, 0.5 Night) and a 16px tooltip. Verify at 1280×720 in DevTools (computed size times scale): "Modes of design" ≥ 22px, "student 1" ≥ 13px, rank-3 threads ≥ 1px. Toggling `lights-down` swaps the palettes, and removing `present` restores the normal view exactly.
- [x] 3.3 Update `DESIGN.md` per design P9. Change the theme line, move Day canopy from the appendix to a "Projection palette" section with its token table and contrast table, and add a "Presentation" component section (strip, reading key and caption, type sizes in user units, thread weights, cycle timing, lights switch). Verify: every text pair in both palettes is listed at ≥ 4.5 : 1, the ratios are recomputed with a contrast script, and the CSS values match the document.

## 4. Mode switching and routing (`index.html`, `src/present.js`, `src/main.js`, design P1, P2, P5)

- [x] 4.1 Add the "Present" button to the normal controls, and the presentation strip to `index.html`: title, a line for the reading key or caption ("Each thread links a student to a mode they chose · thicker threads are ranked higher"), sort and filter controls, a "Lights down" switch, a cycle on/off control and "Exit". The strip is hidden outside presentation mode. Verify: the normal page shows only the new Present button; with `html.present` set, the strip shows and the masthead is hidden.
- [x] 4.2 Create `src/present.js` with mode handling: the `#present` fragment is the source of truth, Present sets the hash (a history entry), Escape and Exit remove it via `replaceState`, and `hashchange` applies the mode. Switching destroys the view and recreates it with the present or page geometry, the current sort and filter, and `pinOnClick` in presentation mode. The segmented controls in both places show the current state. Verify against the spec scenarios "Present button", "Direct link", "State carries over", "Escape" and "Back button".
- [x] 4.3 Wire the lights switch (`html.lights-down`, default off on each page load) and verify the spec scenarios "Default palette", "Lights down" and "Normal view unaffected".
- [x] 4.4 Document presentation mode in `README.md`: the `#present` link, shortcuts, the cycle and how to stop it, the lights switch, and using the browser's own full screen (F11 or Ctrl+Cmd+F, Escape twice to leave both). Verify: following the README from the normal page reaches each feature.

## 5. Presenter shortcuts (`src/present.js`, design P5)

- [x] 5.1 Implement the pure function `shortcutFor(event)`: `1` `2` `3` give the filter values, `d` / `D` and `c` / `C` the sort, `a` / `A` the cycle toggle, `Escape` exit. It returns `null` when Ctrl, Alt or Meta is held or the target is a form field. Verify with `tests/present.test.mjs`, which covers each key, both letter cases, each modifier and a form-field target.
- [x] 5.2 Bind `keydown` in presentation mode only. Actions click the matching segmented button so the controls and animations stay in sync. Verify against the spec scenarios "Building up the view", "Sort by key" and "Browser shortcuts untouched", and check that the keys do nothing in the normal view.

## 6. Idle auto-cycle and caption (`src/present.js`, design P6)

- [x] 6.1 Implement the pure functions `nextCycleIndex(i, n)` (wraps around) and `cycleCaption(student, maxRank)` (label, then design modes and computation modes in rank order, limited by the filter). Verify with `tests/present.test.mjs`: student 20 with All gives "student 20 · design: Enabling, Advocacy / activist · computation: Generating"; with Primary, a student's caption lists only rank-1 modes; the index wraps from the last student to 0.
- [x] 6.2 Implement the idle timer and cycle. The timer is armed only in presentation mode, with the cycle on and no pin. It starts after 30s with no `keydown`, `pointermove`, `pointerdown`, `wheel` or `touchstart`, then moves every 5s through `view.studentOrder()`, read fresh at each step. Any input stops it and clears its highlight. The caption replaces the reading key while cycling and the key returns when it stops. Leaving presentation mode stops everything. For testing, the constants can be shortened with `?idle=3&dwell=1`. Verify against the spec scenarios "Starts when left alone", "Presenter takes over", "Follows the current view" and "Caption content".
- [x] 6.3 Wire the cycle on/off control and `A`, on by default, with the control showing its state, and keep the cycle unarmed while a highlight is pinned. Verify against the spec scenarios "Turn off" and "Pinned highlight holds", and check that clearing the pin re-arms the timer.
- [x] 6.4 Check the cycle with reduced motion emulated: highlights switch without a fade and the cycle still advances (spec "Reduced motion cycle").

## 7. Integration check

- [x] 7.1 Full pass at 1280×720 and 1920×1080 in Chrome DevTools, in both palettes. Run every spec scenario in `specs/presentation-mode/spec.md`, then return to the normal view and repeat a quick pass of the base view (sort, filter, hover, keyboard focus) to confirm nothing changed. Verify: all scenarios pass, there are no console errors, and `node --test tests/*.mjs` passes.

## Workflow follow-up

- Rehearse in the colloquium room with the real projector and lighting. Check the projector's resolution (the design assumes 16:9) and that the rank-3 threads and student labels can be read from the back row. Tune the reading-key wording and the idle and dwell times; changing the times means updating the spec.
- Archive `add-modes-connected-viz` first, then this change, so `modes-connected-view` exists in the main specs before `presentation-mode`.
