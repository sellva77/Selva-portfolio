import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGitAlt, FaGithub, FaLinkedin,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload, FaExternalLinkAlt,
  FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaNpm, FaCloud, FaLaptopCode,
  FaGraduationCap, FaRocket, FaBriefcase, FaLayerGroup, FaPalette,
  FaCogs, FaTools, FaTrophy, FaBookOpen,
} from 'react-icons/fa';
import {
  SiMongodb, SiPostgresql, SiMysql, SiExpress, SiTailwindcss,
  SiRedux, SiPostman
} from 'react-icons/si';

// ==============================
// PERSONAL INFO
// ==============================
export const personalInfo = {
  name: 'Selva',
  fullName: 'Selvakani M',
  role: 'Full Stack Developer',
  taglines: [
    'Full Stack Developer',
    'React.js Developer',
    'Node.js Developer',
    'PostgreSQL Developer',
  ],
  shortBio: 'Full Stack Developer with experience building scalable web applications using React.js, Node.js, Express.js and PostgreSQL. Passionate about developing responsive user interfaces, backend services and database-driven applications.',
  heroTagline: 'I build for the web.',
  email: 'sellva204@gmail.com',
  phone: '+91 9342766482',
  location: 'chennai,TamilNadu,India',
  resumeUrl: './resume.pdf',
  social: {
    github: 'https://github.com/sellva77',
    linkedin: 'https://linkedin.com/in/selva-kani',
    email: 'mailto:sellva204@gmail.com',
  },
  githubUsername: 'selva',
};

// ==============================
// STATISTICS
// ==============================
export const statistics = [
  { label: 'REST APIs Built', value: 10, suffix: '+' },
  { label: 'Projects Completed', value: 6, suffix: '+' },
  { label: 'Technologies Used', value: 15, suffix: '+' },
  { label: 'Months Experience', value: 5, suffix: '+' },
];

// ==============================
// ABOUT / CAREER
// ==============================
export const aboutData = {
  summary: `Full Stack Developer with professional experience building web applications using React.js, Node.js, Express.js and PostgreSQL. Experienced in frontend development, backend APIs, authentication systems, database management and production issue resolution.`,
  careerObjective: `To build scalable applications, strengthen my backend and cloud skills, and grow into a highly skilled Full Stack Engineer capable of designing and delivering production-ready software solutions.`,
  currentFocus: [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Python',
    'Docker',
    'AWS',
  ],
};

// ==============================
// JOURNEY TIMELINE
// ==============================
export const journeyTimeline = [
  {
    year: '2022',
    title: 'Higher Secondary Education',
    description: 'Completed Higher Secondary Education in Computer maths and developed strong analytical and problem-solving skills.',
    icon: FaGraduationCap,
    color: '#3b82f6',
  },
  {
    year: '2025',
    title: 'B.Sc Computer Science',
    description: 'Studied programming fundamentals, databases, software engineering and web technologies while pursuing a Computer Science degree.',
    icon: FaLaptopCode,
    color: '#6366f1',
  },
  {
    year: '2025',
    title: 'MERN Stack Development',
    description: 'Completed MERN Stack training at Codeasalai and built multiple full-stack projects using React.js, Node.js, MongoDB and Express.js.',
    icon: FaRocket,
    color: '#8b5cf6',
  },
  {
    year: '2025 - Present',
    title: 'Junior Web Developer',
    description: 'Started professional career as a Junior Web Developer at Vega Intellisoft, contributing to full-stack applications, APIs and database systems.',
    icon: FaBriefcase,
    color: '#a78bfa',
  },
];

// ==============================
// FUTURE GOALS
// ==============================
export const futureGoals = [
  { title: 'Senior Full Stack Engineer', icon: FaLayerGroup, year: 'Next' },
  { title: 'Cloud & Backend Specialist', icon: FaCloud, year: 'Future' },
];

