/**
 * Department page — top half content.
 * Every block carries a `source` (see src/config/site.js → SOURCES).
 * Inline formatting inside text: **bold** and [link text](https://url)
 */
import { PH } from '../config/site';

export const pageTitle = 'B.E. CSE – Artificial Intelligence and Machine Learning';

export const banners = [
  {
    src: '/assets/banners/Computing_0.jpg',
    alt: 'Sathyabama Institute of Science and Technology – School of Computing',
    width: 2400,
    height: 600,
    source: 'B',
  },
  {
    src: '/assets/banners/SIST---Computing-Web-Banner--1600x600px-.jpg',
    alt: 'School of Computing programmes banner listing B.E. CSE with specialization in AI & ML',
    width: 1600,
    height: 600,
    source: 'B',
  },
];

/** Department overview shown directly under the banners. */
export const intro = [
  {
    source: 'E',
    blocks: [
      {
        type: 'p',
        align: 'justify',
        text: `${PH.APPROVAL} The **B.E. Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning** is offered by the Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology. The programme is intended to build a strong foundation in computer science together with focused study of machine learning, deep learning, data analytics and intelligent systems. Students are expected to apply AI techniques to real-world problems through laboratory work, projects, internships and research. ${PH.DEPT} — the department should replace this paragraph with the approved programme introduction.`,
      },
    ],
  },
  {
    source: 'B',
    heading: 'About the School of Computing',
    blocks: [
      {
        type: 'p',
        align: 'justify',
        serif: true,
        text: 'The School of Computing, Sathyabama Institute of Science and Technology welcomes you all. The School of Computing comprises of Department of Computer Science and Engineering and Department of Information Technology.  The Department of Computer Science and Engineering provides B.E. Computer Science and Engineering with NBA accreditation, B.E. Computer Science and Engineering with specialization in Artificial Intelligence, B.E. Computer Science and Engineering with specialization in Data Sciences, B.E. Computer Science and Engineering with specialization in IoT, B.E - Computer Science and Engineering with specialization in Artificial Intelligence and Robotics,B.E - Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning,B.E - Computer Science and Engineering with specialization in Block Chain Technology,B.E - Computer Science and Engineering with specialization in Cyber Security, M.E. Computer Science and Engineering programmes.  The Department of Information Technology provides B.Tech Information Technology.  The school also offers Ph.D. in Computer Science and Engineering, B.Sc. Computer Science, M.Sc. Computer Science and many certification courses.',
      },
      {
        type: 'p',
        align: 'justify',
        serif: true,
        text: 'The School has MoU with top-notch industries like IBM, Virtusa, Oracle, VMWare, RedHat, Cisco and InfoSys to share knowledge and experience to our students.  The school also has Centre of Excellence with CapGemini in order to bridge the gap between industry and academia.  Our placements are consistently above 92% for the past three years.  Our students are placed with highest salary of 41 lakhs per annum and an average salary of 4 lakhs per annum.  Students are guided for placements right from the first year.  The students and faculty of the school of computing to their credit have 30 patents, 4 copyrights, 10 in-house projects developed for the Institution and have completed sponsored projects worth 2 crores so far.  We cater to various needs of our students.  Students are encouraged to be part of various Student Development Clubs to horn skills of their passion.',
      },
      {
        type: 'p',
        align: 'justify',
        serif: true,
        text: 'Our students have built onboard-computing device for the Sathyabama SAT, our flagship in Indian History.  Our students were selected as ambassadors for Google, NASA, IBM and have represented our Institution in various stages.  The student-abroad programmes have enabled our students to acquire internships, semester-abroad studies in various international universities across the globe.',
      },
    ],
  },
];

export const convocationLink = {
  label: 'Convocation Group Photos',
  href: 'https://www.sathyabama.ac.in/node/1539',
  source: 'A',
};

/**
 * Department tabs (the official page has "CSE | IT"; here "AI & ML | CSE").
 * Each tab drives the description AND the three statistic boxes below it, so CSE
 * statistics are never shown as AI & ML statistics.
 */
