# Sathyabama: B.E. CSE – Artificial Intelligence and Machine Learning (review prototype)

A responsive React + Vite replica of the official **School of Computing** page of Sathyabama Institute of Science and Technology (<https://www.sathyabama.ac.in/academics/schools/school-computing>), adapted for the **B.E. CSE – Artificial Intelligence and Machine Learning** specialization. It was built for review by the Department and Year Coordinator.

> **Not for public release yet.** This is a departmental review copy. It uses official university logos, photographs and text, which need institutional approval before publication. AI & ML-specific content is still largely placeholder (see `PLACEHOLDER-REPLACEMENT-GUIDE.md`). The page carries `noindex` and a prototype notice.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint
npm run build        # output in dist/
npm run preview      # serve the production build
npm run check:assets # confirm every referenced image exists
```

## Documents

| File | Purpose |
|---|---|
| `DESIGN-REFERENCE.md` | Section inventory, colours, typography, measurements, responsive behaviour |
| `CONTENT-SOURCE-REGISTER.md` | Where every section's text comes from (classes A–E), conflicts on the official page, PEO wording |
| `PLACEHOLDER-REPLACEMENT-GUIDE.md` | What the department must supply and how to edit it |
| `ASSET-INVENTORY.md` | All 188 local images with source URLs and approval notes |
| `TESTING-REPORT.md` | Lint, build, link, interaction, responsive and visual comparison results |

## Content classes

Every section is tagged (visible while `REVIEW_MODE = true` in `src/config/site.js`):

- **A** official university
- **B** official School of Computing
- **C** official Department of CSE (parent department, not AI & ML specific)
- **D** confirmed AI & ML (supplied by the coordinator; currently the PEOs)
- **E** placeholder

CSE figures are never presented as AI & ML figures. For example, the statistics boxes change with the AI & ML / CSE tab.

## Project structure

```
public/
  assets/          official images, sorted by category (+ asset-manifest.json)
  fonts/           self-hosted Roboto / Roboto Condensed
src/
  config/site.js   REVIEW_MODE, source classes, placeholder markers
  data/            all page text (edit here, not in components)
  components/      one folder per section
  styles/          variables, global, header, sections, footer, responsive
  utils/links.js
scripts/check-assets.mjs
reference/         official-page capture, computed styles and screenshots (not shipped)
_legacy-template/  the earlier generic template, kept for reference (not used)
```

## Editing content

All text is in `src/data/*.js`. Search for `[PLACEHOLDER`, `[AWAITING`, `[AI & ML PROGRAMME DATA REQUIRED]` or `[IMAGE REQUIRED` to find what is pending. Full instructions are in `PLACEHOLDER-REPLACEMENT-GUIDE.md`.

## Before any public release

1. Get approval from the university for all official assets (logos, ranking badges, testimonial and alumni photos and names).
2. Replace every placeholder and resolve the conflicts listed in `CONTENT-SOURCE-REGISTER.md`.
3. Set `REVIEW_MODE = false` and remove the `noindex` meta tag in `index.html`.
4. Run lint, build and the asset check.
