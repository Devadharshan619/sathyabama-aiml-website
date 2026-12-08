/**
 * Events and activities.
 *
 * HOW TO ADD A NEW EVENT
 *   1. Put the photo in public/assets/events/ (landscape, about 1000 px wide).
 *   2. Add an object at the TOP of `aimlEvents` (newest first):
 *        { source: 'D', text: 'What happened, when, who attended…', image: '/assets/events/my-photo.jpg', alt: 'Short description', width: 1000, height: 667 }
 *      `source: 'D'` = verified AI & ML event. Use 'E' while it is awaiting approval.
 *   3. Save — the Events accordion updates automatically.
 */
import { PH } from '../config/site';

/** AI & ML department events (none supplied yet). */
export const aimlEvents = [
  {
    source: 'E',
    placeholder: true,
    text: `AI & ML specialization events, workshops, seminars, hackathons and technical club (e.g. Technosapiens – AI-ML club) activities — ${PH.DEPT}`,
    imageLabel: '[IMAGE REQUIRED — AI & ML EVENT PHOTOGRAPH]',
  },
];

/**
 * Official Department of CSE events as published on the reference page (class C).
 * Exact duplicates on the official page (INSPIRE 2.0, Multimodal Generative AI seminar,
 * LeetCode Forum, Explainable AI seminar appear twice) are shown once here.
 */