// ==============================
// SKILLS
// ==============================
export const skillCategories = [
  {
    category: 'Frontend',
    icon: FaPalette,
    skills: [
      { name: 'HTML5', icon: FaHtml5, level: 90, color: '#e34f26' },
      { name: 'CSS3', icon: FaCss3Alt, level: 85, color: '#1572b6' },
      { name: 'JavaScript', icon: FaJs, level: 85, color: '#f7df1e' },
      { name: 'React', icon: FaReact, level: 80, color: '#61dafb' },
      // { name: 'Redux', icon: SiRedux, level: 70, color: '#764abc' },
      // { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80, color: '#06b6d4' },
    ],
  },
  {
    category: 'Backend',
    icon: FaCogs,
    skills: [
      { name: 'Node.js', icon: FaNodeJs, level: 85, color: '#339933' },
      { name: 'Python', icon: FaPython, level: 60, color: '#777bb4' },
      { name: 'Express.js', icon: SiExpress, level: 85, color: '#ffffff' },
    ],
  },
  {
    category: 'Database',
    icon: FaDatabase,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, level: 65, color: '#4169e1' },
      { name: 'MySQL', icon: SiMysql, level: 65, color: '#4479a1' },
      { name: 'MongoDB', icon: SiMongodb, level: 75, color: '#47a248' },
    ],
  },
  {
    category: 'Tools',
    icon: FaTools,
    skills: [
      { name: 'Git', icon: FaGitAlt, level: 80, color: '#f05032' },
      { name: 'GitHub', icon: FaGithub, level: 85, color: '#ffffff' },
      { name: 'Postman', icon: SiPostman, level: 75, color: '#ff6c37' },
      { name: 'Docker', icon: FaDocker, level: 55, color: '#2496ed' },
      { name: 'VS Code', icon: FaLaptopCode, level: 90, color: '#007acc' },
    ],
  },
  {
    category: 'Cloud',
    icon: FaCloud,
    skills: [
      { name: 'AWS', icon: FaAws, level: 50, color: '#ff9900' }
    ],
  },
];

// ==============================
// EXPERIENCE
// ==============================

const formatDuration = (startDate, endDate = null) => {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const startLabel = start.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
  const endLabel = endDate
    ? end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : 'Present';

  const parts = [];
  if (years > 0) parts.push(`${years}y`);
  if (remainingMonths > 0) parts.push(`${remainingMonths}m`);
  const durationStr = parts.length > 0 ? parts.join(' ') : '< 1m';

  return `${startLabel} - ${endLabel} · ${durationStr}`;
};
export const experienceData = [
  {
    role: 'Junior Web Developer',
    company: 'Vega Intellisoft',
    companyUrl: '#',
    duration: formatDuration('2025-08-01'),
    location: 'Chennai, India',
    description: 'Developing and maintaining full-stack web applications using React.js, Node.js and PostgreSQL while supporting production systems and business workflows.',
    responsibilities: [
      'Developed and maintained full-stack web applications',
      'Built and integrated REST APIs for application modules',
      'Implemented JWT authentication and role-based access control',
      'Optimized PostgreSQL queries and database operations',
      'Resolved production-level issues and backend bugs',
      'Collaborated with team members to deliver application features',
    ],
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Express.js', 'Docker', 'AWS', 'Git'],
    contributions: [
      'Built and integrated 10+ REST APIs',
      'Improved application stability through production issue resolution',
      'Contributed to scalable database and backend architecture',
    ],
  },
];

