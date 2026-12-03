# Proposal

## Why

The presentation strip shows a second line under the title, a reading key: "Each thread links a student to a mode they chose · thicker threads are ranked higher · dashed threads are third choices". The user wants it gone so the projected screen shows only the title and controls above the map.

## What Changes

- Remove the reading key text from the presentation strip.
- Keep the auto-cycle caption ("Routes of Least Resistance · student 10"). It uses the same line, which now stays empty until the cycle runs and empties again when the cycle stops.
- Update README and DESIGN.md so they no longer describe a reading key.
- The normal view's legend is unchanged and still explains thread width and dashing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `presentation-mode`: the "Reading key for a new audience" requirement is removed and replaced by a requirement that the strip shows the title without a reading key.

## Impact

- `index.html`: the `#present-key` paragraph loses its text.
- `src/present.js`: when the cycle stops, the line is cleared instead of restoring the key text.
- `src/style.css`: the serif styling for the key line goes. The line keeps its height so the chart doesn't move when a caption appears.
- `README.md` and `DESIGN.md`: wording about the reading key, and its type token.
- No data or test changes are expected. `tests/` has no reference to the key.
