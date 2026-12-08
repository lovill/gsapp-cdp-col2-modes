# CDP Col2 FA26: Modes of Design & Computation

An interactive class map for CDP Colloquium 2 (Positioning workshop). Each student's project is drawn in the middle column and connected to up to three ranked **modes of design** (left) and **modes of computation** (right). Thread weight shows rank, and third choices are dashed.

- **Sort students** by design or by computation. Students are grouped by their primary mode, and within a group they lean toward where their other modes sit.
- **Design modes** and **Computation modes**: put each mode column in its gradient order or sort it *by connections*, most-used mode at the top, following the Primary / Top 2 / All filter. The column's end labels then read most connected / fewest, and sorting students by that side follows the new order.
- **Show modes**: Primary / Top 2 / All filters threads and counts by rank.
- **Hover, tap or tab** to a student, mode or thread to highlight its connections. Hovering a mode also lights up the modes its students use on the other side.
- **Click or tap** a mode, student or thread to hold its highlight. While it's held, hover (or tab to) the lit students to read their names and briefs. Click it again, click empty space or press **Escape** to release it.
- **Mode bar** shows how many students use each mode: the longer the bar, the more students, on one scale for both columns. The solid part is students with it as their primary mode. It follows the Primary / Top 2 / All filter.
- **Threads**: thicker threads are ranked higher, and dashed threads are third choices.

Static HTML + [D3](https://d3js.org) loaded from a CDN. There is no build step and no npm install.

## Presenting

For projecting the map to a room, click **Present** (top right of the controls) or open the page at `index.html#present`. The whole map then fits one 16:9 screen with no scrolling, in a light palette that holds up in a lit room. Press **Escape** or click **Exit** to go back.

| Key | Does |
| --- | --- |
| `1` `2` `3` | Show Primary / Top 2 / All |
| `D` / `C` | Sort students by design / by computation |
| `A` | Start or stop the auto-cycle |
| `Esc` | Leave presentation mode |

- **Auto-cycle:** press **Start auto-cycle** (or `A`) and each student is highlighted in turn for 5 seconds, starting with the first in the current order: their pill turns bold and grows a little, and their brief appears in a card beside it. After the last student it rests for 10 seconds on the full map, with every pill and thread showing, then starts again from the top. It keeps going while you move the mouse or change the sort or filter, and never starts on its own. Press **Stop auto-cycle** (or `A`) to stop it, or click the chart to stop it and pin what you clicked.
- **Lights down** switches to the dark palette for a darkened room.
- **Full screen:** use the browser's own full screen (F11, or Ctrl+Cmd+F on macOS). Escape then leaves full screen first, and a second Escape leaves presentation mode.
- The layout is designed for a 16:9 screen of at least 1280 × 720. Other shapes still show everything, but smaller.
- **Rehearsing:** `index.html?dwell=1#present` makes the auto-cycle move every second, with a 2-second rest after each full cycle.

## Editing the data

All content comes from [`data/design-comp-modes-data-normalized.csv`](data/design-comp-modes-data-normalized.csv), which is read each time the page loads. Edit it (on GitHub or locally) and reload.

```csv
student,project title,project brief,design mode 1,design mode 2,design mode 3,computation mode 1,computation mode 2,computation mode 3
Waner Li,Grow in the Glow,A city-building game that explores how buildings share light resources and questions endless growth.,Participatory,Critique,Speculative,Simulating / world-building,,
Ci Song,Memory Space,"Memory Space explores how we revisit places when one photograph cannot tell the whole story.",Experiential / poetic,,,Simulating / world-building,,
```

- One row per student. `student` is the student's name, shown as is.
- `project title` is the main label on the student's pill, with the name under it (presentation mode shows the title only). Titles over 28 characters wrap onto two lines in a taller pill (breaking after a colon where possible); presentation mode keeps one line. Any label still too wide for its pill is set a little smaller, and if that isn't enough it is cut with “…” and the full title is shown in the brief card. If it's empty, the pill shows the name.
- `project brief` is one sentence, shown in a card next to the pill when the student is hovered, focused, tapped or auto-cycled. If it's empty, no card appears. A brief too long to fit above or below the pill is set smaller in a wider card, so the card never covers the pill.
- If a cell contains a comma, wrap the whole cell in double quotes, for example `"Maps, stories and sensors for one block."`. A double quote inside a quoted cell is written twice (`""`).
- `mode 1` is the primary mode, then 2 and 3. Leave unused cells empty.
- Mode names must match one of these exactly (case-sensitive; surrounding spaces are ignored):

| Modes of design (resolving → questioning) | Modes of computation (direct → ambient) |
| --- | --- |
| Problem-solving | Low-tech / analog computation |
| Infrastructural / tool-making | Tool-making / automating |
| Informational / educational | Fabricating / materialising |
| Investigative / evidentiary | Mapping / analysing |
| Participatory | Data analysis |
| Experiential / poetic | Data visualization |
| Advocacy / activist | Simulating / world-building |
| Speculative | Generating / predicting |
| Critique | Archiving / recording |
| | Networking / platforming |
| | Sensing / capturing |

If a name doesn't match, or a mode is repeated on the same side, the page shows a yellow warning naming the student, column and value, and skips that cell. The rest still draws.

The lists and their order live in [`src/data.js`](src/data.js).

## Previewing locally

Browsers block data loading on pages opened straight from disk, so serve the folder:

```sh
python3 -m http.server
```

Then open <http://localhost:8000>.

## Tests

The data parsing and sort logic are plain modules tested with Node's built-in runner (Node 20 or later):

```sh
node --test
```

## Publishing (GitHub Pages)

In the repository settings → **Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. The `.nojekyll` file makes Pages serve the files as they are. After each push to `main`, Pages redeploys within a minute or two.

Serving the root publishes the whole repository, including `reference/`. To publish only the site, switch to a GitHub Actions deploy that uploads `index.html`, `src/` and `data/`.

## Files

```
index.html          page shell and controls
src/main.js         loads the CSV, wires controls, switches page/present layouts
src/data.js         mode lists and CSV normalisation (pure, tested)
src/layout.js       sort order and geometry (pure, tested)
src/render.js       SVG drawing, transitions, highlighting
src/present.js      presentation mode: #present, shortcuts, lights, auto-cycle
src/style.css
data/design-comp-modes-data-normalized.csv   the dataset (normalised from design-comp-modes-data.csv)
tests/              node --test suites
```
