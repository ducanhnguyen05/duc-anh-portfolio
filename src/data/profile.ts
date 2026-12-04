export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period?: string;
  bullets: string[];
  relatedProjectSlug?: string;
  relatedProjectTitle?: string;
}

export interface EducationItem {
  program: string;
  institution: string;
  period?: string;
  summary: string;
}

export interface ProfileData {
  name: string;
  /** Professional direction shown under the name (not a prior employment title). */
  role: string;
  /** About section introduction: one string per paragraph. */
  about: string[];
  /** Availability line displayed separately below the introduction. */
  availability: string;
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
  /** Not rendered on the website: education belongs in the CV. Kept for reference only. */
  education: EducationItem[];
  contactNote: string;
}

export const profile: ProfileData = {
  name: 'Duc Anh Nguyen',
  role: 'AI & Software Engineer',
  about: [
    "I'm a final-year Data Engineering and Artificial Intelligence student at Satakunta University of Applied Sciences (SAMK), based in Finland. I'm curious about how things work, particularly the logic and algorithms behind intelligent systems.",
    "Through my work at SAMK and RoboAI Academy, I've built software for automated university grading, developed RFID-based laboratory management systems, explored computer vision and AI for construction, and worked with scientific simulations for machine learning datasets.",
    "My interest in engineering started with mathematics. What I enjoy about solving a problem isn't just finding the answer, but discovering the different ways of getting there. That curiosity shapes how I learn, experiment, and build software.",
  ],
  availability: 'Open to opportunities in AI and Software Engineering',
  primaryCtaLabel: 'View projects',
  siteTitle: 'Duc Anh Nguyen — AI & Software Engineer',
  siteDescription:
    'Portfolio of Duc Anh Nguyen, a final-year Data Engineering and Artificial Intelligence student at SAMK building software for automated grading, RFID laboratory management, AI for construction and scientific simulation.',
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
      role: 'Teaching Assistant',
      organization: 'Satakunta University of Applied Sciences (SAMK)',
      location: 'Pori, Finland',
      period: 'May 2025 – September 2025',
      bullets: [
        'Developed an automated NoSQL grading system integrated with Moodle CodeRunner.',
        'Implemented API authentication, request locking, and database reset mechanisms to support consistent execution across student submissions.',
        'Collaborated with the course instructor to translate teaching requirements into a working solution deployed on university infrastructure.',
      ],
      relatedProjectSlug: 'nosql-grading-system',
      relatedProjectTitle: 'NoSQL Integration with Moodle CodeRunner',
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
  contactNote:
    'Open to AI/ML engineering, data engineering, and software engineering roles and internships. Connect via LinkedIn or review public code on GitHub.',
};
