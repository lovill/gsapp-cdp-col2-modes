# Proposal

## Why

The auto-cycle only starts after 30 seconds with no input, and any pointer activity stops it. With the mouse resting over the chart, the browser reports a pointer-over event when the brief card appears or the highlighted pill changes under it. That stops the cycle after the first student, and 30 seconds later it starts again from the first student. To the presenter it looks stuck on one project. The presenter also has no direct way to start it: the button only allows it to start by itself.

## What Changes

- **BREAKING (presenter behaviour):** the 30-second idle start is removed. The cycle runs only when the presenter starts it.
- The **Auto-cycle** pill button becomes a start/stop button: **Start auto-cycle** at rest, **Stop auto-cycle** while running. `A` does the same.
- Starting begins straight away with the first student in the current order, then moves on every 5 seconds and wraps after the last.
- While running, pointer movement, hovering and keys other than `A` and Escape do not stop it. Hovering the chart does not change the cycled highlight. It stops on:
  - the button or `A`;
  - a click or tap on the chart, which then pins whatever was clicked, as usual;
  - leaving presentation mode.
- Changing the sort, mode sorts or filter while running keeps the cycle going in the new order.
- Starting while a highlight is pinned releases the pin.
- The rehearsal parameter `?idle=` goes. `?dwell=` stays.
- The caption and brief card behave as before.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `presentation-mode`:
  - "Idle auto-cycle" and "Cycle can be turned off and held" are replaced by "Presenter starts and stops the auto-cycle" and "Auto-cycle runs until stopped".
  - "Brief card during the auto-cycle" changes its "Cycle stops" scenario.

## Impact

- `src/present.js`:
  - drop the idle timer, `IDLE_MS`, the `idle` timing and the stop-on-any-input listeners;
  - add `startCycle()`, `stopCycle()` and a chart `pointerdown` stop;
  - re-highlight after control changes while running.
- `src/render.js`: a `setHoverSuspended(on)` method so hover and focus don't change the highlight while the cycle runs.
- `index.html`: the button's initial text and pressed state.
- `tests/present.test.mjs`: the timing tests lose `idle`.
- `README.md` and `DESIGN.md`: the auto-cycle, shortcut and rehearsal text.
