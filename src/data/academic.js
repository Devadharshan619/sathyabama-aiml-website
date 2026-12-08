/**
 * Programmes, research tabs and the first accordion group
 * (PEOs, POs, PSOs, Department Highlights, Students, International Relations, SCAS).
 */
import { OFFICIAL_SITE, PH } from '../config/site';

const o = (path) => `${OFFICIAL_SITE}${path}`;

/** "Programme Offered" — official School of Computing list (class B). */
export const programmes = {
  source: 'B',
  title: 'Programme Offered',
  groups: [
    {
      id: 'ug',
      title: 'UG',
      icon: '/assets/icons/programme-cap-icon.png',
      items: [
        'B.E - CSE',
        'B.E - CSE with AI',
        'B.E - CSE with IoT',
        'B.E - CSE with DS',
        'B.E - CSE with AI and Robotics',
        { text: 'B.E - CSE AI and ML', highlight: true },
        'B.E - CSE with Block Chain Technology',
        'B.E - CSE with Cyber Security',
        'B.E - CSE and Business Systems',
        'B.Tech - AI and DS',
        'B.Tech - IT',
      ],
    },
    { id: 'pg', title: 'PG', icon: '/assets/icons/programme-cap-icon.png', items: ['M.E - CSE', 'M.Sc - Computer Science'] },
    { id: 'phd', title: 'Ph.D.', icon: '/assets/icons/programme-cap-icon.png', items: ['Ph.D in Computer Science & Engineering'] },
  ],
};

/** Research tabs — official generic descriptions (class B). */
export const researchTabs = {
  source: 'B',
  title: 'Research',
  tabs: [
    {
      id: 'funded',
      label: 'Funded Projects',
      image: '/assets/research/funded_0.jpg',
      text: '**Funding** is the act of providing financial resources, usually in the form of money, or other values such as effort or time, to finance a need, program, and project, usually by an organization or company.  Sources of funding include credit, venture capital, donations, grants, savings, subsidies, and taxes.',
    },
    {
      id: 'publications',
      label: 'Publications',
      image: '/assets/research/publication-Logo-final_0.jpg',
      text: 'The published material contributes to further research activities and achieves credit and citations. Publication of research work in the form of books, monographs, articles & research papers and other original works are means by which researchers communicate scholarly outcome and build their reputation among their peers.',
    },
    {
      id: 'patents',
      label: 'Patents',
      image: '/assets/research/patented_4.jpg',
      text: 'A Patent is a form of intellectual property that gives its owner the legal right to exclude others from making, using, selling and importing an invention for a limited period of years, in exchange for publishing an enabling public disclosure of the invention. In most countries patent rights fall under civil law and the patent holder needs to sue someone infringing the patent in order to enforce his or her rights.',
    },
  ],
  aimlNote: `AI & ML research domains, funded projects, publications and patents: ${PH.DEPT}`,
};

/**
 * PEOs — supplied by the department coordinator (class D). Wording preserved exactly.
 * Proposed grammar corrections are listed in CONTENT-SOURCE-REGISTER.md for approval
 * and are NOT applied here.
 */
export const peos = {
  intro:
    'Graduates of Computer Science and Engineering with the specialization in Artificial Intelligence and Machine Learning will be able to:',
  items: [
    { code: 'PEO 1', text: 'Exhibit technical expertise in the field of Artificial Intelligence and Machine Learning field.' },
    { code: 'PEO 2', text: 'Develop smart applications applying relevant AI algorithms to solve real-world problems.' },
    {
      code: 'PEO 3',
      text: 'Pursue advance research with the usage of appropriate tools and technologies to provide solutions to complex problems.',
    },
  ],
};

