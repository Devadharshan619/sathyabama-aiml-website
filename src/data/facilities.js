/**
 * "Insights" tab box (Collaboration and MOU's | Facilities) and the Laboratories content.
 * Official Department of CSE content (class C) unless marked otherwise.
 */
import { PH } from '../config/site';

export const insights = {
  title: 'Insights',
  source: 'C',
  tabs: [
    {
      id: 'collaboration',
      label: "Collaboration and MOU's",
      blocks: [
        {
          type: 'p',
          align: 'justify',
          text: "A Memorandum of Understanding ( **MoU** ) is a formal agreement between two or more parties. Companies and organizations can use **MoUs** to establish official partnerships. **MoUs** are not legally binding but they carry a degree of seriousness and mutual respect, stronger than a gentlemen's agreement.",
        },
        { type: 'h2', text: 'MoUs' },
        {
          type: 'p',
          text: 'Memorandum of Understanding (MoUs) are signed with various industries and institutions to keep pace with cutting-edge technologies. The department has partnered with the following companies and institutions to provide students with real-time projects in order to enrich and enhance their technical skills',
        },
        { type: 'img', src: '/assets/collaborations/MoU_final_1.png', alt: 'MoU partner logos', width: 687, height: 585 },
        { type: 'h2', text: 'International Collaborations', italic: true },
        {
          type: 'p',
          align: 'justify',
          text: 'The Department of Computer Science and Engineering has signed Memorandum of Understanding with various universities across the world. Semester Abroad Programmes, Student Exchange Programmes, Staff Exchange Programmes, Student Internships Abroad, International Conferences are conducted as a follow up to these MoUs.',
        },
        {
          type: 'ul',
          // Names kept exactly as published on the official page (spelling issues flagged in CONTENT-SOURCE-REGISTER.md).
          items: [
            'New Mexico Tech, USA',
            'University of Alaska, USA',
            'University of Montana, USA',
            'University of Rostock, Germany',
            'University of Piaraes, Greece',
            'Texas Tech University, USA',
            'University of Central Florida, USA',
            'Bradley University, USA',
            'University of Delorraine, France',
            'George Town University, USA',
            'Asia Pacific University, Malaysia',
            'University of Southern Queensland, Austrailia',
            'University Huddersfield, England, United Kingdom',
            'VHS-YRG Care Medical Centre, Chennai',
          ],
        },
        {
          type: 'p',
          align: 'justify',
          text: 'A Memorandum of Understanding (MOU) has been signed between Sathyabama Institute of Science and Technology and HackWithIndia on 8th October 2026. This collaboration aims to deliver Industry-Focused training through Hackathons, Innovation Challenges, Technical Workshops and Skill Development Programs. It also enables mentorship and practical learning led by experts from HackWithIndia, while enhancing industry-academia engagement through project-based learning and interactions with industry professionals.',
        },
        { type: 'img', src: '/assets/collaborations/4.MoU_photo_square_white.jpg', alt: 'MoU between Sathyabama and HackWithIndia', width: 1008, height: 663 },
        {
          type: 'placeholder',
          title: `AI & ML industry partnerships — ${PH.DEPT}`,
          text: 'MoUs and collaborations specific to the AI & ML specialization (if any) to be listed here after verification. Do not list companies without a signed MoU.',
        },
      ],
    },
    {
      id: 'facilities',
      label: 'Facilities',
      blocks: [
        { type: 'p', strong: true, text: 'Smart Classrooms' },
        {
          type: 'p',
          align: 'justify',
          text: 'The classrooms are well designed rooms to incorporate everything needed for a pleasant learning atmosphere . The wide spacious classrooms contain a white board, a smart board and a projector that is used for teaching. Hence, a professor can switch to different modes of teaching which may not be monotonous and the lectures are put across in the best way possible.',
        },
        { type: 'img', src: '/assets/facilities/smartclassroom07.jpg', alt: 'Smart Classroom', width: 556, height: 417 },
        {
          type: 'p',
          align: 'justify',
          text: 'The usage of Hi-Tech equipment enables our faculty to conduct classes in a way that enable students to make use of every available resource from one  at the click of a button . These classrooms are also often used for seminars and events from time to time.',
        },
        { type: 'h2', text: 'Internet Facility' },
        {
          type: 'p',
          align: 'justify',
          // Official text reproduced as published ("Service Provider: 100 Mbps" appears to be an error on the source page — flagged).
          text: 'We have dedicated Internet Leased line of 500 Mbps (Service Provider: Reliance JIO) and a redundancy link of 100 Mbps (Service Provider: 100 Mbps), connected to all the terminals throughout the Campus. Students and faculty are free to access internet . This helps the students to prepare papers on the latest technologies to be presented in various symposiums and seminars.',
        },
        { type: 'img', src: '/assets/facilities/Internet.png', alt: 'Internet Facility', width: 545, height: 419 },
        {
          type: 'p',
          align: 'justify',
          text: 'Interested students who are willing to go abroad for further studies can take up tests such as GRE and TOEFL , take up online mock test and also browse through websites of various universities and centres of higher education around the world. The access speed enables the Students and Staff to download and upload files at a fast rate.  The entire network is well-protected by firewalls and managed switches.  The department deploys Wi-Fi routers throughout the campus to enable Wi-Fi access for the students and faculties.',
        },
        { type: 'p', strong: true, text: 'Softwares Available' },
        { type: 'p', strong: true, text: 'List of Licensed System Softwares' },
        { type: 'ul', items: ['Microsoft Open Value Subscription Educational Solutions', 'Microsoft Base License', 'Microsoft Campus Agreement No. V5342258'] },
        { type: 'p', strong: true, text: 'List of Licensed Application Softwares' },
        {
          type: 'ul',
          items: [
            'IBM Rational Seed Program (Agreement No.255585) Floating License',
            'Oracle Database Standard Edition 2.0 Perpetual',
            'EScan Endpoint Protection',
            'Peryton-S Single Channel Analyzer with scripting tool-Perpetual License',
          ],
        },
        { type: 'p', strong: true, text: 'List of Free Open Source Softwares' },
        { type: 'ol', items: ['Ubuntu', 'Fedora'] },
        { type: 'p', strong: true, text: 'List of Open Source Application Softwares/Tools' },
        {
          type: 'ul',
          columns: true,
          items: ['Turbo C++', 'Dev C++', 'Dos Box', 'Java', 'Netbeans IDE', 'Python', 'Apache Tomcat Server', 'Visual Studio.Net', 'MySQL', 'XAMPP', 'Eclipse IDE', 'Weka Tool Kit', 'Star UML', 'Oracle Virtual Box'],
        },
        {
          type: 'placeholder',
          title: `AI & ML software stack — ${PH.DEPT}`,
          text: 'AI & ML specific software / frameworks available in the department laboratories (for example deep-learning frameworks, GPU drivers, notebooks) to be confirmed by the department before listing.',
        },
        { type: 'p', strong: true, text: 'Student Merit Scholarships' },
        {
          type: 'p',
          align: 'justify',
          text: 'Institution offers REMIBAI JEPPIAAR SCHOLARSHIP to students who secure the top three positions in the Institution Semester Examinations. A student consistently maintains top rank in eight consecutive semesters is eligible for a maximum Scholarship.',
        },
        { type: 'p', strong: true, text: 'Student Startups' },
        {
          type: 'table',
          head: ['Name  of the Student', 'Name of the Startup', 'Batch', 'Website Link'],
          rows: [
            ['Siva Sai Reddy', 'Seventhdev (Website Development)', '2019-2023', '[http://www.seventhdev.com/](http://www.seventhdev.com/)'],
            ['Bandreddy Sandeep Reddy', 'Get Any Application', '2016-2020', '[getanyapplication (AWS Elastic Beanstalk)](http://getanyapplication-env.eba-mmcrfbsv.ap-south-1.elasticbeanstalk.com/)'],
            ['Shivam Thakur', 'Startup - Potla Infratech (Service Provider Company)', '2016-2020', '[https://potla.com](https://potla.com/)'],
            ['Hariharan', 'HariMusiq (You Tube Channelist)', '2017-2021', '@harimusiq'],
          ],
        },
        { type: 'p', strong: true, text: 'Internships' },
        { type: 'p', text: 'Our Students have participated in the following internships last year.' },
        {
          type: 'table',
          head: ['INTERNSHIPS', 'COUNT'],
          rows: [
            ['NPTEL', '137'],
            ['Internshala', '219'],
            ['Udemy', '171'],
            ['Coursera', '21'],
            ['Udacity', '6'],
            ['Electronic Corp. of India', '38'],
            ['MSME', '8'],
            ['Redhat Linux', '4'],
            ['Others', '1613'],
            ['Total IV & III Year Students', '2217'],
          ],
        },
      ],
    },
  ],
};

