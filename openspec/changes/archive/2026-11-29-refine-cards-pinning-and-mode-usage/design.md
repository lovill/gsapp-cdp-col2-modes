# Design

## Context

- **Card today** (`src/render.js`, `placeCard`): 260px (page) or 340px (presentation) wide, placed 12px to the right of the pill and flipped left only at the chart edge.
  - The page gaps between the student column and each mode column are 165u, about 177px at the page's ~1.07 px/u. So a right-placed card runs about 95px into the computation column.
  - The corridor between the two mode columns is 540u on the page (230 → 770, about 580px) and 820u in presentation mode (370 → 1190, about 640px at 1280×720).
- **Pinning today:**
  - `bind()` pins on `pointerup` only for touch, or when `pinOnClick` is set. `main.js` passes `pinOnClick: present`, so mouse clicks pin only in presentation mode.
  - While pinned, every `pointerenter`/`pointermove`/`pointerleave` returns early.
  - Focus calls `highlight()` without checking the pin.
- **Counts today:** each mode pill has `bar-bg`, `bar-total` and `bar-primary` rects, scaled to a `barMax` computed once from all links, plus the "N · M primary" text in Lichen.
- **Contrast limits** for a fill mixed toward the stroke colour, keeping the label ink at ≥ 4.5 : 1:

  | Palette | Design | Computation |
  |---|---|---|
  | Night | 47% | 41% |
  | Day | 41% | 47% |

  On those brighter fills, Lichen count text (2.5 : 1) and the stroke-coloured bar (2.2 : 1) both fail. That's why the bar is removed and the counts are re-inked.

## Goals / Non-Goals

**Goals:**
- Keep both mode columns readable while a card is open.
- Let someone pin a mode and read the briefs of its students one by one.
- Make mode usage readable at a glance, including on a projector, without losing AA text contrast.

**Non-Goals:**
- Pinning several things at once, or combining highlights (for example, two modes).
- Brightening the hovered student's threads inside a pin. The user chose card only.
- A separate colour scale per column, or log scaling. Counts run 0–10.
- Changing presentation-mode shortcuts. Escape still exits presentation mode.

## Decisions

### D1. Card placement: a pure function bounded by the corridor
Add `cardPosition({ pill, corridor, bounds, width, height, gap, edge })` to `src/layout.js`. It's pure and unit tested.

- **Horizontal:** centred on the pill's centre, then clamped inside `[corridor.left + edge, corridor.right - edge - width]`.
- **Vertical:** `pill.bottom + gap`. If that overflows `bounds.bottom - edge`, use `pill.top - gap - height`, then clamp to `bounds`.
- **Width:** `min(maxWidth, corridor.width - 2 * edge)`, set before measuring the height.
- **Values:** max width 360px on the page and 420px in presentation mode; gap 8px; edge 8px.
- **Inputs:**
  - `corridor` comes from screen rectangles: the right edge of any design pill and the left edge of any computation pill. This stays correct at any viewBox scale and across both layouts.
  - `bounds` is the chart container's rectangle intersected with the viewport, as now.

The card keeps `pointer-events: none`, so a student it covers can still be hovered, and the card then moves to that student.

*Alternatives:*
- Keep the card beside the pill but narrow it to fit the gap (~177px). Rejected: a 119-character brief becomes 6–7 cramped lines.
- A docked panel outside the chart. Rejected by the user: it's too far from the pill, and on the scrolling page it ends up over the chart anyway.

### D2. Card content: name, then brief
The card gets two children, built with `textContent`:
- `.brief-card-name`: Inter 500 at 12px on the page and 16px in presentation mode, in `--muted`. Contrast on `--bg` is 7.1 : 1 (Night) and 6.2 : 1 (Day).
- `.brief-card-text`: the brief, with the same serif styling as now.

`index.html` keeps a single empty `#brief-card`.

### D3. Pinning on the normal page, and cards inside a pin
- **Click pins everywhere.** `main.js` stops passing `pinOnClick: present`, and `createView` treats a mouse or pen click like a tap. The `pinOnClick` option is removed.
  - The presentation spec's "Pinned highlight holds" behaviour is unchanged.
  - The auto-cycle already stays unarmed while a pin is held.
