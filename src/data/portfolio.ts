/**
 * Central portfolio data — generated from Karthik's resume (karthik_thangellapelly.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Thangellapelly Karthik',
  displayName: 'Karthik Thangellapelly',
  firstName: 'KARTHIK',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KARTHIK ORIGINAL',
  role: 'Aspiring Software Engineer',
  tagline: ['Full-Stack Developer', 'AI/ML', 'PYTHON DEVELOPER'],
  intro:
    ' A final-year B.Tech Computer Science student at Vaagdevi College of Engineering With cgpa(8.1), passionate about software development, Python, full-stack technologies and Artificial Intelligence. Experienced in building practical projects, including an AI-based autonomous vehicle during an internship at NIT Warangal.',
  location: 'HYDERABAD, TELANGANA',
  email: 'karthikthangelllapelly@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/karthik-thangellapelly-0468122a3',
    github: 'https://github.com/thangellapellykarthik',
  },
  resumePdf: '/assets/karthik_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Karthik Thangellapelly',
  },
  interests: ['Full-Stack Development', 'Artificial Intelligence', 'Machine Learning'],
};

export const education = [
  {
    school: 'Vaagdevi College Of Engineering',
    place: 'Warangal',
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    period: 'October 2023 – Present',
    score: 'CGPA 8.10',
  },
  {
    school: 'GOVT Junior College',
    place: 'MULUGU',
    degree: 'MPC',
    period: 'June 2021 – May 2023',
    score: 'Score 861/1000',
  },
];

export const experience = [
  {
    company: 'National Institute of Technology (NIT) Warangal',
    role: 'AI & Robotics Intern',
    place: 'Warangal, Telangana',
    period: 'May 2026 – Jul 2026',
    points: [
      'Completed a two-month offline internship at NIT Warangal, contributing to the development of an AI-based autonomous robotic vehicle for intelligent campus navigation and surveillance.',
      'Worked with Python, OpenCV, YOLO, Arduino and computer vision concepts to develop vehicle navigation, obstacle detection and vehicle monitoring capabilities.',
      'Contributed to a robotic vehicle prototype designed for autonomous movement, obstacle avoidance, parked vehicle detection and parking zone monitoring.',
      'Collaborated with a team to integrate hardware and software components and test autonomous vehicle functionalities.'
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'HR-companion',
    title: 'HRCompanion – AI Employee Engagement Platform',
    year: '2026',
    genre: 'GENERATIVE AI • HR TECH • WEB DEVELOPMENT',
    logline: 'A Generative AI-powered employee engagement platform that simplifies HR support through intelligent conversations, employee feedback and data-driven insights.',
    stack: ['Python', 'Django', 'Generative AI', 'NLP', 'HTML', 'CSS', 'JavaScript'],
    build: [
      'Developed an AI-powered HR engagement platform designed to simplify employee interactions and provide quick access to HR information, including company policies, leave, benefits, onboarding and training.',
    'Designed an intelligent HR chatbot to assist employees with HR-related queries and explored retrieval-augmented generation (RAG) for context-aware responses.',
    'Integrated employee feedback, surveys and sentiment analysis concepts with dashboards, notifications and reports to support HR teams in understanding employee engagement.',
    ],
    features: [
      'AI-powered HR chatbot for employee queries',
    'Quick access to company policies and leave information',
    'Employee benefits, onboarding and training support',
    'Employee feedback and survey management',
    'Sentiment analysis for employee feedback',
    'HR dashboards, notifications and reports',
    ],
    metrics: [
      { value: '500+', label: 'policy documents processed' },
      { value: '92%', label: 'accuracy' },
      { value: '60%', label: 'less manual review time' },
      { value: '45%', label: 'faster decision turnaround' },
      { value: '8', label: 'policy categories' },
    ],
    // The resume link:'https://github.com/thangellapellykarthik/karthik_thangellapelly_Resume.git' , which is  public.
    // Add `github: 'https://github.com/thangellapellykarthik/HRCompanion.git',` back once the repo is public.
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'flow',
  },
  {
    id: 'autonomous-vehicle',
    title: 'AI-Based Autonomous Vehicle',
    year: '2026',
    genre: 'Artificial Intelligence • Robotics • Computer Vision',
    logline: 'An AI-powered autonomous robotic vehicle designed for intelligent campus navigation, obstacle avoidance and vehicle surveillance.',
    stack: ['Python', 'OpenCV', 'YOLO', 'Arduino', 'Computer Vision'],
    build: [
       'Contributed to the development of an AI-based autonomous robotic vehicle during a two-month internship at NIT Warangal.',
    'Worked on computer vision and object detection concepts for obstacle avoidance, vehicle detection and campus surveillance.',
    'Integrated hardware and software components and participated in testing autonomous vehicle functionalities.',
    ],
    features: [
       'Autonomous campus navigation',
    'Obstacle detection and avoidance',
    'Vehicle detection and monitoring',
    'Parking and no-parking zone monitoring',
    'Computer vision-based surveillance',
    ],
    metrics: [
      { value: '1,000+', label: 'transactions processed' },
      { value: '99.8%', label: 'uptime' },
      { value: '70%', label: 'less deployment setup' },
      { value: '40%', label: 'faster API response' },
      { value: '3×', label: 'throughput under load' },
    ],
    github: 'GitHub: https://github.com/thangellapellykarthik/Autonomous-Vehicle-AI-Internship',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'MEDIBOT',
    title: 'MEDIBOT – AI Healthcare Chatbot',
    year: '2026',
    genre: 'Artificial Intelligence • Healthcare • Chatbot',
    logline: 'An AI-powered healthcare chatbot designed to provide users with interactive healthcare information and assistance through conversational technology.',
    stack: ['Python', 'Django', 'Dialogflow', 'HTML', 'CSS', 'JavaScript'],
    build: [
       'Developed an AI-powered healthcare chatbot using Django and Dialogflow to enable interactive conversations and provide healthcare-related information.',
    'Integrated Dialogflow to understand user queries and generate conversational responses.',
    'Developed the web application structure with separate modules for administration, chatbot functionality and user interactions.',
    ],
    features: [
     'AI-powered healthcare chatbot',
    'Conversational interaction using Dialogflow',
    'Healthcare information assistance',
    'Django-based web application',
    'Separate admin and user modules',
    'Interactive chatbot interface',
    ],
    metrics: [
    
    ],
    github: 'https://github.com/thangellapellykarthik/Medibot.git',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
  id: 'DetectDUI',
  title: 'DetectDUI – AI-Based Drink Driving Detection',
  year: '2026',
  genre: 'Artificial Intelligence • Machine Learning • Road Safety',
  logline: 'An AI-based drink driving detection system focused on improving road safety through contactless driver monitoring and intelligent analysis of driving behavior and physiological signals.',
  stack: [
    'Python',
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Signal Processing',
    'CNN'
  ],
  build: [
    'Explored an intelligent approach to detecting potential drink driving using driver physiological signals and steering behavior.',
    'Studied contactless monitoring techniques for extracting heart rate and respiration rate using in-car Wi-Fi signals.',
    'Examined the use of steering wheel operation patterns to assess driver psychomotor coordination.',
    'Explored a C-Attention convolutional neural network approach for combining physiological and driving behavior data.',
    'Focused on real-time monitoring concepts to support improved road safety and drink driving prevention.'
  ],
  features: [
    'Contactless driver monitoring concept',
    'Heart rate and respiration rate analysis',
    'Steering behavior monitoring',
    'AI-based drink driving detection',
    'Deep learning-based signal analysis',
    'Road safety-focused application'
  ],
  metrics: [],
  github: 'https://github.com/thangellapellykarthik/DetectDUI-Drink-Driving-Detection-System.git',
  palette: {
    from: '#180909',
    via: '#702323',
    to: '#080606',
    accent: '#ff5b5b'
  },
  motif: 'flow',
},
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'NIT-warangal-internship',
    title: 'AI & Robotics Intern',
    org: 'National Institute of Technology Warangal',
    detail: 'Completed a two-month offline internship, contributing to an AI-based autonomous robotic vehicle using Python, OpenCV, YOLO and Arduino.',
    laurel: 'Technical Internship',
  },
  {
    id: 'E-swecha-training',
    title: 'Technical Training Participant',
    org: 'ESWECHA ',
    detail: 'Successfully completed a one-week technical training program and participated in practical learning activities at the SWECHA office Gachibowli, Hyderabad.',
    laurel: 'One-Week offline Technical Training',
  },
  {
    id: 'cisco-certifications',
    title: 'ACisco Certified Learner',
    org: 'Cisco Networking Academy',
    detail: 'Completed technical learning programs in Python Essentials 1, Introduction to Networks, Enterprise Networking, Switching, Routing and Wireless Essentials, and Introduction to Modern AI.',
    laurel: 'Cisco Certifications',
  },
  {
    id: 'infosys-springboard',
    title: 'Technical Course Certifications',
    org: 'Infosys Springboard',
    detail: 'Completed technical learning courses in Python, Java, C Programming, Database Management Systems (DBMS), and Cybersecurity, strengthening programming, database and security fundamentals.',
    laurel: 'Infosys Springboard Certifications',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'NIT', name: 'AI-based autonomus vehicle,smart navigation', link: 'https://drive.google.com/file/d/1JBB4Zd9u5i1-zxz653IDb_33VHeUzHW1/view?usp=drivesdk' },
  { issuer: 'APPC/TBOCWWB', name: 'AI Data_scientist', link: 'https://drive.google.com/file/d/1EpQfzsdo-7NuJD67oxUEJFyWM1i6Sf42/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'CCNA:introduction to networks', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'Switching,routingand wireless essentials', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'Network security & automation', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'Python essential 1', link:' https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'Python essential 2', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'Data science', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'introduction to modern AI', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'CISCO', name: 'AI Analyze customer reviews', link: 'https://drive.google.com/file/d/1Ymr3Rciohz83nkdYpY8YCfo_BJX8jFe-/view?usp=drivesdk' },
  { issuer: 'INFOSYS', name: 'Oracle PLSQL', link: 'https://drive.google.com/file/d/11Zzqx6dkz72bv9TMT59zJVQzvy-tfb6m/view?usp=drivesdk' },
  { issuer: 'IBM', name: 'Customer engagement, problem solving', link: 'https://drive.google.com/file/d/1AzqJuoeLKJhAVpk0PWjCxtuYGOGfwpSL/view?usp=drivesdk' },
  { issuer: 'INFOSYS', name: 'Python', link: 'https://drive.google.com/file/d/1HYik1zBZed_G5INNv9L-ztgmYSzWh3rQ/view?usp=drivesdk' },
  { issuer: 'AWS', name: 'AWS cloud foundation', link: 'https://drive.google.com/file/d/1tWXkvzIuWYgzv7oTpFn6UBv8Q7cQLr_S/view?usp=drivesdk' },
  { issuer: 'HASHGRAPH', name: 'hashgraph developer', link: 'https://drive.google.com/file/d/1Fm1HJEhDLCpwigAfdB4jcxOZlCicMPoK/view?usp=drivesdk' },
  { issuer: 'SWECHA', name: 'SWECHA WORKSHOP', link: 'https://drive.google.com/file/d/1q0Kiu70REMSd7cyGtw5tg6j07L3gg2Qj/view?usp=drivesdk' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'programming Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'python', mono: 'py', note: 'Primary' },
      { name: 'C', mono: 'c' },
      { name: 'java', mono: 'jv' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'Shipping & architecture',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Docker Compose', mono: 'Dc' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Indexing • Normalization',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'OS', mono: 'Os' },
      { name: 'CN', mono: 'Cn' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'Collections', mono: 'Co' },
      { name: 'Multithreading', mono: 'Mt' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'System Design', mono: 'Sd' },
      { name: 'Cloud Computing (AWS)', mono: 'Aw' },
      { name: 'Artificial intelligence', mono: 'Ml' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: [
    'HRCompanion - AI Employee Engagement Platform',
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
    'Disease Detection Chatbot',
    'Cisco Python Essentials 1',
    'Infosys Springboard Python',
  ],

  C: [
    'Infosys Springboard C Programming',
  ],

  Java: [
    'Infosys Springboard Java Programming',
  ],

  HTML: [
    'HRCompanion',
    'Disease Detection Chatbot',
    'MEDIBOT',
  ],

  CSS: [
    'HRCompanion',
    'Disease Detection Chatbot',
    'MEDIBOT',
  ],

  JavaScript: [
    'HRCompanion',
    'Disease Detection Chatbot',
    'MEDIBOT',
  ],

  Django: [
    'HRCompanion',
    'Disease Detection Chatbot',
    'MEDIBOT',
  ],

  'Machine Learning': [
    'Disease Detection Chatbot',
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
  ],

  'Artificial Intelligence': [
    'HRCompanion',
    'MEDIBOT',
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
    'Cisco Introduction to Modern AI',
  ],

  OpenCV: [
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
  ],

  YOLO: [
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
  ],

  Arduino: [
    'AI-Based Autonomous Vehicle - NIT Warangal Internship',
  ],

  MySQL: [
    'Disease Detection Chatbot',
  ],

  SQL: [
    'Database Management Systems',
  ],

  DBMS: [
    'Infosys Springboard DBMS',
  ],

  'Git / GitHub': [
    'GitHub Personal Projects',
    'Autonomous Vehicle AI Internship Repository',
  ],

  'Computer Networks': [
    'Cisco Introduction to Networks',
    'Cisco Enterprise Networking',
    'Cisco Switching and Routing',
  ],

  Cybersecurity: [
    'Infosys Springboard Cybersecurity',
    'Cisco Cybersecurity Training',
  ],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2021 – 2023',
    synopsis: 'Intermediate years at GOVT junior college,govindaraopet — Mathematics, Physics and Chemistry.',
    episodes: [
      {
        code: '2023',
        title: 'The Foundation',
        description: 'MPC at GOVT junior college,govindaraopet — finishing with a score of 861/1000.',
        tags: ['MPC',],
        runtime: 'Jun 2021 – May 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'B.Tech',
    period: '2023 – Present',
    synopsis: 'B.Tech in Computer Science And Engineering at Vaagdevi college of Engineering , Warangal.',
    episodes: [
      {
        code: '5122',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Computer Science And Engineering — CGPA 8.10.',
        tags: ['B.Tech', 'Computer Science And Engineering', 'CGPA 8.10'],
        runtime: 'Oct 2023 – Present',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'NIT Warangal Internship',
        description: 'Completed a two-month offline internship at NIT Warangal.',
        tags: ['NIT Warangal', 'AI & Robotics', 'Internship'],
        runtime: 'May 2026 – June 2026',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Technology Enthusiast',
        description: 'Built practical knowledge through technical projects, programming courses and hands-on learning in software development',
        tags: ['Python', 'Java', 'C', 'AI & ML'],
        runtime: 'Continuous Learning',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
  title: 'Building My Skills',
  period: '2024 – 2026',
  synopsis: 'Developing software development skills through programming, technical certifications, hands-on projects and practical learning in Artificial Intelligence and Full-Stack Development.',
  episodes: [
    {
      code: 'S03 E01',
      title: 'The Programmer',
      description: 'Developed programming fundamentals and problem-solving skills through learning Python, C and Java.',
      tags: ['Python', 'C', 'Java', 'Programming'],
      runtime: 'Continuous Learning',
      palette: ocean,
    },
    {
      code: 'S03 E02',
      title: 'The Full-Stack Developer',
      description: 'Built web application projects using Django, HTML, CSS, JavaScript and MySQL, including HRCompanion and MEDIBOT.',
      tags: ['Django', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
      runtime: 'Project Experience',
      palette: violet,
    },
    {
      code: 'S03 E03',
      title: 'The AI Explorer',
      description: 'Explored Artificial Intelligence, Machine Learning and Computer Vision through projects including an AI-based autonomous vehicle during an internship at NIT Warangal.',
      tags: ['Artificial Intelligence', 'Machine Learning', 'OpenCV', 'YOLO'],
      runtime: 'May 2026 – June 2026',
      palette: jade,
      },
    ],
  },
  {
    number: 4,
  title: 'Turning Ideas into Projects',
  period: '2026',
  synopsis: 'Building practical software solutions through AI-powered applications, web development and hands-on robotics experience.',
  episodes: [
    {
      code: 'S04 E01',
      title: 'The AI Innovator',
      description: 'HRCompanion - Developed a Generative AI-powered employee engagement platform with an HR chatbot, employee feedback, sentiment analysis and HR dashboards.',
      tags: ['Python', 'Django', 'Generative AI', 'NLP'],
      runtime: '2026',
      palette: crimson,
    },
    {
      code: 'S04 E02',
      title: 'The Project Developer',
      description: 'Worked on practical applications including MEDIBOT, an AI healthcare chatbot using Django and Dialogflow, and a Disease Detection Chatbot using machine learning concepts.',
      tags: ['Python', 'Django', 'Dialogflow', 'Machine Learning'],
      runtime: '2026',
      palette: amber,
    },
    {
      code: 'S04 E03',
      title: 'The Robotics Explorer',
      description: 'Contributed to an AI-based autonomous robotic vehicle during an internship at NIT Warangal, exploring autonomous navigation, obstacle detection and computer vision.',
      tags: ['Python', 'OpenCV', 'YOLO', 'Arduino'],
      runtime: 'May 2026 – June 2026',
      palette: ocean,
      },
    ],
  },
  {
   number: 5,
  title: "What's Next",
  period: '2026 – Beyond',
  synopsis: 'The journey continues with a focus on becoming a skilled Software Engineer through continuous learning, technical improvement and building real-world applications.',
  episodes: [
    {
      code: 'S05 E01',
      title: 'The Future Software Engineer',
      description: 'Focused on strengthening Python programming, Data Structures and Algorithms, Object-Oriented Programming, DBMS and problem-solving skills for software engineering opportunities.',
      tags: ['Python', 'DSA', 'OOP', 'DBMS'],
      runtime: 'Currently Learning',
      palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
   {
    label: 'Primary language',
    title: 'Python',
    detail: 'Primary programming language • Software Development',
    palette: amber,
  },
  {
    label: 'Major AI Project',
    title: 'HRCompanion',
    detail: 'Generative AI • Django • Employee Engagement',
    palette: crimson,
  },
  {
    label: 'Internship Experience',
    title: 'NIT Warangal',
    detail: 'AI-Based Autonomous Vehicle • May – June 2026',
    palette: ocean,
  },
  {
    label: 'Full-Stack Project',
    title: 'MEDIBOT',
    detail: 'Django • Dialogflow • AI Chatbot',
    palette: violet,
  },
  {
    label: 'Machine Learning Project',
    title: 'Disease Detection Chatbot',
    detail: 'Python • NLP • Machine Learning',
    palette: jade,
  },
  {
    label: 'Technical Skills',
    title: 'AI & ML',
    detail: 'Machine Learning • OpenCV • YOLO',
    palette: amber,
  },
  {
    label: 'Programming Languages',
    title: 'Python • C • Java',
    detail: 'Programming and problem-solving fundamentals',
    palette: crimson,
  },
  {
    label: 'Web Development',
    title: 'Full-Stack Development',
    detail: 'HTML • CSS • JavaScript • Django',
    palette: ocean,
  },
  {
    label: 'Certifications',
    title: 'Cisco & Infosys',
    detail: 'Python • Java • DBMS • Cybersecurity • Modern AI',
    palette: jade,
  },
  {
    label: 'Career Focus',
    title: 'Software Engineer',
    detail: 'Building applications with Python, Full Stack and AI',
    palette: violet,
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
   {
    kicker: 'Education',
    title: 'B.Tech · Computer Science',
    lines: [
      'Vaagdevi College of Engineering, Telangana',
      'Final-Year Student · 2023 – 2027',
    ],
    chips: ['Computer Science & Engineering'],
  },
  {
    kicker: 'Skills',
    title: 'Python Developer.',
    lines: [
      'Python, C, Java · HTML, CSS, JavaScript',
      'Django, MySQL · Machine Learning, OpenCV, YOLO',
    ],
    chips: ['Python', 'Django', 'Java', 'AI & ML', 'MySQL'],
  },
  {
    kicker: 'Internship',
    title: 'NIT Warangal',
    lines: [
      'Two-month offline internship · May – June 2026',
      'Worked on an AI-based autonomous robotic vehicle',
      'Computer Vision · Obstacle Detection · Robotics',
    ],
    chips: ['Python', 'OpenCV', 'YOLO', 'Arduino'],
  },
  {
    kicker: 'Projects',
    title: 'Ideas into Applications',
    lines: [
      'HRCompanion — Generative AI-powered employee engagement platform',
      'MEDIBOT — AI healthcare chatbot using Django and Dialogflow',
      'Disease Detection Chatbot — Machine Learning-based project',
    ],
    chips: ['Generative AI', 'Django', 'Machine Learning'],
  },
  {
    kicker: 'Achievements',
    title: 'Learning Beyond Classrooms',
    lines: [
      'Completed technical internship at NIT Warangal',
      'Participated in SWECHA technical training',
      'Completed multiple technical learning programs',
    ],
    chips: ['NIT Warangal', 'SWECHA', 'Technical Learning'],
  },
  {
    kicker: 'Certified',
    title: 'Technical Certifications',
    lines: [
      'Cisco — Python Essentials 1, Introduction to Modern AI and Networking courses',
      'Infosys Springboard — Python, Java, C, DBMS and Cybersecurity',
      'AICTE — PARAKH Certification',
    ],
    chips: ['Cisco', 'Infosys Springboard', 'AICTE'],
  },
  {
    kicker: 'Current Mission',
    title: 'Future Software Engineer',
    lines: [
      'Strengthening Python, Data Structures and Algorithms',
      'Improving Full-Stack Development and AI/ML skills',
      'Focused on building real-world software applications',
    ],
    chips: ['Software Engineering', 'Full Stack', 'Artificial Intelligence'],
  },
];

export type ProfileId = 'karthik' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'karthik',
    name: 'Karthik',
    blurb: 'Explore my complete portfolio',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: {
    nav: 'About',
    card: 'About Karthik',
    meta: 'Introduction • Education & Background',
    palette: violet,
  },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: {
    nav: 'Projects',
    card: 'My Projects',
    meta: `${projects.length} Projects • Software & AI Development`,
    palette: crimson,
  },
  picks: {
    nav: 'Highlights',
    card: 'Career Highlights',
    meta: 'Projects • Skills • Technical Experience',
    palette: jade,
  },
  skills: {
    nav: 'Skills',
    card: 'Technical Skills',
    meta: `${skillCategories.length} Skill Categories`,
    palette: ocean,
  },
  moments: {
    nav: 'Achievements',
    card: 'My Achievements',
    meta: `${achievements.length} Achievements • ${certifications.length} Certifications`,
    palette: crimson,
  },
  story: {
    nav: 'Resume',
    card: 'My Resume',
    meta: 'Education • Skills • Projects • Experience',
    palette: violet,
  },
};
