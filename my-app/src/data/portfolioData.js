export const personalInfo = {
  fullName: 'Nimishakavi Sai Satya Nishika',
  shortName: 'Nishika',
  initials: 'SN',
  subtitle: 'Computer Science Engineering Student | Frontend Developer',
  location: 'Hyderabad, India',
  email: 'nishika0205@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-satya-nishika-nimishakavi-772a63357/',
  github: 'https://github.com/satyanishika-31',
  heroIntro:
    "I'm a Computer Science Engineering student interested in building useful web applications and exploring creative technology solutions. I enjoy learning new technologies, developing interfaces and turning ideas into practical projects.",
  aboutText:
    'I am a Computer Science Engineering student at Anurag University with an interest in frontend and full-stack development. I enjoy working on practical projects, learning new technologies and creating simple, user-friendly applications. I am continuously improving my technical skills through projects, internships and certifications.',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'patent', label: 'Patent' },
  { id: 'contact', label: 'Contact' },
]

export const education = [
  {
    institution: 'Anurag University',
    location: 'Hyderabad, Telangana, India',
    degree: 'Bachelor of Technology (B.Tech) – Computer Science & Engineering',
    duration: 'Aug 2024 – 2028 (Expected)',
    scoreLabel: 'CGPA',
    score: '8.58',
  },
  {
    institution: 'Sri Chaitanya Junior College',
    location: 'ECIL',
    degree: 'Intermediate (Class 12, State Board)',
    duration: 'Jun 2022 – May 2024',
    scoreLabel: 'Score',
    score: '84%',
  },
  {
    institution: 'Pudami School',
    location: '',
    degree: 'Secondary School Certificate (Class 10, State Board)',
    duration: 'Jun 2012 – May 2022',
    scoreLabel: 'Score',
    score: '90%',
  },
]

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    skills: ['C', 'Java', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    skills: ['Node.js', 'Express.js'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: ['GitHub', 'Penpot'],
  },
]

export const projects = [
  {
    id: 'dabba-services',
    title: 'Dabba Services',
    category: 'Full-Stack Web Platform',
    description:
      'A web platform connecting customers with home cooks to provide affordable homemade meals. It includes subscription plans for students, employees and families, meal skipping, complaint handling and delivery tracking.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/satyanishika-31/dabba_service',
    liveUrl: 'https://dabba-service-lilac.vercel.app/',
    highlights: [
      'Subscription plans for students, employees, and families',
      'Meal skipping controls and delivery tracking',
      'Built-in complaint handling workflow',
    ],
  },
  {
    id: 'project-manager',
    title: 'Project Manager',
    category: 'Collaboration & Agile Workflows',
    description:
      'A project management and team collaboration platform designed to organise teams, projects and agile workflows. It supports organisation and team management, role-based access, sprint planning, tasks, comments, notifications, file sharing and activity tracking.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/satyanishika-31/projectmanager',
    liveUrl: 'https://projectmanager-sand.vercel.app/',
    highlights: [
      'Organisation, team, and role-based access controls',
      'Sprint planning, task management, comments, and notifications',
      'File sharing and activity tracking',
    ],
  },
  {
    id: 'we-communicate',
    title: 'We Communicate',
    category: 'Community Communication Platform',
    collaboration: 'Team Project',
    role: 'Frontend Developer',
    description:
      'A team-built community communication platform with a React 19/Vite frontend and a Node/Express/MongoDB backend. Supports resident registration by community, block, and house or flat number with approval by a block manager or community head.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/satyanishika-31/WeCommunicate',
    liveUrl: 'https://we-communicate.vercel.app/',
    highlights: [
      'Team project — contributed as Frontend Developer',
      'Resident onboarding scoped to community, block, and house/flat number',
      'Pending approval workflow managed by block managers or community heads',
    ],
  },
]

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'Tann Mann Foundation',
    workMode: 'Remote',
    duration: '31 May 2026 – 31 August 2026',
    responsibilities: [
      'Independently worked on login and signup pages.',
      'Developed frontend sections and responsive UI components.',
      'Used React and Tailwind CSS.',
      'Worked with API data fetching.',
    ],
    certificateDocId: 'internship-certificate',
  },
]

