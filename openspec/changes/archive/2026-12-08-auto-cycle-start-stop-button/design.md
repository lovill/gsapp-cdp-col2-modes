# Design

## Context

`src/present.js` owns the cycle:
- an idle timer, `arm()`, starts it after `idle` ms;
- `step()` highlights the next id from `view().studentOrder()`, writes the caption and schedules itself after `dwell` ms;
- capture listeners for `keydown`, `pointermove`, `pointerdown`, `pointerover`, `wheel` and `touchstart` call `stopCycle()` then `arm()`.

The pointer-over listener is what stops the cycle after one student when the pointer rests over the chart.

The view (`src/render.js`) has its own hover and focus handlers that highlight and clear. Pointer-up pins a node or clears the pin.

`highlightStudent(id)` is ignored while a pin is held. `setSort`, `setModeSort` and `setRankFilter` each call `resetHighlight()`, which clears any highlight, the cycled one included.

## Goals / Non-Goals

**Goals:**
- The presenter starts and stops the cycle explicitly, and it runs reliably with the mouse anywhere.
- The cycled highlight is not disturbed by hover.

**Non-Goals:**
- Resuming from the student where the cycle last stopped. Start always begins with the first student.
- Changing the dwell time, the caption or the brief card.
- An idle screensaver mode.

## Decisions

1. **Explicit state machine in `present.js`.**
   - `running` replaces `cycleOn`, `cycling` and the idle timer.
   - `startCycle()`: if pinned, `view().unpin()`; set running; suspend hover; `step()` at once.
   - `stopCycle()`: clear the dwell timer, clear the highlight and caption, resume hover, update the button.
   - The `IDLE_EVENTS` listeners and `onPinChange`'s arming go. `onPinChange` remains as a no-op hook, or is dropped from `main.js` if unused.
2. **Stop on chart press, not on pointer activity.**
   - One capture `pointerdown` listener on `#chart` stops a running cycle before the view's `pointerup` handler runs.
   - The click then pins or clears as usual.
   - Alternative: ignore pointer events whose coordinates didn't change. Rejected because with explicit start/stop, motion shouldn't stop it at all.
3. **Hover suspension in the view.**
   - `setHoverSuspended(on)` sets a flag.
   - While it is set, the `pointerenter`, `pointermove`, `pointerleave`, `focus` and `blur` handlers return early, so hovering or the card appearing under the pointer can't replace or clear the cycled highlight.
   - `pointerup` is unaffected, but it never fires while running, because `pointerdown` already stopped the cycle.
   - Alternative: re-assert the highlight on every hover event. Rejected because it flickers.
4. **Keep running across view changes.**
   - After any control change, re-highlight the current student and refresh the caption. The trigger is a bubbling `click` listener on `.controls`, which runs after `main.js`'s group handler, plus presenter shortcuts after `press()`.
   - The next `step()` reads the new `studentOrder()`, so the cycle continues from the current student's new position.
5. **Timings.**
   - `timings()` returns `{ dwell }` only.
   - `?idle=` is ignored and `IDLE_MS` is removed.
   - Tests are updated.
6. **Button.**
   - `#cycle-toggle` starts as `aria-pressed="false"`, reading "Start auto-cycle".
   - While running it reads "Stop auto-cycle" with `aria-pressed="true"`, so it is inverted like the other pressed pills.

## Risks / Trade-offs

- [A presenter used to the cycle starting by itself won't see it start] → README and DESIGN.md describe the new button. It is one press.
- [Hover suspension hides tooltips on threads while running] → This is intended, because the cycle owns the highlight. Clicking the chart stops it and restores normal hover.
- [Keyboard focus on a pill while running doesn't highlight] → Pressing `A` or Escape is the way out. Tab still moves focus.
