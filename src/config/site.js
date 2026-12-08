/**
 * Global site configuration.
 *
 * REVIEW_MODE
 *   true  -> small "source" tags are shown beside every section so reviewers can see
 *            which text is official, which was supplied by the coordinator and which is
 *            still a placeholder. Keep this ON while the year coordinator / faculty review.
 *   false -> tags are hidden (use only after every placeholder has been replaced and
 *            institutional approval has been received).
 */
export const REVIEW_MODE = true;

/** Root of the official university website. All institutional links point here. */
export const OFFICIAL_SITE = 'https://www.sathyabama.ac.in';

/** The official page this replica is modelled on. */
export const REFERENCE_PAGE = `${OFFICIAL_SITE}/academics/schools/school-computing`;

/**
 * Content source classes used throughout the data files.
 * A = official university-level information
 * B = official School of Computing information
 * C = official general Department of CSE information (parent department, NOT AI & ML specific)
 * D = confirmed AI & ML specialization information (supplied by the department coordinator)
 * E = temporary AI & ML placeholder (must be replaced / approved)
 */
export const SOURCES = {
  A: { label: 'Official · University', tone: 'official' },
  B: { label: 'Official · School of Computing', tone: 'official' },
  C: { label: 'Official · Dept. of CSE (parent dept.)', tone: 'parent' },
  D: { label: 'AI & ML · Supplied by coordinator', tone: 'confirmed' },
  E: { label: 'Placeholder · Awaiting approval', tone: 'placeholder' },
};

/** Standard placeholder markers (search the project for these strings to find what is pending). */
export const PH = {
  DEPT: '[PLACEHOLDER — DEPARTMENT TO PROVIDE]',
  APPROVAL: '[AWAITING FACULTY APPROVAL]',
  DATA: '[AI & ML PROGRAMME DATA REQUIRED]',
  IMAGE_LAB: '[IMAGE REQUIRED — AI & ML LABORATORY]',
};
