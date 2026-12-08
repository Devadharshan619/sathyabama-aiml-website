# Content Source Register

Every section of the page, where its text comes from, and what still has to be confirmed. The page is modelled on the official **School of Computing** page: <https://www.sathyabama.ac.in/academics/schools/school-computing> (captured December 2026; raw capture in `reference/extracted-structure.txt` and `reference/reference-page.html`).

## Classification

| Class | Meaning | Tag colour on the page (review mode) |
|---|---|---|
| **A** | Official university-level information | green |
| **B** | Official School of Computing information | green |
| **C** | Official general Department of CSE information. This is the parent department, **not** AI & ML specific | amber |
| **D** | Confirmed AI & ML information supplied by the department coordinator | blue |
| **E** | Placeholder. Must be supplied or approved before release | red |

Tags are controlled by `REVIEW_MODE` in `src/config/site.js`. Turn it off only after every E item is resolved and approval is received.

## Section register

| # | Section (page order) | Data file | Class | Notes |
|---|---|---|---|---|
| 1 | Header: top bar, menus, login, ranking badges | `src/data/navigation.js` | A | Menu tree copied from the official site; links go to sathyabama.ac.in. An extra "AI & ML Department" submenu under Academics links to sections of this page. |
| 2 | News ticker | `navigation.js` → `newsTicker` | A | 10 items as published. Will go out of date; refresh before release. |
| 3 | Breadcrumb | `navigation.js` | A + new | Last crumb "CSE – AI & ML" is new. |
| 4 | Page title | `department.js` → `pageTitle` | D | "B.E. CSE – Artificial Intelligence and Machine Learning". |
| 5 | Banners | `department.js` → `banners` | B | Official School of Computing banners (no AI & ML banner exists). |
| 6 | AI & ML introduction paragraph | `department.js` → `intro[0]` | E | Draft wording marked `[AWAITING FACULTY APPROVAL]` and `[PLACEHOLDER — DEPARTMENT TO PROVIDE]`. |
| 7 | School of Computing introduction (3 paragraphs) | `department.js` → `intro[1]` | B | Verbatim. Contains the figures listed under "Conflicts" below. |
| 8 | Convocation Group Photos link | `department.js` | A | Links to the official page. |
| 9 | Our Top Recruiters (40 logos) | `placements.js` → `recruiterLogos` | B | School-level recruiters, not AI & ML-specific. |
| 10 | Student Testimonials (22 images) | `placements.js` → `testimonials` | C | CSE students across specializations. **Contains names and photos; needs approval.** |
| 11 | Programme Offered (UG / PG / Ph.D.) | `academic.js` → `programmes` | B | "B.E - CSE AI and ML" is highlighted with a "This programme" badge. |
| 12 | Department tabs: **AI & ML** | `department.js` → `departmentTabs[0]` | E | Profile text, coordinator contact and three statistics are placeholders. |
| 13 | Department tabs: **CSE** | `department.js` → `departmentTabs[1]` | C | Official CSE description and counts (19+, 98+, 2500+). Shown only on the CSE tab, never under AI & ML. |
| 14 | Research (Funded Projects / Publications / Patents) | `academic.js` → `researchTabs` | B | Generic official text. AI & ML research is a placeholder note. |
| 15 | Vision and Mission | `department.js` → `visionMission` | C | Parent CSE Vision/Mission. A note asks for an AI & ML version. |
| 16 | **Program Educational Objectives (PEOs)** | `academic.js` → `peos` | **D** | Supplied by the coordinator; wording kept **exactly** as given (see "Proposed corrections"). |
| 17 | Program Outcomes (12 POs) | `academic.js` → `pos` | C | General B.E. POs as published for CSE; marked `[AWAITING FACULTY APPROVAL]` for AI & ML. |
| 18 | Program Specific Outcomes | `academic.js` → `psos` | E | AI & ML PSOs needed. CSE PSOs are shown greyed out as "reference only". |
| 19 | Department Highlights | `academic.js` → `highlights` | E + C | AI & ML highlights placeholder, then 23 official CSE highlights. |
| 20 | Students (21 links) | `academic.js` → `students` | A | Official university student links. |
| 21 | International Relations | `academic.js` | A | Verbatim. |
| 22 | Sathyabama Centre for Advanced Studies (SCAS) | `academic.js` | A | Verbatim with official images. |
| 23 | Insights: Collaboration and MoUs | `facilities.js` → `insights` | C + E | MoU logos, 14 international universities, HackWithIndia MoU; AI & ML partnerships placeholder. |
| 24 | Insights: Facilities | `facilities.js` | C + E | Smart classrooms, internet, software, scholarships, startups, internships; AI & ML software stack placeholder. |
| 25 | Laboratories | `facilities.js` → `laboratories` | E + C | AI & ML lab placeholder and image placeholder, then 7 official CSE labs. |
| 26 | Events | `events.js` | E + C | AI & ML events placeholder, then 22 official CSE events (duplicates on the official page removed). |
| 27 | Frontier Lecture Series | `events.js` | C | Verbatim. |
| 28 | Professional Activities | `events.js` | C | Verbatim, including the student club list (Technosapiens AI-ML club is named on the official page). |
| 29 | Certification Courses | `placements.js` | C + E | AI & ML certifications placeholder. |
| 30 | Semester Abroad Programmes | `events.js` | C | Verbatim. |
| 31 | Placement | `placements.js` | E + C | AI & ML placement record placeholder (no figures invented), then official CSE content. |
| 32 | Curriculum | `placements.js` | E | AI & ML curriculum / syllabus required; official syllabus links kept. |
| 33 | Department International Journal | `placements.js` | C | Verbatim. |
| 34 | Distinguished Alumni (5) | `placements.js` → `alumni` | C | CSE alumni. **Named people; needs approval.** |
| 35 | Dean contact bar | `department.js` → `dean` | B | Dr. L. Lakshmanan, Dean – School of Computing, as published. No AI & ML contact was invented. |
| 36 | Connect bar, footer, footer-bottom links | `src/data/footer.js` | A | Verbatim, including "Copyright 2023". A prototype disclaimer line was added. |
| 37 | Admission enquiry panel, WhatsApp, phone, sticky bar | `footer.js` → `contactWidgets` | A | Official numbers and links. The panel links to the official form and **collects no data**. |

