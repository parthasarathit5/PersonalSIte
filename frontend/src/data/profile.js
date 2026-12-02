/**
 * Centralized profile and site configuration.
 * Update environment variables in `.env.local` or edit values here directly.
 */

export const PROFILE = {
  name: 'T. Partha Sarathi',
  initials: 'TPS',
  headline: 'Software Developer | Python Developer | AI/ML Enthusiast',
  heroIntro:
    'I build practical software applications, intelligent systems, and backend solutions by combining programming, modern web technologies, databases, and machine learning.',
  location: 'Chennai, India',
  currentStatus: 'Pursuing B.Tech in AI & ML · Expected 2027',
  avatarImage: null, // Optional path e.g. '/images/profile.jpg' — uses initials badge until provided
  resumeUrl: '/resume.pdf', // Replace with your uploaded PDF at frontend/public/resume.pdf

  // Configurable contact & social links (never fabricated)
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL?.trim() || '',
  githubUsername: 'parthasarathit5',
  githubUrl: 'https://github.com/parthasarathit5',

  // Optional backend / form endpoints
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim() || '',
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '',
};

export const ABOUT_CONTENT = {
  summary: [
    'I am currently pursuing a B.Tech in Artificial Intelligence and Machine Learning at Saveetha Institute of Medical and Technical Sciences (SIMATS), Chennai (expected graduation in 2027), with 9 months of hands-on industry internship experience.',
    'My core focus lies at the intersection of backend engineering and applied machine learning. I enjoy designing clean REST APIs with Python, Django, and FastAPI, modeling relational data in PostgreSQL, and building machine learning workflows that solve practical real-world problems.',
    'Alongside Python and Java fundamentals, I build responsive React interfaces and end-to-end applications—from intelligent personal finance platforms like LifeLedger AI to transaction fraud classification and academic prediction models.',
  ],
  highlights: [
    {
      label: 'Academic Track',
      value: 'B.Tech AI & ML',
      detail: 'Pursuing · Expected 2027 (CGPA 8.41)',
    },
    {
      label: 'Industry Experience',
      value: '9 Months Internship',
      detail: 'Python Developer / AI-ML Intern',
    },
    {
      label: 'Backend & Data',
      value: 'Python · Django · SQL',
      detail: 'PostgreSQL, FastAPI & Java basics',
    },
    {
      label: 'Applied AI / ML',
      value: 'Scikit-learn Pipelines',
      detail: 'Classification, forecasting & anomaly detection',
    },
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