export const cseEvents = [
  {
    text: 'Students from the Department of CSE, School of Computing, Sathyabama Institute of Science and Technology participated in the International Student Mobility Program from 21/09/2026 to 27/09/2026 at Adamson University, Manila, Philippines. The program focused on academic collaboration, cultural exchange, innovation and community engagement through expert lectures, workshops and a social innovation project for the Payatas community. The program provided valuable international exposure and strengthened academic ties between the institutions. Dr. P. Ajitha, Professor & Head and Dr. Balapriya, Assistant Professor have also been appointed as Adjunct Professors at Adamson University, Philippines.',
    image: '/assets/events/3.CSE-Mobility---CSE-Specialization.jpeg', width: 1003, height: 667,
  },
  {
    text: "The Industrial Visit to HL Mando Anand, Plant 1, located at SIPCOT Industrial Park, Irungattukottai, Sriperumbudur, was organized on 16.10.2026 to provide students with practical exposure to industrial operations and IT infrastructure. The visit consisted of two informative sessions. The first session focused on the sales process, business-to-business (B2B) operations, and how the company supplies its products to various Original Equipment Manufacturers (OEMs). Students gained insights into business relationships, product sales, and industrial processes. The second session focused on the company's security systems, data centres, and IT infrastructure. Following the sessions, students visited the Plant 1 data centre and gained firsthand experience of its operations. The visit helped students connect theoretical knowledge with real-world industrial practices and understand the role of business operations, cybersecurity, and data centre management in an industrial environment.",
    image: '/assets/events/2.CSE_IV.jpg', width: 1232, height: 591,
  },
  {
    text: 'Sathyabama Institute of Science and Technology organized TECHNO SUMMIT ’26 from 24–26 September 2026, witnessing the participation of 4,000 students, including 2,900 internal and 1,100 external participants. The three-day summit featured diverse technical and non-technical competitions across AI, robotics, drones, cybersecurity, engineering design, entrepreneurship, and other emerging domains. A major highlight was Hackgenix, a 24-hour hackathon that encouraged interdisciplinary collaboration, innovative problem-solving, and the development of solutions to real-world challenges. The summit fostered technical excellence, creativity, leadership, teamwork, and holistic student development through engaging competitions and knowledge-sharing opportunities',
    image: '/assets/events/1.Technosummit.JPG', width: 1066, height: 599,
  },
  {
    heading: 'Collaboration with Research Organization:',
    text: 'Siddarth Chatterjee, Sankara Narayanan and Hari Prasad under the guidance of Dr. L. Lakshmanan has developed the “ Sathyabama Nano Satellite (On Board Computing) ” in association with Indian Space Research Organization (ISRO), Government of India .',
    image: '/assets/events/prime-minister-narendra-modi-with-Sathyabama-University-students-1-_0.jpg', alt: 'Prime Minister Narendra Modiji with Sathyabama Students', width: 574, height: 328,
  },
  {
    text: 'As part of the EPIC Community Project Initiative by IIR, a partnership was established with the Spastic Society of Tamil Nadu, Chennai, on 18 August 2026. The collaboration aims to promote inclusive education, skill development, and community outreach initiatives for persons with special needs. Both institutions expressed their commitment to undertaking joint programs, research activities, and student volunteer initiatives to foster greater social responsibility and contribute to an inclusive and supportive community.',
    image: '/assets/events/MoU-1-_0.jpg', imageFirst: true, width: 1009, height: 691,
  },
  {
    text: 'As part of our academic curriculum, we visited the Indian Council of Medical Research–National Institute of Epidemiology (ICMR-NIE), a premier research institute under the Indian Council of Medical Research dedicated to epidemiological research, disease surveillance, and public health. The institute conducts high-impact research, training, and policy support to strengthen disease prevention, healthcare systems, and evidence-based public health practices across India. During the visit, Dr. A. Elangovan, Scientist-G and Head, Division of Computing and Information Science, along with Mr. Sabari from the institute, shared valuable insights into ongoing research activities and demonstrated how computational tools support public health decision-making. The visit provided students with valuable exposure to real-world research applications, enhanced their understanding of interdisciplinary applications of computer science, and encouraged them to explore research and career opportunities in healthcare informatics and data science.',
    image: '/assets/events/CSE_Industrial_Visit-NIE-1-.jpeg', imageFirst: true, width: 998, height: 665,
  },
  {
    text: 'The Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology (SIST), participated in an International Academic Collaboration Programme in Malaysia from 20 to 29 July 2026. The programme provided valuable opportunities for academic interactions, international guest lectures, hands-on technology sessions, research collaboration discussions, and industry exposure through visits and engagements with Universiti Sains Malaysia (USM), Asia Pacific University of Technology & Innovation (APU), Taylor’s University, and International Islamic University Malaysia (IIUM).',
    image: '/assets/events/International-Collaboration.jpg', imageFirst: true, width: 1009, height: 601,
  },
  {
    text: 'The 3rd International Conference on Cognitive Computing and Artificial Intelligence (ICCAI-2026) was held on 27–28 August 2026 at Sathyabama Institute of Science and Technology (Deemed to be University), Chennai, India. The conference was technically co-sponsored by the IEEE Madras Section and the IEEE Computational Intelligence Society. ICCAI-2026 brought together leading researchers, academicians, engineers, and scientists from across the globe to share their expertise and insights into the rapidly evolving fields of Artificial Intelligence, Cognitive Computing, Machine Vision, Computing and Networking, Emerging Technology Trends, Ambient Intelligence, E-Learning, and Quantum Computing. The conference provided a vibrant platform for meaningful discussions and the exchange of innovative ideas, research findings, technological advancements, and future research directions. It fostered collaboration among participants and highlighted emerging opportunities and challenges in these transformative areas of computing and artificial intelligence.',
    image: '/assets/events/International_conference.jpg', imageFirst: true, width: 988, height: 622,
  },
  {
    text: "The St. Paul's Block Annexure-1 was inaugurated on 16 July 2026 by the Honourable Chancellor, Dr. Mariazeena Johnson, in the presence of President Dr. Marie Johnson and the Vice Presidents, Ms. Maria Bernadette Arulselvan, Mr. Arulselvan, and Ms. Maria Catherine Johnson, for the students of the Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology. The newly inaugurated academic block houses 520 modern computer systems and provides world-class facilities to support teaching, learning, research, and innovation. The infrastructure includes three modern Lecture Studios with a total of 240 computer systems, smart classrooms, a Generative AI Innovation Lab equipped with 120 computer systems, a Centre for Quantum Computing featuring the latest computing equipment and 120 computer systems, along with faculty cabins, a Dean's Office, and other essential academic amenities. This new facility reflects the Institution's unwavering commitment to providing a world-class learning environment while fostering innovation, advanced research, and excellence in emerging technologies for future-ready engineers.",
    image: '/assets/events/StPauls_Annexure-1_Inauguration-1-.JPG', width: 938, height: 535,
  },
  {
    text: 'Dr. R. M. Gomathi, Associate Professor and Dr. T. Anandhi, Assistant Professor, from the Department of CSE delivered an International Guest Talk on the topic "From NLP to GenAI: Developing Next-Generation Intelligent Applications" organised by Taylor\'s University, Malaysia on 25.06.2026',
    image: '/assets/events/Gomathi_Malaysia_1.jpg', width: 932, height: 699,
  },
  {
    text: 'On 3 July 2026, the SWE-Chennai Affiliate Award Ceremony was conducted at the Soundarabhai Auditorium to recognise outstanding contributions and achievements. The event brought together academicians, industry experts, and distinguished guests to celebrate excellence and professional accomplishments. Participants were honoured with awards for their dedication, innovation, and commitment to advancing education and technology. The ceremony also provided an opportunity for knowledge sharing and strengthening collaborations between academia and industry. The event concluded successfully with appreciation for the awardees and organisers, inspiring continued excellence and encouraging future contributions to the engineering and technology community.',
    image: '/assets/events/SWE_Award.jpeg', width: 918, height: 611,
  },
  {
    text: 'The Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology (SIST), Chennai, organized a two-day INSPIRE 2.0 “SparkUp Program: Building a Future-Ready Workforce with Employability Skills for Industry 4.0,” in association with the Asia Society for Social Improvement and Sustainable Transformation (ASSIST), Philippines, and the ASSIST Development Foundation, India, on January 8 and 9, 2026. The INSPIRE 2.0 program was successfully inaugurated at SIST, marking the first INSPIRE 2.0 program of 2026. The inauguration ceremony saw enthusiastic participation from faculty members and students, setting a strong and inspiring start to the INSPIRE 2.0 journey.',
    image: '/assets/events/inspire-26_0.jpeg', width: 931, height: 611,
  },
  {
    text: 'The International Seminar on “Multimodal Generative AI”, organized by the School of Computing, Department of CSE, Sathyabama Institute of Science and Technology, provided valuable insights into generative AI and was delivered by Dr. R. Vedhapriyavadhana from the University of the West of Scotland, London. The seminar focused on how multimodal generative AI systems integrate and process multiple data modalities such as text, images, audio, and video to generate intelligent, context-aware outputs. Participants gained a strong conceptual understanding of the principles behind generative models and their real-world impact.',
    image: '/assets/events/International_seminar_1.jpeg', width: 1024, height: 528,
  },
  {
    text: 'The Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology, successfully organized a LeetCode Forum on “Problem Solving Techniques – Where Logic Meets Creativity” on February 2, 2026, from 9:30 AM to 11:00 AM at the Web 3 Lab, St. Paul\'s Block. The session aimed to enhance students’ logical thinking and coding problem-solving skills through structured approaches and real-time problem-solving discussions. The forum provided valuable insights into algorithmic thinking, efficient coding practices, and competitive programming strategies. The event drew 117 students, making it highly interactive and engaging. Overall, the program was well received and significantly strengthened students’ problem-solving skills and their interest in coding platforms such as LeetCode.',
    image: '/assets/events/Leetcode_0.jpeg', width: 991, height: 446,
  },
  {
    text: "The Department of Computer Science and Engineering, School of Computing, Sathyabama Institute of Science and Technology, successfully organized a seminar on “Explainable AI”, the session was led by Ms.Aarthi B, Assistant Professor, Senior Grade 1 Faculty of VIT-Chennai, who shared insights into the need for transparency and interpretability in AI systems. The session clearly explained core concepts of Explainable AI and highlighted its role in building trust, accountability, and ethical AI solutions. The event brought together 2nd and 3rd-year students, through clear explanations and practical examples, students gained a better understanding of how complex AI models can be made more understandable. Students also gained insights into real-time applications and practical use cases of Explainable AI, including libraries like LIME and SHAP. The facilitator maintained a slow-paced, clear approach, ensuring the algorithms' workings were explained with reasoning.",
    image: '/assets/events/Explainable_AI_0.jpeg', width: 1052, height: 789,
  },
  {
    text: 'Our college visit provided Class 11 and 12 students from computer science and maths-bio groups with direct exposure to higher education, aiming to inspire their academic and career paths. The program started with a welcome from the Dean, School of Computing, Dr. L. Lakshmanan, the day featured diverse sessions including CAREER COMPASS, AI workshops, technical quizzes, a project expo, and interactive events like JAM and Techno Walk. In honour of the visiting girl’s school, we also commemorated the International Day of the Girl Child, highlighting the significance of empowering young women. Throughout, the students displayed keen enthusiasm and joyful engagement in learning new technologies, actively participating in all activities. To encourage their competitive spirit, we awarded small gifts, making the visit both motivating and memorable.',
    image: '/assets/events/1_0.jpeg', width: 1000, height: 750,
  },
  {
    text: 'The Tambaram City Traffic Police Department recently hosted a Traffic Rules Awareness Program to promote responsible road usage. Officers educated citizens on essential rules like helmet and seatbelt use, avoiding phone distractions, and adhering to speed limits. Through real-life scenarios, they illustrated how minor negligence can cause major accidents. To encourage safer practices, helmets were distributed as tokens of awareness. The session emphasized using pedestrian crossings, obeying signals, and cultivating patience and discipline on the road. With active participation from students and the public, the program reinforced that road safety is a shared responsibility vital for saving lives.',
    image: '/assets/events/event-2.jpeg', width: 1064, height: 622,
  },
  {
    text: 'The Department of Computer Science and Engineering, Sathyabama Institute of Science and Technology, organized an interactive International hands-on workshop on Emotional Intelligence (Self Awareness & Awareness of others Conflict Management” for CSE students. The session aimed to help students understand the importance of self-awareness, empathy, emotional control, and effective conflict resolution—skills essential for personal and professional success in today’s dynamic world.',
    image: '/assets/events/event-3.jpeg', width: 1067, height: 644,
  },
  {
    text: 'Department of Computer Science and Engineering has organized a Seminar named “RoboSquid Showdown” on 15-07-2025 and 16-07-2025. Mr. Ganesh Rajendran, MD from AIRobo Infinity, has brought together experts, startups, and tech enthusiasts to explore cutting-edge developments in artificial intelligence and robotics. The event featured keynote speeches, live demos, and panel discussions on automation, machine learning, and next-gen robotics. Attendees gained insights into the future of intelligent machines across industries like healthcare, manufacturing, and space exploration. Around 120 students have benefited from this event.',
    image: '/assets/events/3_5.png', width: 1000, height: 750,
  },
  {
    text: "On September 4, 2025, 49 second-year B.E. (CSE) students and two faculty members went on an industrial visit to the TANSAM (Tamil Nadu Smart and Advanced Manufacturing Centre). The visit began at 10:45 AM with a welcome and an overview of TANSAM's mission to upskill the manufacturing workforce. Students toured specialized labs, including those for Predictive Analytics, Smart Factory, and AR/VR/MR Research. They also participated in hands-on demonstrations of technologies like collaborative robotics (cobots), AR/VR medical simulations, and automation systems.",
    image: '/assets/events/7_2.jpg', width: 1000, height: 750,
  },
  {
    text: 'On 26-8-2025, an outreach program on "Edutech: Education Through Technology" was held at Jaigopal Garodia Government Girls School. The program was attended by 179 students from the 12th grade (Computer Science and Bio-Math group). The school\'s headmistress, Ms. Thamilarasi Kannan, welcomed the participants before handing the session over to the program\'s organizers. The event included various activities, such as career orientation, a technical quiz, and games. Students participated enthusiastically in all the activities.',
    image: '/assets/events/8_2.jpg', width: 1000, height: 750,
  },
  {
    text: 'The Cyber Safety Outreach Program was successfully conducted on 30 January 2026 at Thanthai Periyar Government Higher Secondary School, Madipakkam—the program aimed to create awareness among school students about safe and responsible use of digital technologies. The session saw active student participation and was both informative and engaging. The outreach program served as a valuable learning experience for the team, as well as for the students. Interactive methods such as quizzes, real-life case studies, cyber safety riddles, and group discussions were used to explain key concepts related to online safety, digital risks, and preventive measures. The students showed great enthusiasm and actively participated in all activities, making the session lively and enjoyable. Their curiosity and responses reflected a strong interest in understanding cyber safety issues relevant to their daily digital usage.',
    image: '/assets/events/outreach_0.jpg', width: 1411, height: 793,
  },
];

