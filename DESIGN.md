# CDP Col2 FA26: Modes of Design & Computation — Style Reference
> Night canopy: the same river seen from above after dark. The page is the deep shadow between the trees, the chrome is pale mist, and the only colour comes from the data. Lit canopy greens are on one bank, glowing river turquoise is on the other, and sunlit threads cross between them.

**Theme:** dark (Night canopy), with a light projection palette (Day canopy) used only in presentation mode

**Color source:** [reference/palette-river-canopy.png](reference/palette-river-canopy.png), an aerial photograph of a turquoise river winding through dense rainforest canopy. The hex values were sampled from the image. Mid-tones were lifted, and the deep tones were used as dark fills, until every pair passed WCAG contrast on the night ground. Roles and recommendations are interpreted. Fonts are chosen to be freely available.

![River & canopy color reference](reference/palette-river-canopy.png)

The class map works like a gallery wall with the room lights down. The page is meant to be shown on a projector in the colloquium room as well as on screens, and dark ground holds up better there. The interface stays monochrome: near-black ground, mist text and stone hairlines. The chart is the only thing with colour. The palette maps the photograph onto the chart. The **modes of design** (left bank) take the lit canopy green, the **modes of computation** (right bank) take the river turquoise, and the **students** in the middle take the sunlit yellow-green treetops. Threads take the sunlit crown colour and glow faintly against the ground. Typography has three voices: a heavy, tightly set title, a light condensed serif for the brief cards, and 11–15px tightly tracked sans for every label and control. Controls are pill-shaped and the chart nodes are fully rounded. Density is compact inside the chart (4–14px gaps) and generous around it (48–80px between sections).

## Tokens — Colors

### Chrome (the night)

| Name | Value | Token | Role |
|------|-------|-------|------|
| Night Ground | `#1b2a1e` | `--color-night-ground` | Page and chart background. The near-black from the gaps between tree crowns, so the ground belongs to the image |
| Moonlit Mist | `#eef2ea` | `--color-moonlit` | Primary text, title, selected control fill, tooltip background |
| Lichen | `#a9b6a8` | `--color-lichen` | Secondary text: column captions, control labels |
| Understory | `#26362a` | `--color-understory` | Toggle track and button hover. The only raised surface in the chrome |
| Haze | `#3d4f41` | `--color-haze` | Hairline borders, dividers |

### Data (the forest)

| Name | Value | Token | Role |
|------|-------|-------|------|
| Canopy Night | `#263d29` | `--color-canopy-night` | Design-mode pill fill |
| Lit Canopy | `#7fb35a` | `--color-lit-canopy` | Design-mode pill stroke, usage bar |
| Canopy Leaf | `#e6f0dc` | `--color-canopy-leaf` | Design-mode label text |
| River Night | `#163f43` | `--color-river-night` | Computation-mode pill fill |
| Lit River | `#5cc3cb` | `--color-lit-river` | Computation-mode pill stroke, usage bar |
| River Shallows | `#dcf1f1` | `--color-river-shallows` | Computation-mode label text |
| Crown Night | `#2d3a1c` | `--color-crown-night` | Student pill fill |
| Sunlit Crown | `#c3d35e` | `--color-sunlit-crown` | Student pill stroke, keyboard focus ring |
| Crown Light | `#f0f3d8` | `--color-crown-light` | Student label text (project title) |
| Crown Haze | `#bfc59f` | `--color-crown-haze` | Student name under the project title |
| Sunlit Thread | `#9cbf45` | `--color-sunlit-thread` | Connecting threads (0.42 opacity at rest, 0.95 when highlighted) |

Each data category is a **fill / stroke / ink** triad: a dark fill, a lit stroke and a pale label. The three strokes are different enough to tell apart (green, turquoise, yellow-green), but column position and labels stay the main way to identify each side.

### Status (deliberately outside the image)

| Name | Value | Token | Role |
|------|-------|-------|------|
| Amber Line / Wash / Ink | `#c9a24a` / `#2f2a17` / `#f0d58f` | `--color-warning-*` | CSV validation warnings |
| Brick Line / Wash / Ink | `#d0705a` / `#3a1f19` / `#f5c2b5` | `--color-error-*` | Load failure |

