export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface EducationItem {
  level: string;
  institution: string;
  degree?: string;
  year: string;
  score: string;
}

export const PROFILE = {
  name: 'Karthikeya',
  role: 'Python Developer | SQL | AI Development',
  intro:
    'Building practical software solutions through Python, SQL, backend development, and AI-powered applications.',
  about:
    'Python Developer with internship experience in Python scripting, SQL, data validation, and reporting automation. Interested in building backend applications, integrating AI APIs, and developing practical software solutions.',
  email: 'luckyoct16@gmail.com',
  phone: '9676282359',
  location: 'Bengaluru, Karnataka, India',
  languages: ['English', 'Telugu'],
  githubUrl: 'https://github.com/89karthikeya',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    items: ['Python', 'SQL (MySQL)'],
  },
  {
    title: 'Core Concepts',
    items: ['OOP', 'Exception Handling'],
  },
  {
    title: 'Backend',
    items: ['Flask', 'FastAPI'],
  },
  {
    title: 'Database',
    items: ['SQLite', 'MySQL'],
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Cursor', 'Claude'],
  },
  {
    title: 'AI',
    items: ['AI Development', 'AI Automation', 'Prompt Engineering', 'AI Guardrails'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Python Developer Intern',
    company: 'Coinologic Services Private Limited',
    location: 'Bengaluru, Karnataka (Remote)',
    period: '11 June 2025 – 15 December 2025',
    highlights: [
      'Assisted in data validation and reporting automation using Python and SQL for a compliance firm.',
      'Built Python scripts with exception handling to reconcile client records.',
      'Wrote SQL JOIN queries to extract audit data.',
      'Used Cursor and Claude to accelerate scripting.',
      'Managed code using Git.',
    ],
  },
  {
    role: 'UX Designer Intern',
    company: 'Kalam Dream Labs',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '1 May 2024 – 17 June 2024',
    highlights: [
      'Designed 10+ UI screens, wireframes, and responsive web forms using Figma.',
      'Built interactive prototypes and reusable component libraries.',
      'Collaborated with the design team on accessibility, typography, and user flows.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Grievance Analyzer',
    subtitle: 'Python, Flask & SQLite',
    description:
      'An AI-powered Grievance & Complaint Analysis System built using Python, Flask, and SQLite.',
    features: [
      'Automated complaint claim extraction.',
      'Legal section and severity classification.',
      'Investigation Officer report evaluation.',
      'Evidence checklist generation.',
      'Petition status recommendations.',
      'SQL CRUD, JOINs, GROUP BY, and subqueries.',
      'Rule-based NLP fallbacks and exception handling.',
      'Automated testing using pytest.',
    ],
    technologies: ['Python', 'Flask', 'SQLite', 'SQL', 'OpenAI API', 'OpenRouter API', 'pytest'],
    githubUrl: 'https://github.com/89karthikeya/AI-Grievance-Analyzer',
  },
  {
    title: 'AI Client Storefront',
    subtitle: 'E-Commerce & AI Chatbot',
    description:
      'Built and deployed an AI-powered e-commerce website for a Hyderabad-based retail client.',
    features: [
      'E-commerce storefront.',
      'AI-powered chatbot.',
      'Prompt engineering with security guardrails.',
      'AI-assisted code generation, testing, and debugging.',
    ],
    technologies: [
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Express',
      'HTML',
      'CSS',
      'Firebase',
      'Google Gemini',
      'Antigravity IDE',
    ],
    githubUrl: 'https://github.com/89karthikeya/jayashree-shop',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'FastAPI Backend Development',
    issuer: 'Great Learning Academy',
    date: '21 May 2024',
  },
  {
    title: 'SAWIT.AI Learnathon – Fundamentals of Generative AI',
    issuer: 'GUVI (HCLTech) & AICTE',
    date: '11 November 2024',
  },
  {
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google via Coursera',
    date: '26 April 2026',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    level: 'Undergraduate',
    institution: 'Andhra University College of Engineering',
    degree: 'B.Tech – Computer Science & Systems Engineering',
    year: '2026',
    score: 'CGPA: 7.58',
  },
  {
    level: '12th Grade',
    institution: 'Ravi Junior College',
    year: '2022',
    score: '50.9%',
  },
  {
    level: '10th Grade',
    institution: 'Sri Prakash Vidyaniketan',
    year: '2020',
    score: '69%',
  },
];
