# Testing Report

Date: 8 December 2026. Environment: Windows 11, Node 24.13, Vite 8 dev server, Chromium (Playwright).

## 1. Automated checks

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | **Pass**: 0 errors, 0 warnings |
| Production build | `npm run build` | **Pass**: JS 345 kB (108 kB gzip), CSS 34 kB (7.7 kB gzip) |
| Asset references | `npm run check:assets` | **Pass**: 130 references, all files exist |
| Console | Browser console during all tests below | **Pass**: no errors or warnings (one React warning about `fetchpriority` was found and fixed) |

## 2. Links and images (measured in the browser at 1440 px)

| Check | Result |
|---|---|
| Links on the page | 243 |
| Empty or `#` links (dead buttons) | 0 |
| In-page anchors pointing to a missing id | 0 |
| External links not opening in a new tab | 0 |
| Images | 240, **0 hot-linked**: all served from `public/assets/` |
| Buttons without an accessible name | 0 |

External links point to the live sathyabama.ac.in pages they point to on the official page. Their targets were not crawled one by one.

## 3. Interaction tests

| Feature | Test | Result |
|---|---|---|
| Desktop mega menu | Hover "Academics" → dropdown visible (right-edge menus are set to open leftwards; checked through the overflow measurement in section 4) | Pass |
| LOG IN dropdown | Click opens, click outside closes | Pass |
| Search | Typing "laboratories" lists 4 sections; choosing "Department Highlights" opens that accordion and scrolls to it | Pass |
| Department tabs | CSE tab shows 19+ / 98+ / 2500+; AI & ML tab shows only placeholders. Arrow keys switch tabs | Pass |
| Research tabs | Switching to "Patents" updates the card | Pass |
| Accordions | POs panel 0 → 631 px → 0 px with animation; several panels open at once | Pass |
| Hash links | Loading `/#placement` opens and scrolls to Placement | Pass |
| Insights tabs | Facilities panel shown, Collaboration hidden | Pass |
| Marquees | Pause button stops the animation; hover also pauses | Pass |
| Testimonial lightbox | Click opens, Escape closes | Pass |
| Admission enquiry | Tab opens slide-in panel; Escape closes; link goes to the official form; no data collected | Pass |
| Back to top | Appears after 100 px; returns to top | Pass |
| Mobile menu (390 px) | Hamburger opens maroon accordion menu; chevrons expand submenus | Pass |
| Mobile sticky bar | WhatsApp / Admission / Phone visible at < 768 px | Pass |

## 4. Responsive checks

No horizontal scrolling at any width: `scrollWidth` equals `clientWidth` at each one.

| Width | Header | Page height | Notes |
|---|---|---|---|
| 1920 | 153 px, fixed | 15,013 px | Container 1170 px centred |
| 1440 | 153 px, fixed | 15,013 px | Main comparison width |
| 1024 | 153 px, fixed | 15,230 px | Ranking badge hidden (the official page overflows here) |
| 768 | 238 px, scrolls | 15,506 px | Stacked top bar, centred logo and menu |
| 390 | 338 px, scrolls | 17,886 px | Logo + hamburger first, sticky bottom bar |
| 360 | 338 px, scrolls | 18,462 px | Same as 390 |

## 5. Visual comparison with the official page

Screenshots were taken at the same viewport sizes and compared side by side (`reference/screenshots/ref-*` vs `local-*`).

| Area | Match | Remaining differences |
|---|---|---|
| Header (1440) | Close: same colours, logo size, menu order, separators, ranking box, LOG IN | Menu text sits a few px higher; LOG IN slightly wider |
| Ticker + breadcrumb | Close | Content differs (the ticker is live news) |
| Banners, intro, recruiters, testimonials | Close | AI & ML paragraph and review tags added |
| Programme Offered | Close | "This programme" badge added |
| Department tabs + counts | Same layout | Tab labels AI & ML / CSE; AI & ML counts are placeholders |
| Research, Vision/Mission, accordions, Insights | Close | Placeholders and source tags added |
| Alumni, dean bar, connect bar, footer | Close | Prototype disclaimer line added in the footer-bottom |
| Tablet (768) and mobile (390) headers | Close: same stacking order | Review banner adds height at the top while `REVIEW_MODE` is on |

This is **a close visual replica, not a pixel-perfect one**. Small differences in spacing and text wrapping remain, and content-driven differences are deliberate. Full-page captures taller than about 16,000 px cannot be taken in Chromium, so long-page comparison used 1,600 px slices.

## 6. Not tested

- Real devices (iOS Safari, Android Chrome), Firefox and Safari engines. Only Chromium was used.
- Screen-reader walk-through (structure, labels and keyboard paths were checked in code and in the browser).
- Lighthouse performance audit. Images are lazy-loaded and resized, but the 22 testimonial images make the page heavy.
- Whether each external sathyabama.ac.in link target is still live.