### Raw swatches from the photograph

| Swatch | Hex | Where in the image | Night use |
|--------|-----|--------------------|-----------|
| Canopy shadow | `#1b2a1e` | gaps between crowns | Night Ground |
| Deep canopy | `#2f6b2a` | shaded forest mass | reserve |
| Mid canopy | `#5f8f3a` | most of the frame | lifted to Lit Canopy `#7fb35a` |
| Sunlit crown | `#9cbf45` | lit treetops | Sunlit Thread; lifted to Sunlit Crown `#c3d35e` |
| River deep | `#1b7c83` | river centre | reserve |
| River | `#3fa9b0` | open water | lifted to Lit River `#5cc3cb` |
| River shallows | `#92d7e5` | bright edges, reflections | reserve |

`#2f6b2a`, `#1b7c83` and `#92d7e5` are held in reserve. Use them only if a new data category is ever needed.

### Contrast (WCAG 2.1)

| Pair | Ratio |
|------|-------|
| Moonlit Mist on Night Ground | 13.3 : 1 |
| Lichen on Night Ground | 7.1 : 1 |
| Lichen on Understory | 6.1 : 1 |
| Night Ground on Moonlit Mist (selected segment, tooltip) | 13.3 : 1 |
| Canopy Leaf on Canopy Night | 10.0 : 1 |
| River Shallows on River Night | 9.8 : 1 |
| Crown Light on Crown Night | 10.7 : 1 |
| Crown Haze on Crown Night (student name) | 6.8 : 1 |
| Moonlit Mist on Night Ground (brief card) | 13.3 : 1 |
| Count numerals (label ink) on Canopy Night / River Night | 10.0 / 9.8 : 1 |
| Lichen (card name) on Night Ground | 7.1 : 1 |
| Lit Canopy on Canopy Night (non-text: pill stroke, solid usage bar) | 4.8 : 1 |
| Lit River on River Night (non-text: pill stroke, solid usage bar) | 5.5 : 1 |
| Sunlit Crown on Crown Night (non-text) | 7.4 : 1 |
| Sunlit Thread on Night Ground (non-text, at full opacity) | 7.1 : 1 |
| Amber ink on wash / Brick ink on wash | 10.0 / 9.5 : 1 |

## Tokens — Typography

### Inter Tight — Display title · `--font-display`
- **Substitute:** Helvetica Neue Bold, Archivo
- **Weights:** 700
- **Sizes:** 56px (32px under 640px)
- **Line height:** 0.92
- **Letter spacing:** -0.03em
- **Role:** The page title only ("CDP Col2 FA26: Modes of Design & Computation"), set once at the top as the whole masthead. It is the loudest element on the page and never repeats; presentation mode shows it at 24px in the strip instead. The title keeps its own title case and ampersand, unlike the sentence-case labels.

### Cormorant Garamond Light — Editorial voice · `--font-serif`
- **Substitute:** EB Garamond Light, ITC Garamond Light Condensed
- **Weights:** 300
- **Sizes:** 18px
- **Line height:** 1.2
- **Role:** The brief card text: a short, quiet note on what a project is about. There is no lede on the page and no explanatory line in presentation mode; the masthead is the title alone. On the dark ground a 300 weight can thin out; never set it below 18px.

### Inter — UI and chart labels · `--font-ui`
- **Substitute:** Helvetica Neue, Neue Haas Unica
- **Weights:** 400, 500
- **Sizes:** 10px, 11px, 12px, 12.5px, 13px, 15px
- **Line height:** 1.1 (labels), 1.2 (multi-line)
- **Letter spacing:** -0.02em
- **Role:** Everything functional: column titles, mode and student labels, counts, controls, legend, tooltip, warnings. The tight tracking gives the chart its catalog density.

### Type Scale

