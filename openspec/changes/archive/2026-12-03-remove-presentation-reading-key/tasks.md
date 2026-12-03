# Tasks

## 1. Remove the key

- [x] 1.1 In `index.html`, empty the `#present-key` paragraph and keep its `id`, class and `aria-live`. Verify: `grep -n "thicker threads" index.html` prints nothing.
- [x] 1.2 In `src/present.js`, drop `keyText` and replace `showKey()` with `clearCaption()`, which empties the line. Drop the `.is-caption` toggling. Verify: `grep -n "keyText\|is-caption" src/present.js` prints nothing and `node --test tests/*.mjs` passes.
- [x] 1.3 In `src/style.css`, give `.present-key` the caption style (Inter 500, 17px, 22px line height, ink colour) with `min-height: 22px`, and remove the `.present-key.is-caption` rule. Verify: `grep -n "is-caption" src/style.css` prints nothing.

## 2. Docs

- [x] 2.1 Update `README.md` so the presentation paragraph no longer mentions a reading key. Update `DESIGN.md`:
  - the strip's row 2 describes the caption slot;
  - drop the reading-key rows, the `--text-key` and `--leading-key` tokens, and the "reading key" mentions in the voice, palette and contrast text;
  - Cormorant is described as used only for the brief card.

  Verify: `grep -ni "reading key" README.md DESIGN.md` prints nothing.

## 3. Check in the browser

- [x] 3.1 Open `http://localhost:8000/#present` (hard refresh). The strip shows the title and controls, with no line about threads. Verify by eye.
- [x] 3.2 Open `http://localhost:8000/?idle=3&dwell=1#present` and wait 3 seconds. The caption appears in the line under the title. Move the mouse: the line empties and no key returns. The chart doesn't shift in either case. Verify by eye.
