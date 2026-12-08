# Design Reference

The design system of the official School of Computing page, measured from computed styles in Chromium, December 2026. It covers the section inventory and the design analysis that make up the project plan.

- Reference page: <https://www.sathyabama.ac.in/academics/schools/school-computing>
- Raw measurements: `reference/computed-styles.json`, `reference/computed-styles-2.json`, `reference/theme-assets.json`
- Reference screenshots: `reference/screenshots/ref-*`; local screenshots: `reference/screenshots/local-*`
- Tokens in code: `src/styles/variables.css`

## 1. Section inventory (official page, top to bottom)

| # | Official section | Replica component | Behaviour |
|---|---|---|---|
| 1 | Top utility bar: social icons, top menu, search, LOG IN dropdown | `Header/Header.jsx` | Dropdowns on hover/focus; search panel |
| 2 | Maroon navbar: logo, 7-item mega menu, rotating ranking badge | `Header/Header.jsx`, `Navigation/NavMenu.jsx`, `Header/RankingRotator.jsx` | Fixed on desktop; nested submenus; badge fades every 3.5 s |
| 3 | News Update ticker | `NewsTicker/NewsTicker.jsx` | Continuous scroll, pauses on hover |
| 4 | Breadcrumb | same | — |
| 5 | Page title + 2 banners | `Intro/Intro.jsx` | — |
| 6 | Introduction text, Convocation link | same | — |
| 7 | Our Top Recruiters (logo marquee) | `Marquee/Marquee.jsx` | Marquee with pause button |
| 8 | Student Testimonials (image marquee) | same + `common/Lightbox.jsx` | Click opens enlarged image |
| 9 | Programme Offered (UG / PG / Ph.D. cards) | `Programme/ProgrammeOffered.jsx` | — |
| 10 | Department pill tabs (CSE / IT) + description + gradient count boxes | `Department/DepartmentTabs.jsx` | Tabs here are **AI & ML / CSE** |
| 11 | Research underline tabs | `Research/ResearchTabs.jsx` | 3 tabs |
| 12 | Vision / Mission boxes | `VisionMission/VisionMission.jsx` | — |
| 13 | Accordion group 1: PEOs, POs, PSOs, Highlights, Students, International Relations, SCAS | `Accordion/Accordion.jsx` | Several panels open at once, +/− icons, height animation |
| 14 | Insights box: Collaboration & MoUs / Facilities tabs | `Insights/Insights.jsx` | 2 tabs |
| 15 | Accordion group 2: Laboratories, Events, Frontier Lectures, Professional Activities, Certification, Semester Abroad, Placement, Curriculum, Journal | `Accordion` + `Events/EventsList.jsx` | Opens from URL hash (e.g. `#placement`) |
| 16 | Distinguished Alumni | `Alumni/Alumni.jsx` | — |
| 17 | Dean contact bar | `Footer/DeanContact.jsx` | — |
| 18 | Connect With Us / Download App | `Footer/Footer.jsx` | — |
| 19 | Footer menus + footer-bottom links | same | — |
| 20 | Floating: Admission Enquiry tab, WhatsApp, back-to-top, mobile sticky bar | `Floating/FloatingWidgets.jsx` | Slide-in panel; back-to-top after 100 px |

## 2. Layout

- Bootstrap 3 containers: **1170 px** (≥1200), **970 px** (992–1199), **750 px** (768–991), fluid below 768. Gutter 15 px.
- Header height 153 px (top bar 41 px + navbar 112 px), fixed on desktop.
- Section rhythm: about 50 px between major blocks.

## 3. Colour