| Role | Family | Weight | Size | Line Height | Letter Spacing | Token |
|------|--------|--------|------|-------------|----------------|-------|
| display | Inter Tight | 700 | 56px | 0.92 | -0.03em | `--text-display` |
| col-title | Inter | 500 | 15px | 1.1 | -0.02em | `--text-col-title` |
| mode-label | Inter | 500 | 13px | 1.1 | -0.02em | `--text-mode` |
| control | Inter | 400 | 13px | 1.1 | -0.02em | `--text-control` |
| student-title | Inter | 500 | 12.5px | 1.1 | -0.02em | `--text-student` |
| student-name | Inter | 400 | 10px | 1.1 | -0.02em | `--text-student-name` |
| brief | Cormorant Garamond | 300 | 18px | 1.2 | 0 | `--text-brief` |
| caption | Inter | 400 | 12px | 1.2 | -0.02em | `--text-caption` |
| count | Inter | 400 | 11px | 1.1 | 0 (tabular-nums) | `--text-count` |

## Tokens — Spacing & Shapes

**Density:** compact (chart), generous (page)

### Spacing Scale

| Name | Value | Token |
|------|-------|-------|
| 4 | 4px | `--spacing-4` |
| 6 | 6px | `--spacing-6` |
| 8 | 8px | `--spacing-8` |
| 10 | 10px | `--spacing-10` |
| 14 | 14px | `--spacing-14` |
| 24 | 24px | `--spacing-24` |
| 28 | 28px | `--spacing-28` |
| 48 | 48px | `--spacing-48` |
| 80 | 80px | `--spacing-80` |

### Border Radius

| Element | Value |
|---------|-------|
| chart pills (modes, students) | fully rounded (height / 2) |
| buttons, toggles | 100px |
| panels (warnings, error) | 12px |
| tooltip | 4px |

### Layout

- **Max width:** 1120px
- **Page padding:** 24px sides, 48px bottom
- **Section gap:** 48px (header → controls → chart)
- **Control gap:** 14px vertical, 28px horizontal
- **Element gap:** 8–10px

## Components

### Masthead
**Role:** Page title

The title, "CDP Col2 FA26: Modes of Design & Computation", is Inter Tight 700 at 56px, line-height 0.92, -0.03em, Moonlit Mist `#eef2ea`, flush left, balanced over two lines where it wraps. There is no subtitle or lede under it, and no rules or borders. Empty space separates the masthead from the controls.

### Segmented Toggle
**Role:** "Sort students by" (Design / Computation), "Design modes" and "Computation modes" (gradient / by connections) and "Show modes" (Primary / Top 2 / All)

Adjacent pill segments sit in a shared capsule with a 100px radius and a 4px internal gap, on an Understory `#26362a` track. The active segment is filled Moonlit Mist `#eef2ea` with Night Ground text. Inactive segments are transparent with Moonlit Mist text and turn Haze on hover. Padding is 5px vertical and 12px horizontal, with labels in Inter 13px at -0.02em. A small Lichen title in Inter 11px sits under the toggle, left-aligned with the first segment's text. The keyboard focus ring is a 2px Sunlit Crown `#c3d35e` outline. Selection only swaps light and dark; it never adds a hue.

### Pill Button
**Role:** Single actions, such as **Present** in the normal controls and **Lights down**, **Start auto-cycle** and **Exit** in presentation mode

The shape and type match a toggle segment: 100px radius, Inter 13px, 7px × 14px padding. The background is the Understory surface with Moonlit Mist text, and Haze on hover. A toggle button that is on (`aria-pressed="true"`) is inverted, like a selected segment. **Present** sits at the right end of the controls row.

### Mode Pill
**Role:** One mode of design (left) or computation (right)

A fully rounded pill with a 0.75px stroke. Design modes use a Canopy Night fill, a Lit Canopy stroke and Canopy Leaf text. Computation modes use a River Night fill, a Lit River stroke and River Shallows text. The label is Inter 13px/500. The fill is flat: it doesn't vary with usage.

**Usage bar.** Under the label, a fully rounded bar shows how many students use the mode under the current rank filter. On the page it starts at x 18, y 29, and is 8u tall on a 136u track; in presentation mode it is at x 22, y 35, 12u tall on a 260u track. Its length is the mode's count divided by the busiest mode's count (one scale for both columns), so the busiest mode fills the track. It has three layers in the side's stroke colour: the empty track at 18% opacity, every student under the filter at 50%, and the rank-1 (primary) students solid, from the left. The bars animate over 200ms when the filter changes (none under reduced motion). The **count** is the total only, Inter 11px tabular in the label ink, right-aligned 18u from the pill end and centred on the bar. The primary count is in the mode's accessible name and its tooltip ("Generating, mode of computation: 8 students, 1 as primary."). A mode with no students shows only the track, gets a `3 2` dashed stroke and its label at 60% opacity.