export const eventArchives = [
  { label: 'Events - Archive1:   Click here', href: 'https://www.sathyabama.ac.in/cse_events_arch' },
  { label: 'Events - Archive2:   Click here', href: 'https://www.sathyabama.ac.in/sites/default/files/2025-12/Events_Archive-2.pdf' },
];

/** Frontier Lecture Series (class C). */
export const frontierLectures = [
  { type: 'p', align: 'justify', text: 'Eminent personalities from abroad and other parts of India are invited to provide frontier lecture series in order to enlighten our students in the recent technologies' },
  { type: 'img', src: '/assets/events/FL1.png', alt: 'Frontier Lecture Series', width: 520, height: 347 },
  { type: 'p', strong: true, text: 'Guest lectures' },
  { type: 'p', align: 'justify', text: 'The industrial experts are invited. They enlighten our students on latest developments relevant to their field of study. This gives them updated knowledge , keeps them abreast of latest technology and motivates them to excel in their field . Having framed an industry oriented curriculum, every semester industry experts (in that specific area) are identified and requested to deliver not only the guest lecturers but also hands on training for our students.' },
  { type: 'img', src: '/assets/events/IMG_0320a.jpg', alt: 'Guest Lecture on March 3, 2020 for CSE students', width: 518, height: 345, caption: 'Guest Lecture on " Data Science" on March 3, 2020 for CSE students.' },
  { type: 'img', src: '/assets/events/DSC_0027a.jpg', alt: 'Guest Talk March 4, 2020', width: 519, height: 345, caption: 'Guest Talk about "Latest Emerging Trends in IT" on March 4, 2020' },
  { type: 'img', src: '/assets/events/guestalk27jan2020IMG6406aaa.jpg', alt: 'Guest lecture 27 January 2020', width: 537, height: 358, caption: 'Guest Lecture on "Data Science" on January 27, 2020' },
  { type: 'img', src: '/assets/events/workshop31_aug_2019IMG_0337aaa.jpg', alt: 'Guest Lecture 31 August 2019', width: 519, height: 346, caption: 'Guest Lecture on "Cloud Computing" Issues on August 31, 2019' },
  { type: 'img', src: '/assets/events/guesttalk_aug30_2019IMG_0313aaa.jpg', alt: 'Guest Lecture 30 August 2019', width: 519, height: 346, caption: 'Guest Lecture on "Cloud Computing and Infrastructure" for CSE Final Year students on August 30, 2019' },
  { type: 'img', src: '/assets/events/Jayakumar-kapali.jpg', alt: 'Mr. Jayakumar Kapali, Chief Executive Director', width: 516, height: 330 },
  { type: 'p', align: 'justify', text: 'Faculty of Computing organized a Power Lecture on 8 th September 2016 by Mr. Jayakumar Kapali,Chief ExecutiveDirector - Technical and Projects at I ndiaDirect Web Services Limited , Chennai on topic " Network Security ". He explained the possible security threats and how to secure the network.  Second year and third year CSE and IT students participated and the lecture was very interactive and informative.' },
];