| Token | Value | Used for |
|---|---|---|
| `--sb-maroon-top` | `#9e1c3f` | Top bar, ticker title, bullets, enquiry tab |
| `--sb-maroon-nav` | `#831238` | Navbar |
| `--sb-maroon` | `#801639` | Programme block, dean bar, accordion titles, box borders |
| `--sb-maroon-dark` | `#6a1031` | Programme cards, pill tab border |
| `--sb-maroon-tab` | `#7b1640` | Active pill tab |
| `--sb-rose-border` | `#9f4d69` | Research and alumni card borders |
| `--sb-accordion-bg` | `#ecdde2` | Accordion header |
| `--sb-panel-bg` | `#fbf9fa` | Accordion body |
| `--sb-gradient` | `linear-gradient(135deg, #ec4d84, #580221)` | Count boxes |
| `--sb-orange` | `#ff7a00` | LOG IN, CTA |
| `--sb-orange-dash` | `#ee7d18` | Count box dashed border, +/− icons |
| `--sb-red-heading` | `#c0392b` | Recruiters / testimonials headings, convocation link |
| `--sb-text` | `#333` | Body text |
| `--sb-heading` | `#3b4a51` | Block titles |
| `--sb-footer-bg` / `--sb-footer-bottom` | `#263545` / `#1f313f` | Footer |
| Mobile bar | `#69d465` / `#801535` / `#4296b2` | WhatsApp / Admission / Phone |

## 4. Typography

- **Roboto** (body) and **Roboto Condensed** (menus), self-hosted in `public/fonts/` (variable woff2, latin + latin-ext).
- Body 14px / 500 / 20px line height. Intro paragraphs render in the browser serif (Times), as on the official page.
- Page title 38 px / 400 uppercase; block titles 37–39 px / 400; programme card heading 30 px / 500.
- Menu links 12 px Roboto Condensed uppercase; dropdown links 12 px.
- Accordion header 19 px / 800, `#801639`.
- Count number 50 px / 800; label 18 px.
- Research / insights tabs 24 px / 400 with a 1.6 px underline (`#b3b7b8`, active `#801639`).

## 5. Components (key measurements)

| Component | Measurements |
|---|---|
| Programme block | Rows padding 20px 50px; cards padding 38 px, margin 10 px; 6 px square bullets |
| Pill tabs | 18 px text, padding 10px 50px, 1 px `#6a1031` border, radius 5 px on outer corners |
| Count boxes | Wrapper padding 50 px, radius 10 px; box padding 50px 0, 1.6 px dashed border |
| Research card | 1 px `#9f4d69` border, radius 10 px, padding 15 px, image 285 × 197 |
| Vision / Mission | 1 px `#801639` border, radius 10 px, padding 40px 35px, label 24 px / 700 |
| Accordion | Header padding 15 px, margin 5px 0, +/− PNG at right 15 px; panel transition 0.4 s |
| Insights box | 1 px `#801639` border, radius 10 px, padding 10px 50px 50px |
| Alumni card | 1 px `#9f4d69` border, padding 10 px, image 195 × 200 |
| Back-to-top | 70 × 70 SVG, appears after 100 px of scrolling |
| Enquiry tab | Vertical, 170 px tall, `#9e1c3f`, fixed at the right edge |

## 6. Responsive behaviour

| Width | Official behaviour | Replica |
|---|---|---|
| ≥1200 | Fixed two-row header, horizontal mega menu | Same |
| 992–1199 | Same header, tighter menu; the official page overflows at 1024 px | Same, but the ranking badge is hidden so nothing overflows |
| 768–991 | Header scrolls with the page; top bar stacked and centred; logo centred above the menu | Same |
| <768 | Logo + hamburger first, then the stacked top bar with inline search, ranking badge, ticker; maroon accordion menu; sticky bottom bar (WhatsApp / Admission / Phone) | Same |

## 7. Intentional differences

1. Review tags and a review banner (turned off by `REVIEW_MODE = false`).
2. AI & ML title, breadcrumb, department tab, and placeholders.
3. Admission panel links to the official form instead of embedding a data-collecting form.
4. Third-party widgets (push alerts, chatbot, YouTube pop-up, Messenger) are omitted.
5. Accessibility additions: skip link, keyboard-operable menus and tabs, pause buttons on marquees, `prefers-reduced-motion` support.