### Student Pill
**Role:** One student in the middle column

A fully rounded pill, 210 × 34u, with a Crown Night `#2d3a1c` fill and a Sunlit Crown `#c3d35e` 0.75px stroke. It holds two centred lines: the **project title** in Crown Light, Inter 12.5px/500, and under it the **student's name** in Crown Haze `#bfc59f`, Inter 10px/400. The title is what the pill is about, so the name stays secondary. A student with no project title shows only the name, as one line in the title style, centred vertically. Titles should stay at about 28 characters or fewer to fit.

### Thread
**Role:** One ranked connection between a student and a mode

A cubic curve in Sunlit Thread `#9cbf45` at 0.42 opacity. Width encodes rank: primary is 4.5, rank 2 is 2 and rank 3 is 1. Rank 3 is also dashed `3 3`, so the three ranks read as three kinds of line; highlighting changes only opacity, so a lit thread keeps its width and dash. An invisible 8px hit stroke sits over each thread. Where threads overlap they get brighter, so density shows without any extra encoding.

### Highlight State
**Role:** Hover, tap or keyboard focus on any node or thread

Unconnected nodes fade to 0.18 opacity and unconnected threads to 0.06. Connected threads rise to 0.95. Connected pills thicken to a 1.75px stroke, or 2.5px on keyboard focus. Transitions take 150ms and are disabled under `prefers-reduced-motion`.

**Pinning.** A click or tap on a mode, student or thread pins its highlight, so hover no longer replaces it. Clicking the same element or empty space releases it, and so does Escape on the normal page (in presentation mode Escape exits). While a highlight is pinned, hovering or tabbing to one of its lit students shows that student's brief card without changing the highlight. Students outside the highlight do nothing.

### Legend
**Role:** Explains thread weight and the usage bar

Inline items in Inter 12px Lichen, with 6px vertical and 14px horizontal gaps. Thread samples are drawn in Sunlit Thread at matching widths (4.5, 2, and 1 dashed). A 28×8px bar sample in the design colours (solid, then 50%, then the 18% track) is labelled "mode bar: primary / rank 2–3".

### Tooltip
**Role:** Exact counts or names on hover

The background is Moonlit Mist `#eef2ea` with Night Ground Inter 12px text. It is the one inverted surface, so it reads clearly above the chart. Radius is 4px and padding is 5px × 8px. There is no wrapping, arrow or shadow.

### Brief Card
**Role:** A highlighted student's project brief

Appears whenever a student is highlighted: hover, keyboard focus, a pinned tap or click, hovering a lit student inside a pinned highlight, or the auto-cycle. It holds the student's **name** (Inter 500, 12px, Lichen) and then the **brief** (Cormorant Garamond Light 18px/1.2, Moonlit Mist), and nothing else: the pill and the highlighted threads already show the title and modes. The card sits on the Night Ground with a 0.75px Sunlit Crown border (the student stroke, tying it to its pill), a 12px radius like the warning panel, and 10 × 14px padding. **Placement:** it lives in the corridor between the two mode columns and never covers a mode pill. It is centred under the pill, 8px below it, or 8px above it when there is no room below, and shifted sideways only as far as needed to stay inside the corridor (8px from each mode column). Its width is the corridor minus 16px, at most 360px on the page and 420px in presentation mode. It may cover the next few students; it takes no pointer events, so they can still be hovered. It has no arrow or shadow and doesn't appear for a student with no brief.

### Warning / Error Panel
**Role:** CSV validation messages and load failures

A 12px-radius panel with a 1px line in the status colour, the dark status wash as background, and the pale status ink as text in Inter 13px. A collapsible list shows each invalid student, column and value. These are the only places that use non-forest colours.

## Do's and Don'ts

