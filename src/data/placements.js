/**
 * Recruiters, testimonials, placement, certification courses, curriculum, journal and alumni.
 *
 * HOW TO UPDATE PLACEMENTS / RECRUITERS
 *   - Recruiter logos: add a PNG (≈150×108, transparent) to public/assets/recruiters/
 *     and add its path to `recruiterLogos`.
 *   - AI & ML placement facts: replace the placeholder in `placement` with verified
 *     statements (source 'D'). Never copy CSE figures into the AI & ML section.
 */
import { PH } from '../config/site';

/** "OUR TOP RECRUITERS" marquee — official School of Computing logos (class B). */
export const recruiterLogos = Array.from({ length: 40 }, (_, i) => ({
  src: `/assets/recruiters/recruiter-${String(i + 1).padStart(2, '0')}.png`,
  alt: `Recruiter logo ${i + 1}`,
}));

/** "STUDENT TESTIMONIALS" marquee — official CSE / IT testimonial cards (class C). */
export const testimonials = [
  '2023-Testimonial-Amazon-CSE-2-.jpg',
  '2023-Testimonial-Presidio-CSE.jpg',
  '2023-Testimonial-Sterlite-IT.jpg',
  'SIST-2022-38110044-CSE-Deloitte-Sujith-Kumar.jpg',
  'SIST-2022-38110094-CSE-CSG-Sai-Tejaswi.jpg',
  'SIST-2022-38110185-CSE-Gurrala-Sairam-reddy-FRESHWORKS.jpg',
  'SIST-2022-38110196-CSE-LocalStack-Harsh-Bardhan-Mishra.jpg',
  'SIST-2022-38110301-CSE-Walmat-Manjunath.jpg',
  'SIST-2022-38110358-CSE-Nokia-Nayana.jpg',
  'SIST-2022-38110366-CSE-Siemens-Tumula-Nikhil.jpg',
  'SIST-2022-38110407-CSE-SliconLabs-Piu.jpg',
  'SIST-2022-38110464-CSE-Cisco-Rohit-Varma.jpg',
  'SIST-2022-38110522-CSE-Verizon-Sadu-Shashank-Reddy.jpg',
  'SIST-2022-38110549-CSE-Cisco-Sreenidhi.jpg',
  'SIST-2022-38110553-CSE-STL-Srija-Saha.jpg',
  'SIST-2022-38110570-CSE-Sumana-Saha-DELOITTE.jpg',
  'SIST-2022-38110605-CSE-Ernst-Young-TUMU-RENU-SRI.jpg',
  'SIST-2022-38110640-CSE-WellsFargo-VenkateshwarS.jpg',
  'SIST-2022-38120031-WELLS-FARGO-Immaculate-Maria-Fernando.jpg',
  'SIST-2022-38120057-Publicis-Sapient-Piyush-Sinha.jpg',
  'SIST-2022-38120059-HCL-Pradyotan-Raju.jpg',
  'SIST-2022-38120081-IT-Bank-of-America-Soundharya-S.jpg',
].map((file) => ({ src: `/assets/students/${file}`, alt: `Student placement testimonial – ${file.replace(/\.jpg$/, '').replace(/-/g, ' ')}` }));