/** Professional Activities (class C). */
export const professionalActivities = [
  { type: 'p', strong: true, text: 'Professional Societies/Chapters and Organizing Engineering Events' },
  { type: 'p', align: 'justify', text: 'The IEEE event titled "NETWORKING MIXER" had diverse domains, interaction, and introduction of the participants who shared common interests. The session focused on building professional relationships and expanding our network. Team-building exercises fostered collaboration, trust, and effective communication. The participants discussed professional growth through mentorship and peer learning opportunities. The event emphasized career advancement through meaningful networking. Overall, it was a valuable experience that strengthened our IEEE community.' },
  { type: 'img', src: '/assets/collaborations/4.jpeg', alt: 'IEEE Networking Mixer', width: 1065, height: 600 },
  { type: 'p', text: 'The Department of Computer Science and Engineering, in association with the Sathyabama Society of Women Engineers (SWE) Student Chapter, hosted "She Meets SWE" to introduce aspiring female engineers to the SWE community. Ms. Gowri Manohari, Assistant Professor-CSE and Industry Liaison-SIST SWE, led the session. She highlighted SWE\'s mission to empower women in STEM and detailed various opportunities, including mentorship programs, technical workshops, and networking events. The session brought together students from various departments, encouraging them to connect and collaborate. It successfully launched a new journey of empowerment and growth for all attendees.' },
  { type: 'img', src: '/assets/collaborations/6_1.png', alt: 'She Meets SWE', width: 1066, height: 600 },
  { type: 'p', align: 'justify', text: 'Department of Computer Science and Engineering is the member of CSI, IEEE and ISTE chapters.  The objective of these chapters is to organize workshops, seminars, conventions, and technical talks for the benefit of our students.' },
  { type: 'img', src: '/assets/collaborations/csi-chapter3_1.jpg', alt: 'CSI Chapter', width: 474, height: 352, caption: 'CSI Chapter program on “Technology Trends and Career Management”' },
  {
    type: 'logoTable',
    rows: [
      { src: '/assets/collaborations/csi_0.png', alt: 'Computer Society of India', width: 125, height: 125, text: 'Computer Society of India' },
      { src: '/assets/collaborations/1200px-IEEE_logoa.svg_.png', alt: 'IEEE', width: 139, height: 45, text: 'Institute of Electrical and Electronics Engineers' },
      { src: '/assets/collaborations/iste-logo.jpg', alt: 'ISTE', width: 130, height: 130, text: 'Indian Society for Technical Education' },
    ],
  },
  { type: 'p', strong: true, text: 'IEEE STUDENT BRANCH (CODE: 36301)' },
  { type: 'p', align: 'justify', text: 'IEEE Student Chapter was established in the year 1999. The IEEE student Branch of our institution received certificate of appreciation for “ Largest Membership” in the year 2012 and 2013 consecutively. In addition, the branch has received certificate of appreciation for organizing activities towards advancement of IEEE and Engineering professions during the year 2010' },
  { type: 'img', src: '/assets/collaborations/IEE-TEJA2_0.jpg', alt: 'IEEE Student Branch', width: 472, height: 330 },
];