### Do
- Keep canopy green for design, river turquoise for computation and sunlit yellow-green for students everywhere: pills, bars, legend and focus states.
- Keep fills dark and put the light in strokes, bars and labels, so dense thread areas stay readable.
- Keep the chrome to Night Ground, Moonlit Mist, Lichen, Understory and Haze, and let the chart carry the colour.
- Set all UI text in Inter 10–15px at -0.02em with a line-height of 1.1–1.2.
- Use the 100px radius for every interactive control and full rounding for every chart node.
- Use Cormorant Garamond only for the brief card.
- Set label text in the matching ink token (the pale one), never in the stroke colour.
- Declare `color-scheme: dark` so scrollbars and native controls match.

### Don't
- Never add a hue for data from outside the photograph. Use the reserve swatches first.
- Never use amber or brick for anything except warnings and errors.
- Never draw threads above 0.42 opacity at rest on the normal page. On dark ground they bloom faster than they darken on white. Presentation mode, with its heavier weights for projection, uses 0.55 (Day) and 0.5 (Night).
- Never use pure white (`#ffffff`) text or pure black ground. Mist and Night Ground keep the page from glaring on a projector.
- Never use box-shadows, glows, gradients or textures on the chart or panels. The design is flat.
- Never rely on colour alone: column position and labels already identify each side.
- Never set UI text above 15px on the normal page. Only the masthead goes larger. Presentation mode has its own scale (see Presentation), sized to be read from across a room.
- Never centre the title. The masthead is flush left.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 1 | Night Ground | `#1b2a1e` | Page and chart background |
| 2 | Understory | `#26362a` | Toggle tracks, button hover base |
| 3 | Moonlit Mist | `#eef2ea` | Selected segment, tooltip (inverted) |

## Elevation

- There is no elevation. Surfaces are separated by tone and hairlines only.

## Imagery

The only image is the colour-source photograph in `reference/`. It is a design input and does not appear on the page. The chart is the image: there is no illustration, iconography or photography in the UI.

## Layout

The page runs top to bottom in one column. The masthead (the title alone) sits flush left. Next comes a wrapping row of controls and legend. Then the chart fills the full content width with three columns: modes of design on the left, projects in the centre, and modes of computation on the right, headed "Modes of design", "Projects" and "Modes of computation". Each side column has a centred title and a small Lichen end caption describing its axis (*resolving → questioning*, *direct → ambient*). When a mode column is sorted by connections, its modes run from the most-used at the top to the least-used at the bottom and its captions read *↑ most connected* and *↓ fewest*. Below 760px the chart scrolls horizontally instead of reflowing, so the three-column structure stays intact.

## Agent Prompt Guide

**Quick Color Reference**
- background: #1b2a1e
- text: #eef2ea
- muted text: #a9b6a8
- border: #3d4f41
- raised surface: #26362a
- design modes: fill #263d29 · stroke #7fb35a · text #e6f0dc
- computation modes: fill #163f43 · stroke #5cc3cb · text #dcf1f1
- students: fill #2d3a1c · stroke #c3d35e · title #f0f3d8 · name #bfc59f
- threads: #9cbf45 at 0.42 opacity

**Example Component Prompts**

1. Create a segmented toggle: pill capsule with a 100px radius on a #26362a track and a 4px gap. The active segment is #eef2ea with #1b2a1e text and inactive segments are transparent with #eef2ea text. Labels are Inter 13px at -0.02em with 5px × 12px padding.
2. Create a design-mode pill: fully rounded, #263d29 fill, 0.75px #7fb35a stroke, label in Inter 13px/500 #e6f0dc. Under the label, an 8u rounded usage bar in #7fb35a (track at 18%, all students at 50%, primary solid), scaled so the busiest mode fills it; the total is Inter 11px #e6f0dc to its right.
3. Create a masthead on #1b2a1e: the title "CDP Col2 FA26: Modes of Design & Computation" in Inter Tight 700 56px, line-height 0.92, -0.03em, #eef2ea, flush left, with nothing under it.
4. Create threads: cubic curves in #9cbf45 at 0.42 opacity, with width set by rank (4.5 / 2 / 1, rank 3 dashed 3 3). On hover, connected threads go to 0.95 and everything unconnected fades to 0.06 over 150ms.

## Typographic Philosophy

The type has three voices with clear jobs. Inter Tight states the title once. Cormorant Garamond explains, softly, in the brief cards. Inter at 11–15px with tight tracking does all the work inside the chart. There is no intermediate size between 15px and 18px, so every piece of text is clearly either chrome, commentary or data. The tight tracking and 1.1 line-height keep the dense columns of labels from looking loose.

