/**
 * Header / navigation data.
 * Source: https://www.sathyabama.ac.in/academics/schools/school-computing (captured 08 Dec 2026).
 * Class A (official university-level). Links point to the live official pages.
 * The "AI & ML Department" sub-menu (under Academics) is the only addition: it holds in-page
 * anchors for this department page.
 */
import { OFFICIAL_SITE } from '../config/site';

const o = (path) => (path.startsWith('http') ? path : `${OFFICIAL_SITE}${path}`);

export const socialTop = [
  { id: 'fb', label: 'Facebook', href: 'https://www.facebook.com/SathyabamaOfficial/' },
  { id: 'twit', label: 'Twitter / X', href: 'https://twitter.com/sathyabamaSIST' },
  { id: 'insta', label: 'Instagram', href: 'https://www.instagram.com/sathyabama.official' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCkBMqT83pxjwPhh8mUpZ0hQ' },
];

export const topMenu = [
  { label: 'Sathyabama-(IDP) 2026-2030', href: 'https://heyzine.com/flip-book/6dc3b847e5.html' },
  { label: 'SAEEE 2027-Entrance Exam for ENGG. & ARCH- Apply Now', href: 'https://saeee2027.sathyabama.ac.in/' },
  {
    label: 'Campus Life',
    href: o('/campus-life'),
    children: [
      { label: 'Overview', href: o('/campus-life') },
      { label: 'Our Campus', href: o('/campus-life/academic-blocks') },
      { label: 'Culturals', href: o('/campus-life/arts-and-culture') },
      { label: 'Auditoriums and Conference Halls', href: o('/campus-life/auditoriums-conference-facility') },
      { label: 'Hostel Facility', href: o('/campus-life/hostel-facility') },
      { label: 'Sports', href: o('/campus-life/sports') },
      { label: 'Transport Facility', href: o('/campus-life/transport-facility') },
      { label: 'Student Zone', href: o('/student') },
      { label: 'Startup Ecosystem', href: 'https://sathyabama-startup.com/' },
      { label: 'Media Centre', href: o('/Media_Centre') },
      { label: 'Facilities', href: 'https://sist.sathyabama.ac.in/sist_naac/facilities/SIST_Facilities.pdf' },
    ],
  },
  { label: 'Alumni', href: 'https://alumni.sathyabama.ac.in' },
  { label: 'Careers', href: o('/Careers') },
  {
    label: 'Campuses',
    href: o('/campuses/'),
    children: [{ label: 'SIST Sriperumbudur', href: o('/campuses/') }],
  },
];

export const loginMenu = [
  {
    label: 'Web Mail Login',
    href: 'https://accounts.google.com/signin/v2/identifier?continue=https%3A%2F%2Fmail.google.com%2Fmail%2F&service=mail&hd=sathyabama.ac.in',
  },
  { label: 'ERP Login', href: 'https://erp.sathyabama.ac.in' },
  { label: 'LMS Login', href: 'https://sathyabama.cognibot.in/' },
  { label: 'e-Library Login', href: 'https://sist.knimbus.com/' },
];

/** In-page anchors for this department page (used in the Academics menu and by search). */
export const departmentAnchors = [
  { label: 'Department Overview', href: '#overview' },
  { label: 'Programme Offered', href: '#programmes' },
  { label: 'Department Profile', href: '#department' },
  { label: 'Research', href: '#research' },
  { label: 'Vision and Mission', href: '#vision-mission' },
  { label: 'PEOs / POs / PSOs', href: '#peos' },
  { label: 'Insights & Facilities', href: '#insights' },
  { label: 'Laboratories', href: '#laboratories' },
  { label: 'Events', href: '#events' },
  { label: 'Placement', href: '#placement' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Distinguished Alumni', href: '#alumni' },
  { label: 'Contact', href: '#contact' },
];

export const mainNav = [
  {
    label: 'About Us',
    href: o('/about-us'),
    children: [
      { label: 'Vision and Mission', href: o('/academics/vision-and-mission') },
      { label: 'Core Values', href: o('/core-values') },
      { label: 'Overview', href: o('/about-us') },
      { label: 'Founder Chancellor', href: o('/about-us/founder-chancellor') },
      { label: 'Chancellor', href: o('/about-us/chancellor-president') },
      { label: "Vice Chancellor's Desk", href: o('/about-us/vice-chancellor-desk') },
      {
        label: 'Governance',
        href: o('/about-us/committee'),
        children: [
          { label: 'Executive Council', href: o('/about-us/committee/board-of-management') },
          { label: 'Academic Council', href: o('/about-us/committee/academic-council') },
          { label: 'Finance Committee', href: o('/finance') },
        ],
      },
      { label: 'Evolution', href: o('/sathyabama_evolution') },
      { label: 'Accreditation and Accolades', href: o('/about-us/accreditation-and-accolades') },
      { label: 'Sustainable Development', href: o('/Sustainable_Development') },
    ],
  },
  {
    label: 'Academics',
    href: o('/academics'),
    children: [
      { label: 'AI & ML Department', href: '#overview', children: departmentAnchors },
      { label: 'Programmes Offered', href: o('/admissions/programs-offered') },
      {
        label: 'Curriculum and Syllabus',
        href: o('/academics/curriculum-syllabus'),
        children: [
          { label: 'Regulations 2019', href: 'https://sist.sathyabama.ac.in/syllabus2019/syllabus.php' },
          { label: 'Regulations 2023', href: 'https://sist.sathyabama.ac.in/syllabus2023/syllabus.php' },
          { label: 'Regulations 2026', href: 'https://syllabus.sathyabama.ac.in/syllabus2026/' },
        ],
      },
      { label: 'Schools', href: o('/academics/schools') },
      { label: 'Faculty', href: o('/faculty_') },
      {
        label: 'Academic Regulations',
        href: o('/academics'),
        children: [
          { label: 'UG B.E.B.TECH.', href: o('/sites/default/files/2023-04/ACADEMIC%20REGULATION%20UG%20B.E.B.TECH_.pdf') },
          { label: 'UG B.A.B.SC.', href: o('/sites/default/files/2023-04/ACADEMIC%20REGULATION%20UG%20B.A.B.SC_.pdf') },
          { label: 'PG M.E.M.TECH.', href: o('/sites/default/files/2023-04/ACADEMIC%20REGULATION%20PG%20M.E.M.TECH_.pdf') },
        ],
      },
      { label: 'Events', href: o('/events') },
      {
        label: 'Examinations',
        href: o('/academics/examinations'),
        children: [
          { label: 'Time Table', href: o('/academics/time_table') },
          { label: 'Result', href: o('/news/end-semester-examination-results-aprmay-2026') },
          { label: 'Certificate Verification', href: 'https://sathyabamauniversity.directverify.in/' },
          { label: 'Services', href: o('/student/examinationservices') },
          { label: 'Feedback', href: o('/form/courses-feedback-form') },
        ],
      },
      { label: 'Library', href: o('/academics/library') },
      { label: 'Stakeholders Feedback', href: o('/stakeholder_feedback') },
      { label: 'Honoris-Causa', href: o('/academics/awards/honoris-causa') },
      {
        label: 'Institutional Development Plan 2026',
        href: 'https://sist.sathyabama.ac.in/website/download/Sathyabama%20Institutional%20Development%20Plan_2026-2030.pdf',
      },
    ],
  },
  {
    label: 'Admissions',
    href: o('/admissions'),
    children: [
      { label: 'Under Graduate', href: o('/admissions/under-graduate') },
      { label: 'Post Graduate', href: o('/admissions/post-graduate') },
      { label: 'Online Learning', href: 'https://sist.sathyabama.ac.in/odl/' },
      { label: 'FAQ', href: o('/academics/FAQ') },
      {
        label: 'Prospectus',
        href: 'https://sist.sathyabama.ac.in/website/download/2026%20-%20PROSPECTUS%20-%20SATHYABAMA%20-%2011.02.2026.pdf',
      },
    ],
  },
  {
    label: 'Research',
    href: o('/research'),
    children: [
      {
        label: 'Ph.D',
        href: o('/research/academic-research'),
        children: [
          { label: 'PhD Fees', href: 'https://fees.sathyabama.ac.in/phdfees_home.php' },
          { label: 'Regulations', href: o('/research/regulations') },
          { label: 'Announcements', href: o('/research/announcements') },
          { label: 'Downloads', href: o('/research/downloads') },
          { label: 'Supervisors', href: o('/research/supervisors') },
          { label: 'Enquiry', href: o('/research/enquiry') },
          { label: 'FAQ', href: o('/faq-page') },
          { label: 'Contact Us', href: o('/research/director-research/contact-us') },
        ],
      },
      { label: 'Research Centres', href: o('/research/research-centres') },
      { label: 'Publications', href: o('/research/publications') },
      { label: 'Patents', href: o('/Patent') },
      { label: 'Startups', href: o('/startups') },
      { label: 'Seed Funding', href: o('/SeedFunding') },
    ],
  },
  {
    label: 'Placements',
    href: o('/placements/overview'),
    children: [
      { label: 'About us', href: o('/placement/about_us') },
      { label: 'Training', href: o('/placements/training_placement_process') },
      { label: 'Recruitments', href: o('/placements/recruitments') },
      { label: 'Internships', href: o('/placements/internships') },
      { label: 'Industry Relations', href: o('/placements/Industry-Relations') },
      { label: 'Certifications', href: o('/placements/employability-training/certification-programs') },
      { label: 'Testimonial', href: o('/placements/Placement%20Testimonial') },
      { label: 'Infrastructure', href: o('/placements/infrastructure-facilities') },
      { label: 'Gallery', href: o('/placements/placement_gallery') },
      { label: 'Contact Us', href: o('/placements/contact-us') },
    ],
  },
  {
    label: 'Online Fee',
    href: 'https://feeportal.sathyabama.ac.in/account/login',
    children: [
      { label: 'Fee (2026-2027)', href: 'https://feeportal.sathyabama.ac.in/account/login' },
      { label: 'First Year Fee', href: 'https://feeportal.sathyabama.ac.in/account/first-year-tuition-fees-login' },
      { label: 'Online Certificate', href: 'https://feeportal.sathyabama.ac.in/account/Certificate' },
    ],
  },
  {
    label: 'IQAC',
    href: o('/academics/iqac'),
    children: [{ label: 'IQAC', href: o('/academics/iqac') }],
  },
];

/** Rotating ranking / accreditation logos shown at the right of the header (official). */
export const rankingLogos = [
  { src: '/assets/branding/rot-logo_0005_logo.jpg', alt: 'NAAC' },
  { src: '/assets/branding/rot-logo_0003_NIRF.jpg', alt: 'NIRF' },
  { src: '/assets/branding/rot-logo_0004_National_Board_of_Accreditation.jpg', alt: 'National Board of Accreditation' },
  { src: '/assets/branding/rot-logo_0002_QSAsia--logo-1623329081417.jpg', alt: 'QS Asian University Rankings' },
  { src: '/assets/branding/rot-logo_0001_QSWUR-logo-1623329081417.jpg', alt: 'QS World University Rankings' },
  { src: '/assets/branding/rot-logo_0000_Timesnow-Sathyabama-Raking.jpg', alt: 'THE World University Rankings' },
  { src: '/assets/branding/rot-logo_0006_ABET.jpg', alt: 'ABET' },
];

export const breadcrumb = [
  { label: 'Home', href: OFFICIAL_SITE, home: true },
  { label: 'Academics', href: o('/academics') },
  { label: 'Schools', href: o('/academics/schools') },
  { label: 'School of Computing', href: o('/academics/schools/school-computing') },
  { label: 'CSE – AI & ML' },
];

/** News ticker (official university news, class A). */
export const newsTicker = [
  { label: 'Sathyabama Convocation 2026 |  Convocation Report - Allied Health and Healthcare Sciences (2025-2026)', href: o('/news/sathyabama-convocation-2026-convocation-report-allied-health-and-healthcare-sciences-2025-2026') },
  { label: 'SAEEE -2027 - ENTRANCE EXAM FOR ENGINEERING & ARCHITECTURE- APPLY NOW', href: o('/news/saeee-2027-entrance-exam-engineering-architecture-apply-now') },
  { label: 'Sathyabama Celebrating 39 years of Vision, Values & Excellence', href: o('/news/sathyabama-celebrating-39-years-vision-values-excellence') },
  { label: 'TECHNO SUMMIT 26', href: o('/news/techno-summit-26') },
  { label: "India Today - India's Best Universities Rankings 2026", href: o('/news/india-today-indias-best-universities-rankings-2026') },
  { label: 'Entering our 26th Year as DEEMED TO BE UNIVERSITY - July 16,2026', href: o('/news/entering-our-26th-year-deemed-be-university-july-162026') },
  { label: 'End Semester Examination Results (Apr/May 2026)', href: o('/news/end-semester-examination-results-aprmay-2026') },
  { label: 'Sathyabama Alumna Secures All India 9th Rank in  Indian Forest Service -IFS Examination', href: o('/news/sathyabama-alumna-secures-all-india-9th-rank-indian-forest-service-ifs-examination') },
  // Official headline wording kept as published ("Rakings" is a typo on the official site — flagged for review).
  { label: 'The World University Rakings 2026', href: o('/news/world-university-rakings-2026') },
  { label: "NIRF - Ranked 53 among India's Top 100 Universities", href: o('/news/nirf-ranked-53-among-indias-top-100-universities') },
];