// ==============================
// PROJECTS
// ==============================
export const projectsData = [
  {
    title: 'FinanceFlow',
    description: 'Personal finance management system with expense tracking, budget planning, income analysis and financial dashboard. Built with separate client and server architecture for scalability.',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sellva77/FinanceFlow-client',
    githubUrlServer: 'https://github.com/sellva77/finance-server',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    category: ['React', 'Full Stack'],
    featured: true,
    gradient: 'from-emerald-500/20 to-teal-900/40',
    accentColor: '#10b981',
  },
  {
    title: 'Rider Application',
    description: 'Ride booking platform with real-time ride management, user authentication, booking workflow and driver-rider matching. Full-stack application with dedicated client and server repositories.',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sellva77/rider-client',
    githubUrlServer: 'https://github.com/sellva77/rider-server',
    techStack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT Auth'],
    category: ['React', 'Full Stack'],
    featured: true,
    gradient: 'from-blue-500/20 to-indigo-900/40',
    accentColor: '#3b82f6',
  },
  {
    title: 'Netflix Clone',
    description: 'Netflix-inspired movie streaming application built using React.js and TMDB API featuring authentication, movie browsing, search functionality and responsive design.',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sellva77/Netflix-Clone',
    techStack: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'TMDB API'],
    category: ['React', 'MERN'],
    featured: true,
    gradient: 'from-red-500/20 to-black/40',
    accentColor: '#e50914',
  },
  {
    title: 'Myntra Clone',
    description: 'E-commerce frontend clone inspired by Myntra with product listing, filtering, cart functionality, wishlist management and responsive user experience.',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sellva77/Myntra-clone',
    techStack: ['HTML', 'CSS3', 'JavaScript'],
    category: ["HTML", 'JavaScript'],
    featured: true,
    gradient: 'from-pink-500/20 to-purple-900/40',
    accentColor: '#ff3f6c',
  },
  {
    title: 'LNN Model-learning project',
    description: 'Machine learning experiment exploring Liquid Neural Networks for adaptive and continuous learning tasks. Built with Python and modern ML frameworks.',
    image: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sellva77/LNN-model',
    techStack: ['Python', 'Machine Learning', 'Neural Networks'],
    category: ['ML'],
    featured: false,
    gradient: 'from-amber-500/20 to-orange-900/40',
    accentColor: '#f59e0b',
  },
];

export const projectFilters = ['All', 'React', 'Full Stack', 'MERN', 'JavaScript', 'ML'];

// ==============================
// CERTIFICATIONS
// ==============================
export const certificationsData = [
  {
    title: 'MERN Stack Development',
    issuer: 'Codeasalai',
    date: 'Jan-2025 - Apr-2025',
    description: 'Completed intensive MERN Stack training covering MongoDB, Express.js, React.js and Node.js with hands-on project development.',
    icon: FaTrophy,
    color: '#3b82f6',
  },
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy',
    date: 'Jul 2025',
    description: 'Completed comprehensive full-stack web development training covering HTML5, CSS3, JavaScript ES6, React.js, Node.js, Express.js, PostgreSQL, REST APIs, Authentication, Git, GitHub, Deployment and modern web application development through hands-on projects.',
    icon: FaPalette,
    color: '#8b5cf6',
    link: 'https://www.udemy.com/certificate/UC-2b69bb1a-6f4c-45fe-9c05-7ea74a7b3897/'
  },
  {
    title: 'Continuous Learning',
    issuer: 'Self Learning',
    date: '2024 - Present',
    description: 'Learning Docker, AWS, PostgreSQL, Linux and modern backend development concepts.',
    icon: FaBookOpen,
    color: '#06b6d4',
  },
];

// ==============================
// ACHIEVEMENTS
// ==============================
export const achievementsData = [
  {
    title: 'REST APIs Developed',
    description: 'Built and integrated multiple REST APIs for production applications.',
    icon: FaTrophy,
    metric: '10+',
  },
  {
    title: 'Professional Experience',
    description: 'Contributed to real-world business applications and production systems.',
    icon: FaBriefcase,
    metric: '10+ Months',
  },
  {
    title: 'Full Stack Projects',
    description: 'Developed multiple full-stack web applications using modern technologies.',
    icon: FaRocket,
    metric: '6+',
  },
  {
    title: 'Technology Stack',
    description: 'Worked with frontend, backend, database and cloud technologies.',
    icon: FaBookOpen,
    metric: '15+',
  },
];

// ==============================
// NAV LINKS
// ==============================
export const navLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Skills', href: 'skills' },
  { name: 'Experience', href: 'experience' },
  { name: 'Projects', href: 'projects' },
  { name: 'Journey', href: 'journey' },
  { name: 'Contact', href: 'contact' },
];

// ==============================
// FOOTER LINKS
// ==============================
export const footerLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Skills', href: 'skills' },
  { name: 'Experience', href: 'experience' },
  { name: 'Projects', href: 'projects' },
  { name: 'Contact', href: 'contact' },
];