/** Laboratories accordion (first item of the second accordion group). */
export const laboratories = [
  {
    type: 'placeholder',
    title: `AI & ML Laboratories — ${PH.DEPT}`,
    text: 'Names, descriptions, configurations and photographs of laboratories dedicated to the AI & ML specialization. The laboratories listed below are the official Department of CSE laboratories.',
  },
  { type: 'imgPlaceholder', label: PH.IMAGE_LAB, width: 662, height: 441 },
  { type: 'p', strong: true, text: 'Research Lab' },
  { type: 'img', src: '/assets/laboratories/ResearchLab2.jpg', alt: 'Research Lab', width: 662, height: 441 },
  {
    type: 'p',
    align: 'justify',
    serif: true,
    text: 'The objectives of Research Lab are to facilitate high quality original scientific research in Computer Science and Engineering, to promote and develop basic and applied scientific research in a laboratory setting, to support ongoing research projects by providing logistical and operational assistance, scientific advisory and training.  It also provides custom laboratory services in software product developments.',
  },
  { type: 'p', strong: true, text: 'Programming Lab' },
  { type: 'img', src: '/assets/laboratories/PROGRAMMING-LAB.jpg', alt: 'Programming Lab', width: 826, height: 551 },
  {
    type: 'p',
    align: 'justify',
    text: 'Computer Programming Lab has been set up with the objective to solve simple problems with operators, programs on conditional control constructs, programs on loops (while, do-while, for), programs using user defined functions and library functions, programs on Files, arrays, matrices (single and multidimensional arrays), programs using DMA, programs on strings, structures.',
  },
  { type: 'p', strong: true, text: 'Virtual Computing Lab' },
  { type: 'img', src: '/assets/laboratories/Virtual-Computing-Lab.jpg', alt: 'Virtual Computing Lab', width: 820, height: 547 },
  {
    type: 'p',
    align: 'justify',
    serif: true,
    text: 'The Virtual Computing Lab (VCL) allows faculty and students to remotely access software applications that are not installed on their personal computers. The main benefit is the ability to run these programs "anywhere, anytime", off-campus or on campus, with 24/7 access, and without the need to visit an on-campus computer lab. Students can use the VCL from anywhere provided they have an established and reliable internet connection.',
  },
  { type: 'p', strong: true, text: 'Data Science Lab' },
  { type: 'img', src: '/assets/laboratories/Data-Science-Lab.jpg', alt: 'Data Science Lab', width: 822, height: 548 },
  {
    type: 'p',
    align: 'justify',
    serif: true,
    text: 'The Data Science Lab  provides fully dedicated high-speed computational resources in support of the Institute’s analytics educational programs, and for doctoral research in selected areas of Computer Science focused on big data.Our practicum teams work on challenging problems with data requirements typically scaling between 0.5 and 2.0 terabytes. Due to data security and governance requirements, the Institute maintains its own computing infrastructure.',
  },
  { type: 'p', strong: true, text: 'Cloud Computing Lab' },
  { type: 'img', src: '/assets/laboratories/Cloud-Computing-Lab.jpg', alt: 'Cloud Computing Lab', width: 821, height: 495 },
  {
    type: 'p',
    align: 'justify',
    serif: true,
    text: 'The objectives of establishing the Cloud Computing laboratory is to perform experiments related to the following areas using programs, tools and simulation techniques.The laboratory will be used to build programs to implement the following algorithms, test the programs and conduct the experiments by using real-time data.',
  },
  { type: 'p', strong: true, text: 'Centre for Computer Security and Society' },
  { type: 'img', src: '/assets/laboratories/02.png', alt: 'Centre for Computer Security and Society', width: 815, height: 506 },
  {
    type: 'p',
    align: 'justify',
    serif: true,
    text: 'The Centre for Computer Security and Society is dedicated to cybersecurity research, ethical hacking, and the social side of digital technology. Researchers and students delve into issues of data privacy, cryptography, and secure software development. The lab consists of high-performance machines with Intel i5 processors, 16GB RAM, 4GB NVIDIA GPUs, and 512GB HDDs to facilitate high-end simulations and security tools. It is also a place where cyber-awareness and cyber-resilience can be developed in digital infrastructures.',
  },
  { type: 'p', strong: true, text: 'Design Thinking Lab' },
  { type: 'img', src: '/assets/laboratories/01.png', alt: 'Design Thinking Lab', width: 1032, height: 710 },
  {
    type: 'p',
    align: 'justify',
    text: 'The Design Thinking Lab promotes creativity, innovation, and people-centered problem solving through learning by doing. The lab promotes cross-disciplinary collaboration on real-world issues with iterative and agile approaches and rapid prototyping. With 162 state-of-the-art computer workstations (i5, 16GB RAM, 4GB GPU, 512GB HDD), the lab allows students to create, prototype, and iterate solutions across digital media. It is a driver for fostering design-centric mindsets and entrepreneurial thought. The lab also houses a powerful Lenovo SR530 1U Rack Server. The server features dual Intel Xeon Bronze 3104 6-core processors, 64GB RAM, four 2.5” 2.4TB 10K SAS HDDs, RAID 530-8i, and Lenovo XClarity Enterprise management.',
  },
];