/** Certification Courses accordion (class C). */
export const certificationCourses = [
  { type: 'p', align: 'justify', text: 'CSE Department conducts various certification programmes such as CCNA through Cisco Academy, RHCE through Redhat Academy, IoT certification, VMWare, Cloud Computing and a lot more certifications.' },
  { type: 'img', src: '/assets/academics/cisco_0.jpg', alt: 'Cisco Lab', width: 521, height: 347, caption: 'Cisco Class commenced on Sep 7, 2019 Saturday from 9.00 am to 1.00 pm' },
  { type: 'img', src: '/assets/academics/RedHata.jpg', alt: 'Redhat Academy', width: 521, height: 390 },
  { type: 'p', align: 'justify', text: 'Department of Computer science and Engineering along with Advantage Pro signed MoU with Redhat Academy and  Conducting Red hat Linux Certification Course for the UG/PG Students.Third batch of Linux Certification Course started on  July 2019 with 48 Registered Students' },
  { type: 'img', src: '/assets/academics/raspberrya.png', alt: 'Raspberry Pi Lab', width: 517, height: 330, caption: 'Workshop on Raspberry pi 3 -  Mr.Nirmal Sharavanan, Breathe Electonics on 29th  and 30th January 2019.' },
  { type: 'img', src: '/assets/academics/avsvmware2.jpg', alt: 'VMware Centre of Excellence', width: 514, height: 326 },
  { type: 'p', align: 'justify', text: 'School of Computing has signed MOU with VMware for establishing the Center of Excellence. As an outcome of the MOU, the experts from the industry are conducting training programs and certification courses on Virtualization and Cloud Computing technologies to the students of CSE, IT and ECE.' },
  { type: 'p', align: 'justify', text: '**NPTEL/UDEMY/UDACITY COURSES** Our students have attended courses in NPTEL/Udemy and udacity and have successfully completed the course. The following are some of the student with ELITE certification in NPTEL courses attended.' },
  {
    type: 'table',
    head: ['S.No', 'Batch', 'Roll No.', 'Name of the Student', 'NPTEL Course Title', 'Secured %'],
    rows: [
      ['1', '2016-2020', '16SCS1619', 'Harika Puppala', 'Programming, Data structures and algorithms using Python', 'ELITE'],
      ['2', '2016-2020', '16SCS1612', 'Praneeth Reddy', 'Data structure and algorithms using Python', 'ELITE'],
      ['3', '2016-2020', '16scs1556', 'Pannala Sai Varun', 'Programming in c++', 'ELITE'],
      ['4', '2015-2019', '15SIT965', 'Sundhari.G', 'Cloud Computing', 'ELITE'],
      ['5', '2015-2019', '15SIT816', 'Priyadharshini.J', 'Cloud Computing', 'ELITE'],
      ['6', '2015-2019', '15SIT811', 'Lidia Violet A', 'Cloud Computing', 'ELITE'],
    ],
  },
  { type: 'img', src: '/assets/academics/redhat-exam.png', alt: 'Redhat Academy RHCSA Exam', width: 519, height: 220, caption: 'REDHAT RHCSA – Certfication Exam @ Sathyabama' },
  {
    type: 'placeholder',
    title: `AI & ML certifications — ${PH.DEPT}`,
    text: 'AI & ML specific certification courses and NPTEL / online course achievements of AI & ML students to be supplied by the department.',
  },
];

/** Placement accordion. */
export const placement = [
  {
    type: 'placeholder',
    title: `AI & ML placement record — ${PH.DATA}`,
    text: 'Placement percentage, recruiters and offers for B.E. CSE – AI & ML students (verified by the Placement Cell) to be supplied. The content below is the official Department of CSE placement information and must not be read as AI & ML-specific.',
  },
  { type: 'h', text: 'Our Top Recruiters', center: true },
  { type: 'img', src: '/assets/recruiters/our-top-recruiters_2.jpg', alt: 'Our Top Recruiters', width: 471, height: 535 },
  { type: 'p', align: 'justify', text: 'Our student Mr Sudharshan Parthasarathy (CSE 2020-24) got placed at Virtusa with a package of 45.59 Lakhs per annum.' },
  { type: 'img', src: '/assets/recruiters/CTC-2.png', alt: 'Virtusa placement 45.59 LPA', width: 380, height: 460 },
  { type: 'p', align: 'justify', text: 'Our student Mr Kannan R (CSE-AI) got placed in Motorq, Inc. for the highest package of 50 Lakhs per Annum' },
  { type: 'img', src: '/assets/recruiters/CTC_0.jpg', alt: 'Motorq placement 50 LPA', width: 452, height: 640 },
  { type: 'p', align: 'justify', text: 'Our students got placed in Human Resocia for a package of 18 Lakhs per annum.' },
  { type: 'img', src: '/assets/recruiters/2016_2020_b_sel_0.jpg', alt: 'Nuclei placement', width: 521, height: 391 },
  { type: 'p', align: 'justify', text: 'Our students Mr. Praneeth Reddy and Mr. Akash Sareen got placed in Nuclei for a package of 16 Lakhs per annum.' },
  { type: 'img', src: '/assets/recruiters/Amazon_0.jpg', alt: 'Amazon Placed CSE Students', width: 668, height: 424, caption: 'Our CSE students (2016-2020) placed in Amazon with Chancellor Mam' },
  { type: 'img', src: '/assets/recruiters/Capgemini.jpg', alt: 'CapGemini Placed CSE Students', width: 667, height: 426, caption: 'Our CSE students (2016-2020) placed in CapGemini with Chancellor Mam' },
  { type: 'img', src: '/assets/recruiters/HCL-Select-1.jpg', alt: 'HCL Placed CSE Students', width: 668, height: 425, caption: 'Our CSE students (2016-2020) placed in HCL with Chancellor Mam' },
  { type: 'img', src: '/assets/recruiters/HumanResocia.jpg', alt: 'HumanResocia Placed CSE Students', width: 666, height: 424, caption: 'Our CSE students (2016-2020) placed in HumanResocia with Chancellor Mam' },
  { type: 'img', src: '/assets/recruiters/Seimens.jpg', alt: 'Siemens Placed CSE Students', width: 668, height: 424, caption: 'Our CSE students (2016-2020) placed in Siemens with Chancellor Mam' },
  { type: 'img', src: '/assets/recruiters/TCS-PLACEMENT_sel.jpg', alt: 'TCS Placement', width: 665, height: 424, caption: 'TCS Placement Conducted at our campus on 3rd December, 2018' },
  { type: 'img', src: '/assets/recruiters/WIPRO-PLACEMENT_SEL.jpg', alt: 'Wipro Placement', width: 520, height: 329, caption: 'Wipro Placement Conducted at our campus on 11th September, 2018' },
  { type: 'img', src: '/assets/recruiters/CTS-PLACEMENT-2018sel.jpg', alt: 'CTS Placement November 2018', width: 521, height: 331, caption: 'CTS Placement Conducted at our campus on 26th November, 2018' },
  { type: 'img', src: '/assets/recruiters/CTS-PLACEMENT-sel.jpg', alt: 'CTS Placement September 2018', width: 519, height: 329, caption: 'CTS Placement Conducted at our campus on 8th September, 2018' },
  { type: 'img', src: '/assets/recruiters/placement.jpg', alt: 'Placed Students of Sathyabama', width: 519, height: 346, caption: 'Students placed by our Campus Recruitment' },
  { type: 'h', text: 'Our Entrepreneurs', center: true },
  { type: 'img', src: '/assets/recruiters/entrepreneurs2.jpg', alt: 'Our Entrepreneurs', width: 474, height: 535 },
];