/** Semester Abroad Programmes (class C). */
export const semesterAbroad = [
  { type: 'p', align: 'justify', text: 'Our students are sent for Semester Abroad Programme and Internships to various universities abroad. So far 4 batches of students have taken up semester abroad programme in Asia Pacific University, Malaysia; one student did his internship in Stevens University, USA. Students from other University also visit us as a part of student exchange programme.' },
  { type: 'img', src: '/assets/collaborations/103sel.jpg', alt: 'Internship at Stevens Institute of Technology, USA', width: 516, height: 387 },
  { type: 'p', align: 'justify', text: 'Students from Pre-final Year of Computer Science Engineering and Pre-final Year of Mechanical Engineering participated in Internship at Stevens Institute of Technology, USA from June 2017 - July 2017. They completed their internship courses on Data Analytics and 3D Printing at Host University.' },
  { type: 'img', src: '/assets/collaborations/university-of-Texas-dallas-viswas-puli-full.jpg', alt: 'University of Texas at Dallas', width: 513, height: 242 },
  { type: 'p', align: 'justify', text: 'III year CSE student Anurag Kumar, and IV year CSE students, Karthik Reddy and Viswas Puli are undergoing Spring internship in the University of Texas at Dallas, USA in the months of January /February, 2020.' },
  { type: 'img', src: '/assets/collaborations/asiapacific_sel.jpg', alt: 'Semester Abroad Programme at Asia Pacific University', width: 521, height: 347 },
  { type: 'p', align: 'justify', text: 'Students from Pre-final Year of Computer Science Engineering and Pre-final Year of Information Technology participated in Semester Abroad Programme at Asia Pacific University, Malaysia from October 2018 - February 2019. They completed their odd semester for the Academic Year 2018 - 2019 in Malaysia.' },
  { type: 'img', src: '/assets/collaborations/nus_Sel.jpg', alt: 'Our Students at National University of Singapore', width: 519, height: 691 },
  { type: 'p', align: 'justify', text: 'Students from Final Year of Computer Science Engineering and Final Year of Electronics & Communication Engineering participated in Internship at the National University of Singapore, Singapore in June 2019.' },
  { type: 'img', src: '/assets/collaborations/IMG-20200804-WA0036.jpg', alt: 'Students at UT Dallas', width: 523, height: 294 },
  { type: 'p', align: 'justify', text: 'Joshua Rodigues and Nachketh Raju at University of Texas Dallas, Internship abroad program in July 2019.' },
  { type: 'h', text: 'Student Exchange Programmes' },
  { type: 'img', src: '/assets/collaborations/summer-school-certification-ahamed-dahlan-cloud-computingaaa.jpg', alt: 'Summer School Certification', width: 519, height: 346 },
  { type: 'p', align: 'justify', text: 'Summer School certification programme for the students  of Ahmad Dahlan University, Indonesia  on “Cloud Computing” as part of Student Exchange Programme from 30th June 2017 to  15th July 2017.' },
  { type: 'h', text: 'Faculty Exchange Programmes' },
  { type: 'img', src: '/assets/collaborations/UoM.jpg', alt: 'University of Mendoza', width: 521, height: 392 },
  { type: 'p', align: 'justify', text: "Dr S. Murugan and Mr R.Sethuraman , from the Department of Computer Science and Engineering,School of Computing handling classes for the Post Graduate and Research Students at the University of Mendoza, Argentina under faculty exchange programme for a period of two weeks. (b) The faculty members made a detailed presentation about our Institution in the initial meeting held with the President, Vice President and the Deans of the University.The University representatives were impressed with our Institution's activities and expressed their willingness to have more collaborative activities with us in the future." },
  { type: 'img', src: '/assets/collaborations/gcmt.jpg', alt: 'GCMT 2018', width: 501, height: 370 },
  { type: 'p', align: 'justify', text: 'The team constituting Dr. B. Bharathi, Dr. S. Vigneshwari, Dr. S. Ashok Kumar, Dr. R. Subhashini and Dr. A. SivaSangari from Department of Computer Science and Engineering represented the Institution for conference GCMT’ 2018 at Asia Pacific University, Malaysia.' },
  { type: 'img', src: '/assets/collaborations/bANGLADESH_0.jpg', alt: 'Daffodil International University, Bangladesh', width: 521, height: 393 },
  { type: 'p', align: 'justify', text: 'Dr.A. Jesudoss , Associate Professor from CSE deparment visited Daffodil International University, Dhaka, Bangladesh as part of Faculty Exchange programme from 30th Semptember to 4th October 2019.' },
  { type: 'p', strong: true, text: 'Visiting Faculty from Foreign Universities' },
  { type: 'img', src: '/assets/collaborations/LING.jpg', alt: 'Dr. Ling Tok Wang', width: 520, height: 466 },
  { type: 'p', align: 'justify', text: 'Dr. Ling Tok Wang, Professor, National University of Singapore, offered course to III year students on “Advanced Databases” from 27th April to 1st May 2017.' },
  { type: 'img', src: '/assets/collaborations/Jakir-HOssena.jpg', alt: 'Dr. Jakir Hossen', width: 519, height: 328 },
  { type: 'p', align: 'justify', text: 'Dr. Jakir Hossen, Professor, Computer Science, Multimedia University, Malaysia  on “Soft Computing Techniques” from  2nd Sep 2017 to 30th Sep 2017.' },
  { type: 'img', src: '/assets/collaborations/selected_1.jpg', alt: 'Professor Wilson, Grupo Unis, Brazil', width: 519, height: 331 },
  { type: 'p', align: 'justify', text: 'Professor Wilson M Faria from UNIS, Brazil has conducted one week hands-on workshop on "Soil Data Science: Mapping and Analysis" from 27th January,2020 – 1st Feb, 2020 for the CSE students of Sathyabama Institute of Science & Technology as a part of Faculty Exchange Programme.' },
  { type: 'img', src: '/assets/collaborations/Prof-Wilson.jpg', alt: 'Faculty Interaction', width: 515, height: 297 },
  { type: 'p', align: 'justify', text: 'Faculty Interaction Session with Prof. Wilson M Faria from Grupo Unis, Brazil' },
  { type: 'img', src: '/assets/collaborations/selectedutdallas.jpg', alt: 'Summer School Certification, University of Texas, Dallas', width: 519, height: 389 },
  { type: 'p', align: 'justify', text: 'Our students have attended Summer School on Machine Learning, Big Data, Artificial Intelligence at University of Texas, Dallas,USA in the month of June/July 2020 through International Research Centre, Sathyabama.' },
  { type: 'img', src: '/assets/collaborations/59sel.jpg', alt: 'Dr. Rusydi Umar, Professor, Universitas Ahmad Dahlan', width: 518, height: 345 },
  { type: 'p', align: 'justify', text: 'Dr Rusydi Umar, Professor, Universitas Ahmad Dahlan, Indonesia visited our School of Computing along with their Students and had classes on Cloud Computing to June 2017 - July 2017.' },
];