## Quick Start

### CSS Custom Properties

```css
:root {
  color-scheme: dark;

  /* Chrome */
  --color-night-ground: #1b2a1e;
  --color-moonlit: #eef2ea;
  --color-lichen: #a9b6a8;
  --color-understory: #26362a;
  --color-haze: #3d4f41;

  /* Data */
  --color-canopy-night: #263d29;
  --color-lit-canopy: #7fb35a;
  --color-canopy-leaf: #e6f0dc;
  --color-river-night: #163f43;
  --color-lit-river: #5cc3cb;
  --color-river-shallows: #dcf1f1;
  --color-crown-night: #2d3a1c;
  --color-sunlit-crown: #c3d35e;
  --color-crown-light: #f0f3d8;
  --color-crown-haze: #bfc59f;
  --color-sunlit-thread: #9cbf45;

  /* Status */
  --color-warning-line: #c9a24a;
  --color-warning-wash: #2f2a17;
  --color-warning-ink: #f0d58f;
  --color-error-line: #d0705a;
  --color-error-wash: #3a1f19;
  --color-error-ink: #f5c2b5;

  /* Typography */
  --font-display: 'Inter Tight', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --font-serif: 'Cormorant Garamond', 'EB Garamond', Georgia, serif;
  --font-ui: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --text-display: 56px;
  --leading-display: 0.92;
  --text-col-title: 15px;
  --text-mode: 13px;
  --text-control: 13px;
  --text-student: 12.5px;
  --text-student-name: 10px;
  --text-brief: 18px;
  --text-caption: 12px;
  --text-count: 11px;
  --leading-ui: 1.1;
  --tracking-ui: -0.02em;

  /* Spacing */
  --spacing-4: 4px;
  --spacing-6: 6px;
  --spacing-8: 8px;
  --spacing-10: 10px;
  --spacing-14: 14px;
  --spacing-24: 24px;
  --spacing-28: 28px;
  --spacing-48: 48px;
  --spacing-80: 80px;

  /* Radius */
  --radius-bar: 4px; /* usage bar: half its 8u height */
  --radius-tooltip: 4px;
  --radius-panel: 12px;
  --radius-full: 100px;

  /* Motion */
  --duration-highlight: 150ms;
  --thread-opacity: 0.42;

  /* Aliases used by src/style.css */
  --ink: var(--color-moonlit);
  --muted: var(--color-lichen);
  --line: var(--color-haze);
  --bg: var(--color-night-ground);
  --surface: var(--color-understory);
  --design-fill: var(--color-canopy-night);
  --design-stroke: var(--color-lit-canopy);
  --design-ink: var(--color-canopy-leaf);
  --comp-fill: var(--color-river-night);
  --comp-stroke: var(--color-lit-river);
  --comp-ink: var(--color-river-shallows);
  --student-fill: var(--color-crown-night);
  --student-stroke: var(--color-sunlit-crown);
  --student-ink: var(--color-crown-light);
  --student-name-ink: var(--color-crown-haze);
  --thread: var(--color-sunlit-thread);
}
```

### Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300&family=Inter+Tight:wght@700&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

## Projection palette — Day canopy

Presentation mode (`html.present`) uses this light palette by default, because the class map is projected to external critics in a room that will probably be lit, and a projector can't show the Night Ground as black. The "Lights down" switch (`html.present.lights-down`) returns to Night canopy with threads at 0.5 opacity. The normal page always uses Night canopy.

The roles are the same as Night canopy, with the triads inverted: pale fills, deep strokes and dark ink on white.

| Role | Fill | Stroke | Ink |
|------|------|--------|-----|
| Chrome | `#ffffff` ground · `#f2f4ef` buttons and toggle track | `#d5dccf` hairline | `#1b2a1e` text · `#56645a` muted |
| Design modes | `#e6f0dc` | `#2f6b2a` | `#1f4d22` |
| Computation modes | `#dcf1f1` | `#1b7c83` | `#0b4b50` |
| Students | `#f0f3d8` | `#73862a` | `#4b5a12` title · `#5d6b20` name |
| Threads | `#2c5a3a` at 0.55 | | |
| Focus ring | `#2f6b2a` | | |