/** Curriculum accordion. */
export const curriculum = [
  {
    type: 'placeholder',
    title: `AI & ML curriculum — ${PH.DATA}`,
    text: 'Semester-wise course list and syllabus of B.E. CSE – Artificial Intelligence and Machine Learning (Regulations 2023 / 2026) to be supplied or linked by the department. The official university syllabus portal is linked below.',
  },
  { type: 'p', strong: true, text: 'Highlights of the Course Curriculum' },
  {
    type: 'ul',
    items: [
      'Choice Based Credit System',
      'Provision to choose Course and Instructor',
      'Professional Training Courses from first Semester',
      'Semester Abroad Programme',
      'Non Credit courses',
      'Students admitted are from diverse states and culture, with diverse needs',
      'Orientation/Induction Programmes are conducted for entrants to create awareness',
      'Special Classes for the slow learners are conducted after the regular hours',
      'Computer programming classes for Non-computer based Students, Communication or Language Coaching',
      'Add-on Courses are offered to advanced learners.They are encouraged to Publish papers in indexed conferences/journals',
      'Apart from regular courses the students are encouraged to pursue certification courses,online courses(NPTEL,SWAYAM)and skill development courses',
      'Value added Courses,Certification Courses from IBM,Red hat Linux,Oracle,Microsoft,CISCO conducted on weekends',
      'Students are encouraged to participate in various clubs of SDC',
      'Civil Service Coaching through Jeppiaar IAS Academy',
      'Placement Training through Placement cell from first year',
    ],
  },
  {
    type: 'linklist',
    items: [
      { label: 'Click Here to Download', href: 'https://sist.sathyabama.ac.in/syllabus2019/schoolWiseSyllabus.php?id=1&school=COMPUTING&shortname=soc&regularpt=regular' },
      { label: 'Regulations 2023 syllabus portal', href: 'https://sist.sathyabama.ac.in/syllabus2023/syllabus.php' },
      { label: 'Regulations 2026 syllabus portal', href: 'https://syllabus.sathyabama.ac.in/syllabus2026/' },
    ],
  },
];

/** Department International Journal accordion (class C). */
export const journal = [
  { type: 'p', align: 'justify', text: 'Our CSE department is proud to share about our International Journal named " International Journal on Information Sciences & Computing " which provides a platform for research scholars, faculty members, students, and industry people to share their recent innovative ideas and advancements in research.  The Journal is purely dedicated to publish only high-quality research papers that provides solution to current research problems in National and International level.' },
  { type: 'linklist', items: [{ label: 'Click Here to know more about the Journal', href: 'http://www.journals-sathyabama.com/archives/iisc_vol1.php' }] },
];

/** Distinguished Alumni — official Department of CSE alumni (class C). */
export const alumni = {
  source: 'C',
  title: 'Distinguished Alumni',
  items: [
    { name: 'Mr. Bikram Shivakumar, M.D, Shiva Groups. (1994-1998)', image: '/assets/alumni/bikram.jpg' },
    { name: 'Mr.Balraj Kunnath, Director, Microsoft, USA (1991-1995)', image: '/assets/alumni/Balraj.jpg' },
    { name: 'Mr.Prasan Prabhakar, V.P , CTS (1989-1993)', image: '/assets/alumni/prsana.jpg' },
    { name: 'Dr. P. Sakthivel, Professor, Anna University (1988-1992)', image: '/assets/alumni/Shakthivel.jpg' },
    { name: 'Ms. Mary Isaac, Engineer, Dell Texas (2005-2009)', image: '/assets/alumni/sangeetha2.jpg' },
  ],
};
