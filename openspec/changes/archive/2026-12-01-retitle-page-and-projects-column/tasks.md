# Tasks

## 1. Title and masthead (`index.html`, `src/style.css`; design D1–D3)

- [x] 1.1 Set `<title>`, the `<h1>` and `.present-title` to "CDP Col2 FA26: Modes of Design &amp; Computation". Verify: `grep -n "Modes of design and computation" index.html` finds nothing; in the browser the heading and the tab read "CDP Col2 FA26: Modes of Design & Computation".
- [x] 1.2 Remove the `<p class="lede">` paragraph and the `.lede` CSS rule. Verify: `grep -n "lede" index.html src/style.css` finds nothing; the page shows the title, then the controls, with no paragraph between them, at 1440px and under 640px.
- [x] 1.3 Check the presentation strip at 1280×720. Verify: the title shows in full on one line and the controls stay on row 1. If they wrap, apply design D3's fallback and check again.

## 2. Column header (`src/render.js`; design D4)

- [x] 2.1 Change the middle column header from "Students" to "Projects". Verify: the page and presentation mode both show "Modes of design", "Projects", "Modes of computation"; `node --test tests/*.mjs` still passes.

## 3. Docs (design D2)

- [x] 3.1 Update `DESIGN.md` (masthead, the Inter Tight and Cormorant Garamond roles, the type scale and `--text-lede` / `--leading-lede` tokens, the layout paragraph, the example prompt) and the `README.md` heading. Verify: `grep -n -i "lede\|Modes of design and computation" DESIGN.md README.md` finds no reference to a page lede or the old title.
