# Placeholder Replacement Guide

A step-by-step guide for the department or year coordinator. You do not need to know React: every piece of text is in a plain data file under `src/data/`.

## 1. Find what is pending

Search the project (VS Code: `Ctrl+Shift+F`) for any of these markers:

| Marker | Meaning |
|---|---|
| `[PLACEHOLDER — DEPARTMENT TO PROVIDE]` | Text the department has to write |
| `[AWAITING FACULTY APPROVAL]` | Draft text that faculty must approve or correct |
| `[AI & ML PROGRAMME DATA REQUIRED]` | A number or fact (intake, labs, placement %) |
| `[IMAGE REQUIRED — AI & ML LABORATORY]` | A photograph is needed |

In the data files the markers appear as `PH.DEPT`, `PH.APPROVAL`, `PH.DATA` and `PH.IMAGE_LAB` (defined in `src/config/site.js`). On the page they are highlighted yellow, and the section has a red **E** tag.

## 2. Checklist of items to supply

| # | Item | File and key | What to provide |
|---|---|---|---|
| 1 | AI & ML introduction paragraph | `department.js` → `intro[0]` | Approve or rewrite the draft paragraph |
| 2 | AI & ML department profile | `department.js` → `departmentTabs[0].description` | Year started, intake, HOD / coordinator, focus areas |
| 3 | Programme coordinator contact | same | Name, designation, **official** e-mail and extension only |
| 4 | AI & ML statistics (3 boxes) | `department.js` → `departmentTabs[0].counts` | e.g. `{ value: '6+', label: 'AI & ML Laboratories' }` |
| 5 | AI & ML Vision and Mission (optional) | `department.js` → `visionMission` | If the programme has its own |
| 6 | PEO wording | `academic.js` → `peos` | Decide on the two suggested grammar fixes |
| 7 | POs confirmation | `academic.js` → `pos` | Confirm or replace |
| 8 | AI & ML PSOs | `academic.js` → `psos` | 2–3 PSOs |
| 9 | AI & ML highlights | `academic.js` → `highlights` | Bullet list |
| 10 | AI & ML research | `academic.js` → `researchTabs.aimlNote` | Domains, funded projects, publications, patents |
| 11 | AI & ML laboratories + photos | `facilities.js` → `laboratories` | Lab names, systems, software, photographs |
| 12 | AI & ML software stack | `facilities.js` → insights / facilities | Tools such as Python, TensorFlow, GPU servers |
| 13 | AI & ML industry partnerships | `facilities.js` → insights / collaboration | MoUs specific to the programme |
| 14 | AI & ML events | `events.js` → `aimlEvents` | Event text and photo (instructions at the top of the file) |
| 15 | AI & ML certifications | `placements.js` → `certificationCourses` | Course list |
| 16 | AI & ML placement record | `placements.js` → `placement` | Only verified figures, with the year |
| 17 | AI & ML curriculum / syllabus | `placements.js` → `curriculum` | Regulation year, link to syllabus PDF |

## 3. How to edit

**Text.** Open the file, find the marker, and replace the whole string. Keep the quotes and commas. You can write `**bold**` and `[link text](https://...)`.

Before:

```js
{ value: PH.DATA, label: 'AI & ML Student Intake' },
```

After:

```js
{ value: '120', label: 'AI & ML Student Intake' },
```

**Source tag.** When a section is confirmed, change its `source: 'E'` to `source: 'D'`, so the tag turns blue.

**Images.**
1. Save the photo (JPG, about 1000–1400 px wide, under 400 KB) in the right folder, e.g. `public/assets/laboratories/ai-lab-1.jpg`.
2. In the data file, replace the `imgPlaceholder` block with:
   ```js
   { type: 'img', src: '/assets/laboratories/ai-lab-1.jpg', alt: 'AI & ML Laboratory', width: 1200, height: 800 },
   ```
3. Run `npm run check:assets` to confirm the path is right.

## 4. Before public release

1. No marker remains (search returns nothing).
2. Every section's `source` is A, B, C or D, with no E left.
3. The conflicts listed in `CONTENT-SOURCE-REGISTER.md` are resolved.
4. The university has approved the use of logos, ranking badges, testimonial photos and names, alumni photos and event photos (see `ASSET-INVENTORY.md`).
5. Set `REVIEW_MODE = false` in `src/config/site.js` (hides tags and the review banner), and remove the `noindex` meta tag in `index.html`.
6. Run `npm run lint`, `npm run build` and `npm run check:assets`.