## Coordinator-supplied text (class D), kept verbatim

> Graduates of Computer Science and Engineering with the specialization in Artificial Intelligence and Machine Learning will be able to:
>
> - **PEO 1:** Exhibit technical expertise in the field of Artificial Intelligence and Machine Learning field.
> - **PEO 2:** Develop smart applications applying relevant AI algorithms to solve real-world problems.
> - **PEO 3:** Pursue advance research with the usage of appropriate tools and technologies to provide solutions to complex problems.

### Proposed corrections (not applied, need coordinator approval)

| PEO | As supplied | Suggested |
|---|---|---|
| PEO 1 | "...in the field of Artificial Intelligence and Machine Learning field." | "...in the field of Artificial Intelligence and Machine Learning." (removes the repeated "field") |
| PEO 3 | "Pursue advance research..." | "Pursue advanced research..." |

## Conflicts and errors found on the official page

These are reproduced as published. Please confirm the correct figure before release.

| Topic | Values on the official page |
|---|---|
| Computer systems | "4500+ systems" (Department Highlights) vs "2500+" (CSE counts) |
| Placement rate | "above 92%" (School intro) vs "98.18%" (Highlights) vs "98+" (counts) |
| Highest package | 41 LPA (School intro) vs 45.59 LPA (Virtusa) vs 50 LPA (Motorq) in other sections |
| Patents | "30 patents" (School intro) vs "15+ granted" (Highlights) |
| Footer | "Copyright 2023" is out of date |
| Internet facility | "Service Provider: 100 Mbps" looks like a data-entry error |
| Spelling as published | "Rakings", "Piaraes" (Piraeus), "Austrailia", "George Town", "Delorraine" |
| POs | The NBA Program Outcomes may have been revised; verify the current wording |
| People | The faculty member named in one event (Kannan R) belongs to CSE-AI, not CSE-AI & ML |

## What was deliberately not copied

- Third-party widgets: push notifications, chatbot, YouTube pop-up, Messenger.
- The admission enquiry web form with reCAPTCHA (replaced by a link to the official form).
- The 1024 px header overflow bug on the official site.
