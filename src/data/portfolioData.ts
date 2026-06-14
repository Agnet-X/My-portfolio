export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  github: string;
  demo?: string;
  color: string;
  glowColor: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  planetType: 'gas' | 'rocky' | 'ice' | 'lava' | 'ocean';
  atmosphereColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'agentx',
    name: 'AgentX',
    description: 'Advanced AI Assistant Platform',
    longDescription:
      'AgentX is a cutting-edge AI assistant platform that provides intelligent, context-aware responses. Built with modern AI architecture, it delivers real-time interactions and seamlessly integrates third-party AI APIs to power a next-generation conversational experience across mobile and web.',
    technologies: ['Flutter', 'AI APIs', 'Node.js', 'React', 'Python', 'REST APIs'],
    features: [
      'Real-time AI-powered responses',
      'Cross-platform mobile & web',
      'Context-aware conversation memory',
      'Third-party AI API integration',
      'Intuitive UI/UX design',
      'Data synchronization engine',
    ],
    github: 'https://github.com/Agnet-X/AgentX',
    color: '#1a9fff',
    glowColor: '#00cfff',
    orbitRadius: 5.5,
    orbitSpeed: 0.25,
    size: 0.6,
    planetType: 'gas',
    atmosphereColor: '#003d7a',
  },
  {
    id: 'streamfetch',
    name: 'StreamFetch',
    description: 'AI-Powered Video Downloading Platform',
    longDescription:
      'StreamFetch is a sophisticated web platform designed to host and distribute a video-downloading desktop application. It features user access management, responsive design, and a streamlined distribution system that makes software delivery effortless and professional.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Responsive web platform',
      'User access management',
      'Software distribution system',
      'Cross-device compatibility',
      'Secure download management',
      'Admin dashboard',
    ],
    github: 'https://github.com/Agnet-X/StreamFetch',
    color: '#9b59b6',
    glowColor: '#c362d4',
    orbitRadius: 8.5,
    orbitSpeed: 0.18,
    size: 0.55,
    planetType: 'ice',
    atmosphereColor: '#4a0072',
  },
  {
    id: 'gift-planner',
    name: 'Gift Planner',
    description: 'Gift Recommendation & Planning System',
    longDescription:
      'Gift Planner is an elegant desktop application that transforms gift-giving from a stressful task into a delightful experience. It helps users select perfect gifts, categorize them across occasions, and manage gift-giving budgets with smart planning tools.',
    technologies: ['C#', '.NET', 'WinForms', 'SQL Server'],
    features: [
      'Smart gift categorization',
      'Budget management tools',
      'Multi-occasion planning',
      'Gift history tracking',
      'Recipient profiles',
      'Spending analytics',
    ],
    github: 'https://github.com/Agnet-X/Gift-Planner',
    color: '#e91e8c',
    glowColor: '#ff4fc3',
    orbitRadius: 12,
    orbitSpeed: 0.12,
    size: 0.5,
    planetType: 'ocean',
    atmosphereColor: '#880037',
  },
  {
    id: 'gym-management',
    name: 'Gym Management',
    description: 'Complete Gym Management Application',
    longDescription:
      'A comprehensive desktop application built to handle all aspects of gym administration. From member management and trainer assignments to membership renewals and payment processing, it centralizes every operation into a single, powerful administrative system.',
    technologies: ['C#', '.NET', 'WinForms', 'SQL Server', 'MySQL'],
    features: [
      'Member registration & profiles',
      'Trainer management system',
      'Membership renewal tracking',
      'Payment processing',
      'Administrative dashboard',
      'Reporting & analytics',
    ],
    github: 'https://github.com/Agnet-X/Gym-Management-System',
    color: '#ff5722',
    glowColor: '#ff8a50',
    orbitRadius: 15.5,
    orbitSpeed: 0.09,
    size: 0.65,
    planetType: 'lava',
    atmosphereColor: '#7f2700',
  },
];

export const SKILLS = {
  'Programming Languages': ['C++', 'C#', 'Python', 'Java', 'Dart'],
  'Web Development': ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'PHP'],
  'Mobile Development': ['Flutter (Dart)', 'Cross-Platform Development'],
  'Artificial Intelligence': ['AI Application Development', 'AI API Integration', 'Prompt Engineering'],
  Databases: ['SQL', 'MySQL'],
  'CS Fundamentals': ['OOP', 'Data Structures', 'Algorithms', 'Problem Solving'],
  'Tools & Platforms': ['Git', 'GitHub', 'VS Code', 'Visual Studio'],
};

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  university: 'Ahram Canadian University (ACU)',
  location: 'Giza, Egypt',
  level: 'Level 2 (In Progress)',
  graduation: '2028',
  courses: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Systems (SQL/MySQL)',
    'Problem Solving',
  ],
};

export const CERTIFICATIONS = [
  {
    name: 'CS50: Introduction to Computer Science',
    issuer: 'Harvard University (HarvardX)',
    topics: [
      'C & Python Programming',
      'Algorithms & Data Structures',
      'Memory Management',
      'SQL & Databases',
      'Web Dev (HTML, CSS, JS, Flask)',
    ],
  },
];

export const CONTACT = {
  name: 'Abdullah Esmael',
  title: 'Computer Science Student | Full Stack & AI Engineer',
  phone: '+20 114 305 0641',
  whatsapp: '+20 114 305 0641',
  email: 'Abdullahesmaeal@gmail.com',
  github: 'https://github.com/Agnet-X',
  linkedin: 'https://linkedin.com',
  location: 'Giza, Egypt',
};

export const STATIONS = [
  {
    id: 'skills',
    name: 'Skills',
    orbitRadius: 20,
    orbitSpeed: 0.06,
    size: 0.45,
    color: '#00e5ff',
    glowColor: '#00ffff',
    icon: '⚡',
  },
  {
    id: 'education',
    name: 'Education',
    orbitRadius: 23,
    orbitSpeed: 0.045,
    size: 0.4,
    color: '#69f0ae',
    glowColor: '#b9f6ca',
    icon: '🎓',
  },
  {
    id: 'certifications',
    name: 'Certs',
    orbitRadius: 26,
    orbitSpeed: 0.035,
    size: 0.38,
    color: '#ffd740',
    glowColor: '#ffff00',
    icon: '🏆',
  },
];
