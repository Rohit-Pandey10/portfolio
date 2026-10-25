/**
 * constants.js — Static site content
 * All text, links, skills, and project data lives here.
 * Update this file to change content without touching component logic.
 */

// ── Navigation ────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About',                  href: '#about' },
  { label: 'Projects',               href: '#projects' },
  { label: 'Competitive Programming', href: '#cp' },
  { label: 'Skills',                 href: '#skills' },
  { label: 'Education',              href: '#education' },
  { label: 'Contact',                href: '#contact' },
];

// ── Personal links ────────────────────────────────────────────────────────
export const LINKS = {
  github:   'https://github.com/Rohit-Pandey10',
  linkedin: 'https://www.linkedin.com/in/rohit-pandey-964b1036a/',
  codolio:  'https://codolio.com/profile/Rohit_Pandey10',
  leetcode: 'https://leetcode.com/u/Rohit_Pandey10/',
  codechef: 'https://www.codechef.com/users/rohit_pandey10',
  codeforces: 'https://codeforces.com/profile/Rohit.Pandey',
  resume:   '/resume.pdf',
};

// ── CP Profile buttons (AtCoder intentionally excluded — see AGENTS.md) ──
export const CP_PROFILE_BUTTONS = [
  { label: 'LeetCode',   href: LINKS.leetcode,   color: 'lavender' },
  { label: 'CodeChef',   href: LINKS.codechef,   color: 'mint' },
  { label: 'Codeforces', href: LINKS.codeforces, color: 'blush' },
  { label: 'Codolio',    href: LINKS.codolio,    color: 'secondary' },
];

// ── Hardcoded fallback CP stats (used only if all fetch tiers fail) ───────
export const CP_FALLBACK = {
  totalProblemsSolved: 325,   // LC 75 + CF 185 + CC 65 = 325
  leetcodeSolved: 75,
  codeforcesSolved: 185,
  codechefSolved: 65,
  activeDays: 109,
  contestsAttended: 34,       // CF 18 + LC 2 + CC 10 + AC 4 = 34
  codeforcesContests: 18,
  leetcodeContests: 2,
  codechefContests: 10,
  atcoderContests: 4,
  difficultyBreakdown: { easy: 48, medium: 26, hard: 1 },
  leetcodeContestRating: 1500,
  leetcodeLatestContest: 'Biweekly Contest 191',
  codechefRating: 1426,
  codechefMaxRating: 1426,
  codeforcesRating: 996,
  codeforcesMaxRating: 1199,
  codeforcesTitle: 'newbie',
  source: 'client-fallback',
};