### Contrast in presentation mode (WCAG 2.1, every text pair ≥ 4.5 : 1)

| Pair | Day canopy | Night canopy (lights down) |
|------|------------|----------------------------|
| Text on ground (title, column titles, caption) | 15.0 | 13.3 |
| Muted on ground (axis captions) | 6.2 | 7.1 |
| Text on button surface | 13.6 | 11.3 |
| Selected segment and tooltip (inverted) | 15.0 | 13.3 |
| Design label on design fill | 8.3 | 10.0 |
| Computation label on computation fill | 8.4 | 9.8 |
| Student label on student fill | 6.7 | 10.7 |
| Student name on student fill (normal view only) | 5.2 | 6.8 |
| Brief card text on ground | 15.0 | 13.3 |
| Count numerals on design / computation fill (label ink) | 8.3 / 8.4 | 10.0 / 9.8 |
| Solid usage bar on design / computation fill (non-text) | 5.5 / 4.2 | 4.8 / 5.5 |
| Brief card name (muted) on ground | 6.2 | 7.1 |

## Presentation

**Role:** Showing the class map on a projector to people who haven't seen it. It's entered with the **Present** button or a `#present` link and left with Escape or **Exit**.

### Layout
The page becomes one 16:9 screen with no scrolling: a strip at the top, then the chart filling the rest. The chart uses a wide 1560 × 800 viewBox. At 1280 × 720 that renders at about 0.785 px per unit and scales up on larger screens. The masthead, the Present button and warnings are hidden; the page's titled controls and legend stay, as the strip's second row.

### Strip
- **Row 1:** the title in Inter Tight 700 at 24px on the left. On the right are the **Lights down**, **Start auto-cycle** (reading **Stop auto-cycle**, inverted, while running) and **Exit** pill buttons (Inter 13px, 100px radius, Mist surface, inverted when pressed).
- **Row 2:** the page's control row, unchanged: the titled toggles ("Sort students", "Design modes", "Computation modes", "Show modes") and the legend (rank 1–3 threads and the mode bar). It is the same element as on the page, so both views always show the same selection.
- **Row 3:** the cycle caption slot. At rest the line is empty, keeping its 22px height so the chart doesn't move, until the auto-cycle runs. It then shows the caption in Inter 500 at 17px in the text colour, for example *"Routes of Least Resistance · student 10"*: the project title and the student's name, because presentation pills show the title only. It is truncated with an ellipsis if too long.

### Chart sizes (SVG user units, with the size on screen at 1280 × 720)

| Element | Units | On screen |
|---------|-------|-----------|
| Column title | 30 | about 23.5px |
| Axis caption, mode label | 20 | about 15.7px |
| Student label (project title, Inter 500) | 17.5 | about 13.7px |
| Count numerals | 15 | about 11.8px |
| Usage bar height | 12 | about 9.4px |
| Mode pill | 340 × 54 | |
| Student pill (title only, no name line) | 280 × 23 | |
| Threads, rank 1 / 2 / 3 (rank 3 dashed `5 4`) | 7 / 3.2 / 1.6 | about 5.5 / 2.5 / 1.3px |
| Pill stroke: rest / highlighted / keyboard focus | 1 / 2.25 / 3 | |
| Tooltip | 16px, padding 6 × 10px | |
| Brief card | name Inter 500 16px, brief Cormorant Garamond Light 22px; up to 420px wide; padding 12 × 16px | 16px / 22px |

### Auto-cycle
The presenter starts it with the **Start auto-cycle** button or `A`; it never starts on its own. Each student in the current column order is highlighted in turn for 5 seconds, starting with the first, using the normal highlight, the caption and that student's brief card. While it runs, hover and focus don't change the highlight, and sort or filter changes keep it going in the new order. **Stop auto-cycle**, `A`, Escape or a click on the chart (which then pins as usual) stops it. Starting releases a pinned highlight.

### Shortcuts
`1` `2` `3` set Primary / Top 2 / All, `D` and `C` sort by design or by computation, `A` starts or stops the auto-cycle, and Escape exits. Keys with Ctrl, Alt or Meta held are left to the browser.
