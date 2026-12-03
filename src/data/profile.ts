export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period?: string;
  summary: string;
  relatedProjectSlug?: string;
  relatedProjectTitle?: string;
}

export interface EducationItem {
  program: string;
  institution: string;
  period?: string;
  summary: string;
}

export interface AppliedSkillGroup {
  domain: string;
  technologies: string[];
  appliedIn: Array<{
    title: string;
    slug: string;
  }>;
}

export interface ProfileData {
  name: string;
  role: string;
  focusLine: string;
  heroHeadline: string;
  heroSupportingSentence: string;
  primaryCtaLabel: string;
  siteTitle: string;
  siteDescription: string;
  links: {
    github: SocialLink;
    linkedin: SocialLink;
  };
  cv: {
    /**
     * Set `enabled: true` and place an approved, redacted public PDF at
     * `public/<publicFile>` (for example `public/cv/duc-anh-nguyen-cv.pdf`).
     * The "Download CV" button renders ONLY when `enabled` is true AND the PDF
     * file exists on disk at build time.
     */
    enabled: boolean;
    publicFile: string;
    downloadLabel: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  appliedSkills: AppliedSkillGroup[];
  contactNote: string;
}

export const profile: ProfileData = {
  name: 'Duc Anh Nguyen',
  role: 'Data Engineering student at SAMK',
  focusLine: 'AI/ML & Software Engineering',
  heroHeadline: 'I build software for data, ML, and real-world automation.',
  heroSupportingSentence:
    'My work spans C++ physics simulations, containerized backend services, and industrial pipelines that integrate machine learning models into live operational systems.',
  primaryCtaLabel: 'View projects',
  siteTitle: 'Duc Anh Nguyen — AI/ML & Software Engineering Portfolio',
  siteDescription:
    'Portfolio of Duc Anh Nguyen, Data Engineering student at SAMK building software for data pipelines, machine learning integration, scientific simulation, and backend systems.',
  links: {
    github: {
      label: 'GitHub',
      handle: 'ducanhnguyen05',
      url: 'https://github.com/ducanhnguyen05',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'ducanh05-nguyen',
      url: 'https://www.linkedin.com/in/ducanh05-nguyen/',
    },
  },
  cv: {
    enabled: true,
    publicFile: 'cv/duc-anh-nguyen-cv.pdf',
    downloadLabel: 'Download CV',
  },
  experience: [
    {
      role: 'Lab Software Engineering — RFID Lab Management Platform',
      organization: 'RoboAI Academy',
      summary:
        'Designed, built, and deployed a full-stack RFID lab inventory platform on Linux with systemd, supporting 100+ tracked items and day-to-day workflows across three lab engineers.',
      relatedProjectSlug: 'rfid-lab-management',
      relatedProjectTitle: 'RFID Lab Management Platform',
    },
    {
      role: 'Teaching Assistant',
      organization: 'Satakunta University of Applied Sciences (SAMK)',
      summary:
        'Built and operated a containerized NoSQL assignment grading service using FastAPI, MongoDB, and Redis to run isolated, reproducible evaluations for 40+ students.',
      relatedProjectSlug: 'nosql-grading-system',
      relatedProjectTitle: 'NoSQL Assignment Grading System',
    },
  ],
  education: [
    {
      program: 'Data Engineering (Undergraduate Studies)',
      institution: 'Satakunta University of Applied Sciences (SAMK)',
      summary:
        'Focused on data engineering, machine learning workflows, backend software architecture, and applied industrial computing.',
    },
  ],
  appliedSkills: [
    {
      domain: 'AI/ML & Scientific Simulation',
      technologies: [
        'C++',
        'Geant4',
        'HPC Simulation',
        'Dockerized ML Serving (HTTP / JSON)',
        'Workflow Prototyping',
      ],
      appliedIn: [
        {
          title: 'Smart Production Challenge',
          slug: 'smart-production-challenge',
        },
        {
          title: 'Geant4 XRF Simulation & Dataset',
          slug: 'geant4-xrf-simulation',
        },
        {
          title: 'AI-Driven BIM Management',
          slug: 'ai-driven-bim-management',
        },
      ],
    },
    {
      domain: 'Backend & Data Engineering',
      technologies: ['Python', 'FastAPI', 'Django', 'MongoDB', 'MariaDB', 'Redis'],
      appliedIn: [
        {
          title: 'NoSQL Assignment Grading System',
          slug: 'nosql-grading-system',
        },
        {
          title: 'RFID Lab Management Platform',
          slug: 'rfid-lab-management',
        },
      ],
    },
    {
      domain: 'Industrial IoT & Hardware Workflows',
      technologies: ['Beckhoff PLC', 'MQTT', 'Node-RED', 'RFID EPC Capture'],
      appliedIn: [
        {
          title: 'Smart Production Challenge',
          slug: 'smart-production-challenge',
        },
        {
          title: 'RFID Lab Management Platform',
          slug: 'rfid-lab-management',
        },
      ],
    },
    {
      domain: 'Frontend, Linux & Deployment',
      technologies: ['TypeScript', 'React', 'Docker', 'Linux', 'systemd'],
      appliedIn: [
        {
          title: 'RFID Lab Management Platform',
          slug: 'rfid-lab-management',
        },
        {
          title: 'NoSQL Assignment Grading System',
          slug: 'nosql-grading-system',
        },
        {
          title: 'Smart Production Challenge',
          slug: 'smart-production-challenge',
        },
      ],
    },
  ],
  contactNote:
    'Open to AI/ML engineering, data engineering, and software engineering roles and internships. Connect via LinkedIn or review public code on GitHub.',
};