// ── Skills ─────────────────────────────────────────────────────────────────
// Proficiency labels: 'Comfortable' | 'Learning' | 'Exploring'
export const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'C',          level: 'Comfortable' },
      { name: 'C++',        level: 'Comfortable' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'Java',       level: 'Comfortable' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5',       level: 'Comfortable' },
      { name: 'CSS3',        level: 'Comfortable' },
      { name: 'Tailwind CSS', level: 'Comfortable' },
      { name: 'React.js',    level: 'Comfortable' },
      { name: 'Next.js',     level: 'Learning'    },
    ],
  },
  {
    category: 'Backend & DB',
    items: [
      { name: 'Node.js',    level: 'Comfortable' },
      { name: 'Express.js', level: 'Comfortable' },
      { name: 'MongoDB',    level: 'Comfortable' },
    ],
  },
  {
    category: 'Tools & Concepts',
    items: [
      { name: 'Git',     level: 'Comfortable' },
      { name: 'GitHub',  level: 'Comfortable' },
      { name: 'Postman', level: 'Comfortable' },
      { name: 'VS Code', level: 'Comfortable' },
      { name: 'LaTeX',   level: 'Exploring'   },
      { name: 'REST APIs',         level: 'Comfortable' },
      { name: 'MVC Architecture',  level: 'Comfortable' },
      { name: 'JWT Auth',          level: 'Comfortable' },
      { name: 'CRUD Operations',   level: 'Comfortable' },
      { name: 'Cookies/Sessions',  level: 'Learning'   },
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'brandloom',
    title: 'BrandLoom — AI Brand Strategy & Marketing Platform',
    image: '/brandloom-preview.png',
    category: 'Full Stack / Hackathon Project',
    description:
      'An adaptive Socratic brand architect and design token synthesizer that interviews founders to formulate defensible positioning, verbal identity, and production-ready design tokens.',
    tags: ['MERN Stack', 'Tailwind CSS', 'LLM Integration'],
    tech: ['MERN Stack', 'Tailwind CSS', 'LLM Integration'],
    highlights: [
      'Designed an adaptive Socratic dialogue engine that interviews founders to surface positioning, tone, and customer insight before generating any assets — rather than a single-prompt-to-output flow.',
      "Architected a dual-LLM pipeline (Groq's Llama 3.3 70B as primary, Gemini as fallback) so brand generation stays resilient to rate limits or provider outages.",
      'Built a fault-tolerant data layer — MongoDB Atlas with automatic local-JSON fallback — so the app degrades gracefully instead of failing when the database is unreachable.',
      "Tuned the prompt-engineering layer to personalize each generated brand kit to the founder's actual input, avoiding generic templated output.",
      'Shipped a full React 18 + Vite + Tailwind client and Node/Express API within a 24-hour hackathon window, following a custom design system for visual consistency across every generated asset.',
    ],
    bullets: [
      'Designed an adaptive Socratic dialogue engine that interviews founders to surface positioning, tone, and customer insight before generating any assets — rather than a single-prompt-to-output flow.',
      "Architected a dual-LLM pipeline (Groq's Llama 3.3 70B as primary, Gemini as fallback) so brand generation stays resilient to rate limits or provider outages.",
      'Built a fault-tolerant data layer — MongoDB Atlas with automatic local-JSON fallback — so the app degrades gracefully instead of failing when the database is unreachable.',
      "Tuned the prompt-engineering layer to personalize each generated brand kit to the founder's actual input, avoiding generic templated output.",
      'Shipped a full React 18 + Vite + Tailwind client and Node/Express API within a 24-hour hackathon window, following a custom design system for visual consistency across every generated asset.',
    ],
    liveUrl: 'https://brand-loom.vercel.app/',
    githubUrl: 'https://github.com/Rohit-Pandey10/BrandLoom',
    liveLink: 'https://brand-loom.vercel.app/',
    githubLink: 'https://github.com/Rohit-Pandey10/BrandLoom',
    featured: true,
  },
  {
    id: 'jakeresume',
    title: 'JakeResume — LaTeX Resume Platform',
    image: '/jakeresume-preview.png',
    category: 'Full Stack / Developer Tooling',
    description:
      "A full-stack resume builder that generates clean, single-column LaTeX in Jake's Resume format, so you never have to hand-edit LaTeX.",
    credit:
      "Based on the open-source Jake's Resume LaTeX template by Jake Gutierrez.",
    tags: ['MERN Stack', 'Tailwind CSS', 'LaTeX'],
    tech: ['MERN Stack', 'Tailwind CSS', 'LaTeX'],
    highlights: [
      'Edit your details and see the LaTeX resume update live in the browser, with no compile wait.',
      'Special characters (#, $, &, _, ^, \\) are escaped automatically, so resumes don\'t break at compile time.',
      'Three ways to get your PDF (server compile, download the .tex file, or open in Overleaf), so one failure never blocks the user.',
      'A live page-budget indicator warns you before content spills onto a second page.',
    ],
    bullets: [
      'Edit your details and see the LaTeX resume update live in the browser, with no compile wait.',
      'Special characters (#, $, &, _, ^, \\) are escaped automatically, so resumes don\'t break at compile time.',
      'Three ways to get your PDF (server compile, download the .tex file, or open in Overleaf), so one failure never blocks the user.',
      'A live page-budget indicator warns you before content spills onto a second page.',
    ],
    liveUrl: 'https://jake-resume-builder10.vercel.app/',
    githubUrl: 'https://github.com/Rohit-Pandey10/resume_agy',
    liveLink: 'https://jake-resume-builder10.vercel.app/',
    githubLink: 'https://github.com/Rohit-Pandey10/resume_agy',
    featured: true,
  },
  {
    id: 'mern-auth',
    title: 'MERN Authentication System',
    category: 'Backend / Security',
    tech: ['Node.js', 'Express.js', 'MongoDB'],
    tags: ['Node.js', 'Express.js', 'MongoDB'],
    description:
      'Backend authentication system using Node.js, Express.js, and MongoDB.',
    bullets: [
      'Built REST APIs for user authentication',
      'Used JWT and bcrypt for secure login/signup',
      'Followed MVC architecture',
      'Tested APIs using Postman',
    ],
    highlights: [
      'Built REST APIs for user authentication',
      'Used JWT and bcrypt for secure login/signup',
      'Followed MVC architecture',
      'Tested APIs using Postman',
    ],
    // No live link — backend-only project tested via Postman
    githubLink: null,
    liveLink: null,
    githubUrl: null,
    liveUrl: null,
    featured: false,
  },
];

// ── Education ──────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    institution: 'Dwarkadas J. Sanghvi College of Engineering',
    degree: 'B.Tech in Computer Engineering',
    years: '2025 – 2029',
    cgpa: '9.45',
    location: 'Mumbai, India',
  },
];