export const documents = [
  {
    id: 'resume',
    title: 'Resume',
    category: 'Resume',
    issuer: 'Nimishakavi Sai Satya Nishika',
    year: '2026',
    fileName: 'resume.pdf',
    path: '/documents/resume.pdf',
    allowDownload: true,
    description: 'Latest curriculum vitae detailing education, skills, projects, and achievements.',
  },
  {
    id: 'internship-certificate',
    title: 'Internship Experience Certificate',
    category: 'Internship',
    issuer: 'Tann Mann Foundation',
    year: '2026',
    fileName: 'internship-experience-certificate.pdf',
    path: '/documents/internship-experience-certificate.pdf',
    description: 'Frontend Developer Intern (Remote), 31 May 2026 – 31 August 2026.',
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    category: 'Certifications',
    issuer: 'NPTEL – IIT Kharagpur',
    year: '2025',
    badge: 'Elite · 90%',
    fileName: 'nptel-java.pdf',
    path: '/documents/nptel-java.pdf',
    description: 'Completed with Elite certification and a score of 90%.',
  },
  {
    id: 'nptel-algorithms',
    title: 'Fundamental Algorithms: Design and Analysis',
    category: 'Certifications',
    issuer: 'NPTEL',
    year: '2026',
    badge: 'Elite · 75%',
    fileName: 'nptel-algorithms.pdf',
    path: '/documents/nptel-algorithms.pdf',
    description: 'Completed with Elite certification and a score of 75%.',
  },
  {
    id: 'google-python',
    title: 'Crash Course on Python',
    category: 'Certifications',
    issuer: 'Google / Coursera',
    year: '2024',
    fileName: 'google-python.pdf',
    path: '/documents/google-python.pdf',
    description: 'Foundational Python programming course offered by Google on Coursera.',
  },
  {
    id: 'infosys-dsa',
    title: 'Data Structures and Algorithms',
    category: 'Certifications',
    issuer: 'Infosys Springboard',
    year: '',
    badge: 'Foundational Training',
    fileName: 'infosys-dsa.pdf',
    path: '/documents/infosys-dsa.pdf',
    description: 'Foundational training certification in Data Structures and Algorithms.',
  },
  {
    id: 'suntek-dsa-mern',
    title: 'Data Structures and Algorithms (DSA) & MERN Stack',
    category: 'Certifications',
    issuer: 'SuntekCorp & WiseAcad · Anurag University',
    year: '2026',
    badge: '8 Months · Advance Training',
    fileName: 'suntek-dsa-mern.pdf',
    path: '/documents/suntek-dsa-mern.pdf',
    description:
      'Advance Training Program (18 Feb 2026 – 15 Oct 2026). Certificate ID: SW-AU-26-ADSA-MERN-2428-B02-037.',
  },
  {
    id: 'patent-publication',
    title: 'Patent Publication Document',
    category: 'Patent',
    issuer: 'Anurag University',
    year: 'January 2026',
    badge: 'Published Application · 01/2026',
    fileName: 'patent-publication.pdf',
    path: '/documents/patent-publication.pdf',
    description:
      'Published Indian patent application No. 202541129601 — Co-inventor.',
  },
]

export const certifications = documents.filter((doc) => doc.category === 'Certifications')

export const patentInfo = {
  status: 'Published Patent Application',
  title:
    'An Autonomous Stick-On Personal Safety Tracking Device with Dual Communication and Energy Harvesting',
  description:
    'A published Indian patent application covering a compact, stick-on personal safety tracking device designed around dual communication capability and energy harvesting. Listed as a co-inventor under applicant Anurag University. Note: this is a published patent application, not a granted patent.',
  details: [
    { label: 'Application Number', value: '202541129601' },
    { label: 'Publication Number', value: '01/2026' },
    { label: 'Publication Date', value: 'January 2026' },
    { label: 'Applicant', value: 'Anurag University' },
    { label: 'Contribution', value: 'Co-inventor' },
    { label: 'Status', value: 'Published Application' },
  ],
  documentId: 'patent-publication',
}

export function getDocumentById(id) {
  return documents.find((doc) => doc.id === id) || null
}