export const departmentTabs = [
  {
    id: 'aiml',
    label: 'AI & ML',
    source: 'E',
    description: [
      {
        type: 'p',
        align: 'justify',
        text: `**Department of Computer Science and Engineering – Artificial Intelligence and Machine Learning** ${PH.DEPT}. Department profile for the AI & ML specialization: year of introduction, intake, programme coordinator / head, faculty strength, specialised laboratories, industry partners and distinctive features of the programme. Until this is supplied, please refer to the CSE tab for the official parent-department profile.`,
      },
      {
        type: 'p',
        align: 'justify',
        text: `**Programme coordinator / contact:** ${PH.DEPT} (name, designation, official e-mail and extension to be supplied by the department — do not publish personal phone numbers).`,
      },
    ],
    counts: [
      { value: PH.DATA, label: 'AI & ML Laboratories' },
      { value: PH.DATA, label: 'AI & ML Placement Percentage' },
      { value: PH.DATA, label: 'AI & ML Student Intake' },
    ],
  },
  {
    id: 'cse',
    label: 'CSE',
    source: 'C',
    description: [
      {
        type: 'p',
        align: 'justify',
        serif: true,
        text: '**Department of Computer Science and Engineering (CSE)** is one among the leading and oldest departments of the Sathyabama Institute of Science and Technology.  The department is reputed for its excellence in teaching and training engineering students for generations since **1987**. The department caters Under Graduate, Post Graduate, and Ph.D. courses in all the specialized areas of computing. The department provides B.E. Computer Science and Engineering with **NBA accreditation**, B.E. Computer Science and Engineering with specialization in Artificial Intelligence, B.E. Computer Science and Engineering with specialization in Data Sciences, B.E. Computer Science and Engineering with specialization in IoT, B.E - Computer Science and Engineering with specialization in Artificial Intelligence and Robotics, B.E - Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning, B.E - Computer Science and Engineering with specialization in Block Chain Technology, B.E - Computer Science and Engineering with specialization in Cyber Security, and M.E. Computer Science and Engineering programmes. The department of CSE has pioneered in setting education standards par excellence that can be sensed by the presence of alumni in all the leading multinational software firms like **Microsoft, Infosys, Oracle, Capgemini, Verizon, Virtusa, Cognizant, Wipro**, **HCL**, etc. The department is enriched with well-qualified, experienced, and dedicated faculty members. Endowed with a futuristic vision of generating sustained quality manpower for the ever-increasing global demand of software firms, the department of CSE is equipped with state-of-the-art facilities like **AI Supercomputing facility, Metaverse Studio, Drones and Robotics Experimentarium along with other specialized laboratories** to provide excellent and live training for budding engineers.',
      },
    ],
    counts: [
      { value: '19+', label: 'State-of-Art Laboratories' },
      { value: '98+', label: 'Placement Percentage' },
      { value: '2500+', label: 'Computer Systems' },
    ],
  },
];

/** Vision & Mission — official Department of CSE statements (class C). */
export const visionMission = {
  source: 'C',
  note: `Vision and Mission of the parent Department of CSE. AI & ML programme-specific vision / mission: ${PH.DEPT}`,
  vision:
    'To be a globally recognized provider of competent, research oriented and socially responsible computer engineers for catering to the various industrial requirements.',
  mission: [
    'To impart knowledge on fundamentals and emerging thrust areas of Computer Science and Engineering and train in innovation.',
    'To collaborate with International and National institutions/organizations in Software Development, Consultancy, R&D and Education.',
    'To inculcate the spirit of leadership and entrepreneurial knowledge and skills.',
    'To instill values and responsibilities in rendering technological services for the sustainable development of the society.',
  ],
};

/** Dean / contact bar (official School of Computing contact, class B). */
export const dean = {
  source: 'B',
  name: 'Dr.L.Lakshmanan',
  designation: 'Dean-School of Computing',
  phone: '044 - 24503150 Extension: 5201,5941, 5942',
  phoneHref: 'tel:+914424503150',
  email: 'dean.computing@sathyabama.ac.in',
};
