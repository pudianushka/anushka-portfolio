export interface ContactLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  semester: string;
  cgpa: string;
  cgpaNote: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  filterKey: 'languages' | 'frontend' | 'backend' | 'data-tools' | 'learning';
  items: string[];
  note?: string;
}

export type ProjectStatus = 'Deployed' | 'In Progress' | 'Planned';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Real captures in public/assets/projects. The illustration shows until the first one exists. */
  screenshots?: string[];
  logo?: string;
  artworkKey: 'metracheck' | 'scholars-desk' | 'campus-connect' | 'trackademy';
  featured?: boolean;
}

export type CredentialCategory = 'Certification' | 'Job Simulation' | 'Hackathon';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  url?: string;
}

export interface PortfolioData {
  name: string;
  roleLine: string;
  headline: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  resumePath: string;
  linkedin: {
    handle: string;
    url: string;
  };
  github: {
    handle: string;
    url: string;
  };
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  marqueeItems: string[];
  education: EducationItem;
  coursework: string[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  credentials: CredentialItem[];
}

export const RESUME_DATA: PortfolioData = {
  name: 'Anushka Pudi',
  roleLine: 'B.Tech Information Technology · Bhimavaram',
  headline: 'Building full-stack software with Java, React, and applied AI.',
  summary:
    'I am a sixth-semester Information Technology undergraduate at Shri Vishnu Engineering College for Women, developing reliable backend APIs with Spring Boot and MySQL, clean React.js interfaces, and exploring AI, LLMs, and RAG.',
  email: 'pudianushka@gmail.com',
  phone: '+91 7569838378',
  phoneHref: 'tel:+917569838378',
  resumePath: '/resume.pdf',
  linkedin: {
    handle: 'anushka-p',
    url: 'https://www.linkedin.com/in/anushka-pudi-847452323',
  },
  github: {
    handle: 'pudianushka',
    url: 'https://github.com/pudianushka',
  },
  metrics: [
    {
      value: '8.33',
      label: 'Current CGPA',
      detail: 'Upto 4 semesters',
    },
    {
      value: '2024–2028',
      label: 'B.Tech IT',
      detail: 'VI semester currently',
    },
    {
      value: '4',
      label: 'Projects',
      detail: '2 deployed, 1 active, 1 planned',
    },
    {
      value: '11',
      label: 'Credentials',
      detail: 'Certifications, simulations & hackathons',
    },
  ],
  marqueeItems: [
    'Core Java & Spring Boot',
    'React.js & REST APIs',
    'MySQL & Hibernate',
    'AI, LLMs & RAG',
    'Information Technology',
    'Academic & Compliance Platforms',
  ],
  education: {
    institution: 'Shri Vishnu Engineering College for Women',
    location: 'Bhimavaram',
    degree: 'Bachelor of Technology in Information Technology',
    period: '2024 – 2028',
    semester: 'VI Semester (Currently)',
    cgpa: '8.33',
    cgpaNote: 'Upto 4 Semesters',
  },
  coursework: [
    'Database Management Systems',
    'Operating Systems',
    'Artificial Intelligence',
    'Computer Networks',
    'Web Development',
    'Software Engineering',
  ],
  skills: [
    {
      id: 'programming-languages',
      category: 'Programming Languages',
      filterKey: 'languages',
      items: ['Core Java', 'Python', 'C', 'SQL'],
    },
    {
      id: 'frontend',
      category: 'Frontend',
      filterKey: 'frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    },
    {
      id: 'backend-apis',
      category: 'Backend & APIs',
      filterKey: 'backend',
      items: ['Spring Boot', 'Hibernate', 'REST APIs'],
    },
    {
      id: 'databases',
      category: 'Databases',
      filterKey: 'data-tools',
      items: ['MySQL'],
    },
    {
      id: 'tools',
      category: 'Tools',
      filterKey: 'data-tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman'],
    },
    {
      id: 'currently-learning',
      category: 'Currently Learning',
      filterKey: 'learning',
      items: ['Artificial Intelligence', 'LLMs', 'RAG'],
      note: 'Exploring retrieval-augmented generation and applied AI workflows for upcoming platform phases.',
    },
  ],
  projects: [
    {
      id: 'metracheck-ai',
      index: '01',
      title: 'MetraCheck AI',
      subtitle: 'Legal Metrology Compliance Platform',
      status: 'Deployed',
      summary:
        'An AI-assisted platform built and deployed to analyse packaged-product information against Indian Legal Metrology labelling and compliance requirements.',
      highlights: [
        'Developed and deployed an AI-assisted platform for packaged-product compliance analysis under Indian Legal Metrology regulations.',
        'Built to help review packaged-product information against applicable labelling and compliance requirements.',
      ],
      stack: ['AI-Assisted Analysis', 'Regulatory Compliance', 'Web Deployment'],
      liveUrl: 'https://metracheck-ai-jj9w.onrender.com/',
      screenshots: [
        '/assets/projects/metracheck-1.jpg',
        '/assets/projects/metracheck-2.jpg',
      ],
      logo: '/assets/projects/metracheck-logo.png',
      artworkKey: 'metracheck',
      featured: true,
    },
    {
      id: 'scholars-desk',
      index: '02',
      title: "Scholar's Desk",
      subtitle: 'Research Management Platform',
      status: 'In Progress',
      summary:
        'A full-stack research workspace supporting academic paper discovery, library organization, PDF handling, notes, and shared study.',
      highlights: [
        'Developing a full-stack research management platform using React.js, Java 21, Spring Boot and MySQL.',
        'Implementing academic paper discovery, library organization, PDF file handling, research notes and shared workspaces.',
        'Planning AI-assisted paper summarization, research Q&A and paper comparison for a later phase.',
      ],
      stack: ['React.js', 'Java 21', 'Spring Boot', 'MySQL'],
      artworkKey: 'scholars-desk',
      featured: true,
    },
    {
      id: 'campus-connect',
      index: '03',
      title: 'CampusConnect',
      subtitle: 'Student Collaboration Platform',
      status: 'Deployed',
      summary:
        'A full-stack campus platform where students report maintenance issues, find peer mentors, RSVP to events, track lost items and message accepted connections.',
      highlights: [
        'Developed and deployed a full-stack student collaboration platform using Java, Spring Boot, MySQL, HTML, CSS and JavaScript.',
        'Implemented REST APIs, JWT-based authentication and database integration.',
        'Deployed the application using Docker on Render with TiDB Cloud as the managed database.',
      ],
      stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'JWT', 'HTML', 'CSS', 'JavaScript', 'Docker', 'TiDB Cloud'],
      liveUrl: 'https://campusconnect-anushka-2026.onrender.com/',
      githubUrl: 'https://github.com/pudianushka/campusconnect-anushka-2026',
      screenshots: [
        '/assets/projects/campusconnect-1.jpg',
        '/assets/projects/campusconnect-2.jpg',
        '/assets/projects/campusconnect-3.jpg',
      ],
      logo: '/assets/projects/campusconnect-logo.png',
      artworkKey: 'campus-connect',
    },
    {
      id: 'trackademy',
      index: '04',
      title: 'Trackademy',
      subtitle: 'Student Resource Platform',
      status: 'Planned',
      summary:
        'A structured resource hub planned to organize academic materials while helping students track learning milestones and career preparation.',
      highlights: [
        'Planning a student resource platform to organize academic materials and track learning and career progress.',
        'Planning features for resource organization, learning-progress tracking and career development.',
        'Exploring AI-powered features for personalized student assistance and resource discovery.',
      ],
      stack: ['Resource Organization', 'Progress Tracking', 'AI Exploration'],
      artworkKey: 'trackademy',
    },
  ],
  credentials: [
    {
      id: 'nptel-python',
      title: 'The Joy of Computing Using Python',
      issuer: 'NPTEL',
      category: 'Certification',
      url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs69/Course/NPTEL25CS69S104270011604458355.pdf',
    },
    {
      id: 'nptel-spm',
      title: 'Software Project Management',
      issuer: 'NPTEL',
      category: 'Certification',
      url: 'https://drive.google.com/file/d/1JxBOIejxtFSGqqlTuTwp1EDTKhOG__Ts/view?usp=sharing',
    },
    {
      id: 'nptel-testing',
      title: 'Software Testing',
      issuer: 'NPTEL',
      category: 'Certification',
      url: 'https://drive.google.com/file/d/1ErFJIF13-mEMMhzhqMJYpA5NZarCuDYb/view?usp=sharing',
    },
    {
      id: 'cisco-cyber',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      category: 'Certification',
      url: 'https://www.netacad.com/certificates/?issuanceId=a485eff1-7abc-408d-a39d-c4b2dd9d18b7',
    },
    {
      id: 'deloitte-cyber-sim',
      title: 'Cyber Job Simulation',
      issuer: 'Deloitte (Forage)',
      category: 'Job Simulation',
      url: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6a75f94a350ada73edb0a99d_1786179391993_completion_certificate.pdf',
    },
    {
      id: 'tata-genai-sim',
      title: 'Gen AI Powered Data Analytics Job Simulation',
      issuer: 'Tata (Forage)',
      category: 'Job Simulation',
      url: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6a75f94a350ada73edb0a99d_1786118292541_completion_certificate.pdf',
    },
    {
      id: 'infosys-java',
      title: 'Fundamentals of Java',
      issuer: 'Infosys Springboard',
      category: 'Certification',
    },
    {
      id: 'aws-ml',
      title: 'Machine Learning Fundamentals',
      issuer: 'AWS Badge',
      category: 'Certification',
    },
    {
      id: 'smart-interviews',
      title: 'Smart Interviews – Phase 1 & Phase 2',
      issuer: 'Smart Interviews',
      category: 'Certification',
      url: 'https://smartinterviews.in/certificate/31e16976',
    },
    {
      id: 'adobe-hackathon',
      title: 'Participant – Adobe University Hackathon',
      issuer: 'Adobe · Unstop',
      category: 'Hackathon',
      url: 'https://unstop.com/certificate-preview/82e0bbe3-8172-4ecc-8f02-ab149941775d',
    },
    {
      id: 'women-who-master',
      title: 'Participant – Women Who Master Hackathon',
      issuer: 'Logitech Aspire For Her · Unstop',
      category: 'Hackathon',
      url: 'https://unstop.com/certificate-preview/76f8bd6b-0cd8-43ab-ae3e-3be9202934a5',
    },
  ],
};
