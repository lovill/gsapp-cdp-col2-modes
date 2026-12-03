# Design

## Context

The `#present-key` paragraph in the presentation strip does two jobs. At rest it shows the reading key in Cormorant Garamond Light 22px, muted. During the auto-cycle, `present.js` swaps in the caption and adds `.is-caption`, which switches it to Inter 500 17px in the text colour. `setupPresentation` reads the key from the paragraph's initial text, and `showKey()` restores it when the cycle stops.

## Goals / Non-Goals

**Goals:**
- No reading key on screen in presentation mode.
- The cycle caption works exactly as before.

**Non-Goals:**
- Changing the normal-view legend, the title or the controls.
- Moving the caption elsewhere, such as into the brief card.

## Decisions

- **Keep the paragraph as a caption slot.** Leave `#present-key` in the HTML, empty, and keep `aria-live="polite"` so screen readers still hear captions. Removing it would mean a new place for the caption. Alternative: delete the element and render the caption in the brief card. Rejected because that is a bigger change than asked for.
- **Reserve the line's height.** Give `.present-key` a fixed `min-height` of 22px, the caption's line height, so the strip doesn't grow when a caption appears and the chart doesn't jump. Alternative: let the line collapse when empty. Rejected because every caption would resize the chart.
- **Clearing replaces restoring.** `showKey()` becomes a clear that sets the text to empty and removes `.is-caption`. The captured `keyText` goes. Rename it to `clearCaption()` for clarity.
- **Caption styling becomes the base style.** Since the line only ever holds a caption, the Inter 500 17px ink style moves onto `.present-key` itself and `.is-caption` is dropped. Cormorant is then used only by the brief card. DESIGN.md drops the reading-key row, `--text-key` and `--leading-key`.

## Risks / Trade-offs

- [New viewers lose the self-explaining key] → The normal-view legend still explains threads. The user accepts this for the projector.
- [An empty 22px row at the top of the strip] → It is the same height the caption needs, so the layout is no worse than today while the cycle runs.