/** Program Outcomes as published on the official CSE page (class C — general reference). */
export const pos = [
  { code: 'PO1', title: 'Engineering Knowledge', text: 'Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.' },
  { code: 'PO2', title: 'Problem Analysis', text: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences' },
  { code: 'PO3', title: 'Design/Development of Solutions', text: 'Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.' },
  { code: 'PO4', title: 'Conduct Investigations of Complex Problems', text: 'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.' },
  { code: 'PO5', title: 'Modern Tool Usage', text: 'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations.' },
  { code: 'PO6', title: 'The Engineer and Society', text: 'Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice' },
  { code: 'PO7', title: 'Environment and Sustainability', text: 'Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development' },
  { code: 'PO8', title: 'Ethics', text: 'Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.' },
  { code: 'PO9', title: 'Individual and Teamwork', text: 'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.' },
  { code: 'PO10', title: 'Communication', text: 'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.' },
  { code: 'PO11', title: 'Project Management and Finance', text: 'Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.' },
  { code: 'PO12', title: 'Life-Long Learning', text: 'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.' },
];

/** PSOs of B.E. CSE — shown ONLY as labelled reference; they are not AI & ML PSOs. */
export const csePsosReference = [
  'PSO1 : Knowledge Discovery : To encourage students through industrial projects related to concept extraction, machine learning and big data analytics, related to real world’s applications specific to knowledge discovery.',
  'PSO2 : Leading Engineering Endeavors : To provide socially acceptable technical solutions to real world problems with the application of IoT and cloud computing techniques for sustainable development relevant to Professional Engineering practice.',
  'PSO3 : Application Development : Develop system designs and provide solutions for hardware and software requirements.',
];

const studentLinks = [
  ['Academic Calendar', o('/student/academic-calendar')],
  ['Student Council', o('/student/circulars')],
  ['Course Materials', 'https://sist.sathyabama.ac.in/sist_coursematerial/'],
  ['Scholarship Scheme', o('/student/scholarship')],
  ['Advisory Bureau for Higher Studies', o('/student/advisory-bureau-for-higher-studies')],
  ['Student Development Cell', o('/Student_Development_Cell')],
  ['Student Chapter', o('/student/student-chapters')],
  ['Counselling Services', o('/student/student-counseling-psychological-support-centre')],
  ['Help Desk', o('/student/help-desk')],
  ['Anti Ragging Cell', 'https://sist.sathyabama.ac.in/arc/'],
  ['Women Grievance Cell', o('/student/women-grievance-cell')],
  ['SC / ST Cell', o('/student/sc-st-cell')],
  ['Industry Institute Interaction Cell', o('/student/industry-institute%20-interaction-cell')],
  ['Anti - Discrimination Cell', o('/student/anti-discrimination-cell')],
  ['Students Grievance Redressal Cell', 'https://grievance.sathyabama.ac.in/grievance/'],
  ['Student Achievements', o('/Student_achievement')],
  ['Student Handbook', o('/student/student-handbook')],
  ['Entrepreneurship Development Cell', o('/entrepreneurship_development_cell')],
  ['Skill Development Centre', o('/campus-life/student-zone/skill-development-centre')],
  ['Internal Complaint Committee', o('/Internal_Complaint_Committee')],
  ['NCC/NSS/YRC', o('/campus-life/ncc/ncc-army')],
];

/** First accordion group (official order). The first item is open by default. */
export const programmeDetails = [
  {
    id: 'peos',
    title: 'Program Educational Objectives (PEOs)',
    source: 'D',
    open: true,
    blocks: [
      { type: 'p', text: peos.intro },
      { type: 'deflist', items: peos.items.map((p) => ({ term: p.code, text: p.text })) },
    ],
  },
  {
    id: 'pos',
    title: 'Program Outcomes (POs)',
    source: 'C',
    blocks: [
      {
        type: 'note',
        text: `General B.E. Program Outcomes as published on the official Department of CSE page (reference). AI & ML programme confirmation: ${PH.APPROVAL}`,
      },
      { type: 'ul', items: pos.map((p) => `**${p.code} ${p.title}:** ${p.text}`) },
    ],
  },
  {
    id: 'psos',
    title: 'Program Specific Outcomes (PSOs)',
    source: 'E',
    blocks: [
      {
        type: 'placeholder',
        title: PH.DATA,
        text: 'Program Specific Outcomes for the B.E. CSE – Artificial Intelligence and Machine Learning specialization have not been supplied. PSOs must be provided and approved by the department before publication. No PSOs have been invented here.',
      },
      { type: 'h', text: 'Reference only — PSOs of B.E. CSE (parent programme, not applicable to AI & ML)' },
      { type: 'ul', muted: true, items: csePsosReference },
    ],
  },
  {
    id: 'highlights',
    title: 'Department Highlights',
    source: 'C',
    blocks: [
      {
        type: 'placeholder',
        title: `AI & ML highlights — ${PH.DEPT}`,
        text: 'Programme-specific highlights (specialised labs, AI & ML clubs, projects, certifications, results) to be supplied by the department. The list below is the official Department of CSE highlights.',
      },
      {
        type: 'ul',
        items: [
          'The establishment of the state-of-the-art AI Supercomputing Facility, Metaverse Studio, and Drones & Robotics Experimentarium at the Sathyabama Centre for Advanced Studies.',
          'Excellent infrastructure with 19 state-of-art laboratories with 4500+ systems of the latest configuration and software.',
          'The Department of CSE in collaboration with 10+ IT Professional training institutes and companies established a Pre-incubation unit - Project Innovation and Development Centre (PRIDE) to offer 30+ professional training courses to students.',
          'The department has industry collaboration with ORACLE, Cisco, HCL, Space Zone India, NielsenIQ, NASSCOM, RedHat, MultiD Technology, and ExcelR Solutions resulting in certifications, internships, consultancy projects, and funding exceeding 60 Lakhs.',
          'Nodal centre of Govt. organizations like ISRO - Indian Institute of Remote Sensing (IIRS) and Virtual Labs – an initiative of the Ministry of Education under the National Mission on Education through ICT, Govt. of India.',
          'The department has sponsored research projects and consultancy projects worth Rs.3.48 Crores which includes DST-BDTD, DST SEED, AICTE, and MoES.',
          'The department has successfully incubated 5 startups through TBI and Sathyabama Innovation Council.',
          'The department under the School of Computing has created a world record for the most number of virtual academic programs (172+ programs) conducted during the pandemic benefiting students, researchers, and faculty members.',
          'Faculty from the CSE department holds a Guinness record for the world’s longest title of a book consisting of 27,978 characters.',
          'The department has 125+ doctorates specialized in different domains of Computer Science and Engineering.',
          'The department has 15+ granted patents and 10 copyrights filed on innovative products of students and faculties.',
          'The department holds 49 Books, 275 Book Chapters, and 7 monographs.',
          'There are 3797+ publications in refereed journals, a total citation count of 5000 plus, and a cumulative Impact Factor of 127.4 with an h-index of 27. All the final year students are motivated to write research articles on the innovation they had carried out during the project phase.',
          'The department has 10+ In-house projects completed and implemented in the department such as Online Feedback System, Project guide selection and evaluation, Alumni Management, Mentor Mentee Portal, On line Student On duty Management etc.',
          'The faculty members themselves are actively involved in nourishing their knowledge by attending the courses offered at IIT Kanpur, NIT Surathkal, ISRO, NITTTR, NPTEL, SWAYAM, Microsoft, Udemy, Udacity, Coursera, Google, IBM, etc. and have successfully completed more than 285 NPTEL courses with a few of them topping the category with Gold and Elite Certifications.',
          'The department faculty members share their knowledge and expertise not only with our students but also with the entire society by providing Online Video Lectures through YouTube and other Learning Management Systems.',
          'The department is a proud member of the following Professional bodies ACM-Student chapter, ACM-Women chapter, IEEE, OWASP-Student chapter, ISTE, CSI, and IEI.',
          'The department records the highest student placement of 98.18% for the last academic year. The highest package offered was 50 Lakhs per annum from Motorq Inc.',
          'Collaboration with 20+ foreign universities for Semester Abroad Programmes, Student Exchange Programmes, Staff Exchange Programmes, Student Internships Abroad, International Conferences, Knowledge Transformation, and Academic support.',
          'International Certification courses from HCL, Capgemini, IBM, Oracle, Microsoft, Red Hat, and Cisco are offered to the students to be industry-ready products.',
          'Value Added Courses - Phase-I with 4 courses, Phase-II with 5 courses, and Phase-III with 5 courses like Design Thinking using R Programming, Data Science, Network Engineering, Software Testing, Data Visualization, Cyber Security, Blockchain Technology, Data Structures, etc. are offered to supplement the curriculum for the students.',
          'To enrich student skillset and knowledge, the department has initiated various new student clubs like Google Club, Hardware and IoT Club, Technosapiens (AI-ML club), Cybug (Cyber Security club), Robrain (AI-Robotics club), Patterns (Data Science club), Connectors (IoT club), and Cryptzmine (Block chain club). Students were motivated to conduct technical quizzes, workshops, symposiums, seminars, and guest lectures as a part of club activity.',
        ],
      },
    ],
  },
  {
    id: 'students',
    title: 'Students',
    source: 'A',
    blocks: [
      {
        type: 'p',
        text: 'Sathyabama Institute of Science and Technology places emphasize on co-curricular and extracurricular activities These activities are student centered and primarily aims to supplement regular curricular activities.Its goal is to represent the student body in making the study experience as rewarding and enjoyable as possible.',
      },
      { type: 'linklist', items: studentLinks.map(([label, href]) => ({ label, href })) },
    ],
  },
  {
    id: 'international-relations',
    title: 'International Relations',
    source: 'A',
    blocks: [
      {
        type: 'p',
        align: 'justify',
        text: 'Centre for Academic Partnership & International Relations is an initiative of Sathyabama Institute of Science and Technology devoted to promote academic alliances with Universities and Institutes at National and International level. The Centre establishes a link through Memorandum of Understanding to facilitate Research Collaboration, Student Exchange Programmes and Faculty Exchange Programmes.',
      },
      { type: 'linklist', items: [{ label: 'Read More', href: o('/international-relations/overview') }] },
    ],
  },
  {
    id: 'scas',
    title: 'Sathyabama Centre for Advanced Studies (SCAS)',
    source: 'A',
    blocks: [
      {
        type: 'p',
        align: 'justify',
        text: 'The Sathyabama Centre for Advanced Studies (SCAS) is one of the leading computing centres having state-of-the-art computing facilities, catering to the engrossing demands of high-performance computing, drones and robot capabilities, augmented and virtual reality, and 3D technology for engineering and scientific research. The SCAS facility includes the following centres:',
      },
      {
        type: 'ul',
        items: [
          'AI Supercomputing facility',
          'Metaverse Studio',
          'Drones and Robotics Experimentarium',
          'Advanced Characteristics Lab',
          'Makerspace',
          'Centre for Innovation and Technology Transfer',
          'Centre for Academic Partnership & International Relations',
          'Media Centre',
        ],
      },
      { type: 'img', src: '/assets/facilities/sist-day-103935-2.jpg', alt: 'Sathyabama Centre for Advanced Studies', width: 651, height: 440 },
      { type: 'p', strong: true, text: 'AI Supercomputing Facility' },
      {
        type: 'p',
        align: 'justify',
        text: 'The AI supercomputing facility at SCAS is a coalition of computing, graphics, and network. The facility is housed with state-of-the-art GPU computing systems configured with a sophisticated software stack of Artificial Intelligence. The facility has the ability to provide distributed supercomputing environment and is connected by a high-speed network system.',
      },
      { type: 'p', text: '**Specifications:** NVIDIA RTX 3000 SERIES GPU, HEXA CORE 12 THREAD PROCESSOR WITH 4.3Ghz SPEED, 1 TB STORAGE, 12 GB VRAM, 16 GB DRAM' },
      { type: 'img', src: '/assets/facilities/SIST-DAY12847.jpg', alt: 'AI Supercomputing Facility', width: 670, height: 503 },
      { type: 'p', strong: true, text: 'Metaverse Studio' },
      {
        type: 'p',
        align: 'justify',
        text: 'The Metaverse studio at SCAS provides a dedicated arena for exploring Augmented Reality (AR) and Virtual Reality (VR) technologies. This studio is equipped with technologies that include software and hardware engine, VR headsets, and workstations to help students and researchers experiment and create innovations in a wide range of industries.',
      },
      { type: 'p', text: '**Specifications:** OCULUS QUEST (120 GB), AR ENGINE UNREAL ENGINE UNITY 3D HIGH REFRESH RATE AR COMPACTIBLE 55’ DISPLAY' },
      { type: 'img', src: '/assets/facilities/SIST-DAY12928.jpg', alt: 'Metaverse Studio', width: 611, height: 458 },
      { type: 'p', strong: true, text: 'Drones and Robotics Experimentarium' },
      {
        type: 'p',
        align: 'justify',
        text: 'The Drones and Robotics Experimentarium at SCAS pushes the boundaries of involving students and researchers in working on autonomous drones, rovers and robot capabilities. Technologically advanced programmable drones and rovers perform impressive real-world tasks that build excitement for students especially from specialization background.',
      },
      { type: 'p', text: '**Specifications:** AI PROGRAMMABLE DRONES (5 Nos.) and AI ROVER WITH 3D SENSORS (5 Nos.)' },
      { type: 'img', src: '/assets/facilities/SIST-DAY12798.jpg', alt: 'Drones and Robotics Experimentarium', width: 572, height: 429 },
    ],
  },
];