- **The view remembers what's lit.** It keeps `litNodes`, the node-id set from the last `highlight()`, and `pinnedStudent`, the pinned datum when it's a student.
- **Pointer events while pinned:**
  - `pointerenter` on a student that is in `litNodes` calls `showCard(student)` and leaves the classes alone.
  - `pointerleave` calls `showCard(pinnedStudent)`, which is `null` unless a student is pinned.
  - Students not in `litNodes`, and modes and threads, do nothing while pinned.
- **Focus while pinned:** the same rule applies. Focusing a lit student shows its card. Focusing anything else leaves the pin alone and shows no new highlight. This fixes today's focus handler, which overrides the pin.
- **Unpinning:**
  - Add `unpin()` to the view API.
  - `main.js` adds a `keydown` listener: Escape calls `view.unpin()` when the page is **not** in presentation mode. In presentation mode, Escape still exits (`present.js`), and exiting rebuilds the view, which clears the pin.
  - Clicking the pinned element again, or empty space, unpins as now.

*Alternative:* lock only modes and leave hover working normally over other elements. Rejected: one rule for every pin is easier to explain ("click holds what you see") and matches how touch already works.

### D4. Usage gradient in CSS, driven by one number per mode
- **JS side:** `updateCounts()` computes each mode's `total` under the filter and `usage = total / max(1, busiest total under the filter across both columns)`, then sets `style="--usage: <0..1>"` on the mode's `<g>`. Add the pure `usageLevel(total, max)` to `src/layout.js`.
- **CSS side:**
  ```css
  @property --usage { syntax: '<number>'; inherits: true; initial-value: 0; }
  .mode { transition: --usage 200ms; }
  .mode.side-design .pill {
    fill: color-mix(in srgb, var(--design-stroke) calc(var(--usage) * var(--design-usage-max)), var(--design-fill));
  }
  ```
  The same rule applies for computation. Because `--usage` is a registered property, the fill animates when the filter changes, replacing the bar transitions.
- **Limits per palette,** each with a safety margin under the contrast limits in Context:

  | Palette | `--design-usage-max` | `--comp-usage-max` |
  |---|---|---|
  | Night (`:root` and `html.present.lights-down`) | 45% | 39% |
  | Day (`html.present`) | 39% | 45% |

- **Reduced motion:** the existing reduced-motion media block sets `transition: none` on `.mode`.
- **Counts:** `.mode-count` takes the side's label ink (`--design-ink` / `--comp-ink`) instead of `--muted`, so it holds AA on every level. The bar rects and `barMax` are removed. Count text stays where it is.
- **Palette switching:** doing the colour in CSS means "Lights down" re-colours the gradient without rebuilding the view. Computing colours in JS would have needed the view to know about palettes.

*Alternatives:*
- `d3.interpolateRgb` in JS. Rejected for the palette reason above.
- A halo or a larger bar (G2/G3 from the exploration). Rejected by the user as less explicit.

### D5. Legend
The "students · primary" bar sample becomes a 28×10px pill-shaped sample with a `linear-gradient` from `--design-fill` to its brightest usage level, labelled "fewer → more students". Presentation mode hides the legend, as it does now.

### D6. Docs
- **DESIGN.md:**
  - Mode Pill: usage fill with the per-palette limits; no bar; counts in label ink.
  - Brief Card: corridor placement, widths, name line.
  - Highlight State: click to pin on the page, Escape, cards inside a pin.
  - Legend: the new sample.
  - Contrast tables: label and count ink on the brightest fills, and the card name on the ground.
- **README:** "Click a mode, student or thread to hold its highlight. Hover the lit students to read their briefs. Click again, click empty space or press Escape to release."

## Risks / Trade-offs

- [The card covers the 2–3 students below the hovered one] → It ignores the pointer, so moving onto a covered student works, and it flips above near the bottom. Accepted in exploration.
- [Click-to-pin on the page changes long-standing behaviour: a stray click now holds a highlight] → Clicking empty space or pressing Escape releases it, and the README says so.
- [Browser support for `@property` and `calc()` inside `color-mix()`] → Supported in current Chrome, Safari and Firefox. Without `@property` the fill still updates, just without animating.
- [Shared scale under Primary: the busiest mode drops from 10 to 7, so every fill re-scales] → This is intended (the spec's "Gradient follows the filter"). Counts as text still give absolute numbers.
- [The 39–45% limit gives a moderate range, not a dramatic one] → It's the maximum that keeps the labels at AA. It can be revisited with darker base fills later if it reads too subtle on the projector.

## Migration Plan

No data changes. To roll back, revert the change.
