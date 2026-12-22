/**
 * constants.js — Static site content
 * All text, links, skills, and project data lives here.
 * Update this file to change content without touching component logic.
 */

// ── Navigation ────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Projects',               href: '#projects' },
  { label: 'Competitive Programming', href: '#cp' },
  { label: 'Skills',                 href: '#skills' },
  { label: 'Education',              href: '#education' },
];

// ── Personal links ────────────────────────────────────────────────────────
export const LINKS = {
  github:   'https://github.com/Rohit-Pandey10',
  linkedin: 'https://www.linkedin.com/in/rohit-pandey-dev/',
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
      { name: 'C++',        level: 'Comfortable' },
      { name: 'C',          level: 'Comfortable' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'Java',       level: 'Learning'    },
      { name: 'SQL',        level: 'Comfortable' },
    ],
  },
  {
    category: 'Full Stack',
    items: [
      { name: 'HTML5',        level: 'Comfortable' },
      { name: 'CSS3',         level: 'Comfortable' },
      { name: 'Tailwind CSS', level: 'Comfortable' },
      { name: 'React.js',     level: 'Comfortable' },
      { name: 'Next.js',      level: 'Learning'    },
      { name: 'Node.js',      level: 'Comfortable' },
      { name: 'Express.js',   level: 'Comfortable' },
      { name: 'MongoDB',      level: 'Comfortable' },
    ],
  },
  {
    category: 'ML & Data Science',
    items: [
      { name: 'NumPy',      level: 'Learning' },
      { name: 'Pandas',     level: 'Learning' },
      { name: 'Matplotlib', level: 'Learning' },
      { name: 'Seaborn',    level: 'Learning' },
    ],
  },
  {
    category: 'Tools & Concepts',
    items: [
      { name: 'Git & GitHub',                  level: 'Comfortable' },
      { name: 'REST APIs',                     level: 'Comfortable' },
      { name: 'Postman',                       level: 'Comfortable' },
      { name: 'LaTeX',                         level: 'Exploring'   },
      { name: 'LLM APIs / prompt engineering', level: 'Learning'    },
    ],
  },
];

// ── Projects ──────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'clearscope',
    title: 'ClearScope',
    subtitle: 'Source-Traced Scope Clarity',
    image: '/clearscope-preview.png',
    category: 'AI Engineering / Full Stack',
    summary:
      'Turns raw client messages into verbatim-verified scope items, vague-word flags, missing details, and client-ready briefs.',
    description:
      'Analyses raw client messages (emails, Slack notes, WhatsApp briefs, or mixed-language requests) and separates confirmed requirements, vague wording, and missing project details — tracing every finding back to the exact verbatim words that started it.',
    tags: ['React', 'Express', 'LLM Guardrails'],
    tech: ['React', 'Express', 'Groq / Gemini'],
    highlights: [
      'Enforces verbatim quote verification (source.slice(start, end) === quote) so unverified LLM claims are rejected before reaching the UI.',
      'Flags subjective terms ("modern", "clean", "fast", "soon"), checks 5 core project dimensions, and blocks illogical constraints like negative budgets or past dates.',
      'Supports multi-turn client reply re-scans that resolve open questions, track clarity improvements, and link every confirmed detail to its quoted source.',
      'Updates the Project Brief in real time with exports to copyable follow-up messages, Markdown, and PDF.',
    ],
    liveUrl: 'https://clearscope-eight.vercel.app',
    githubUrl: 'https://github.com/Rohit-Pandey10/clearscope',
    featured: true,
  },
  {
    id: 'clinch',
    title: 'Clinch',
    subtitle: 'On-Device PDF Workstation',
    image: '/clinch-preview.png',
    category: 'Systems / Offline-First PWA',
    summary:
      '21 PDF tools running 100% in browser RAM via WebAssembly and Web Workers — zero cloud uploads and offline-ready.',
    description:
      'A personal document toolkit modeled after the macOS desktop paradigm. All decompression, rasterization, OCR, AES-256 encryption, and format conversion executes locally in browser memory — documents never leave your device.',
    tags: ['React', 'TypeScript', 'WASM'],
    tech: ['React', 'TypeScript', 'WebAssembly', 'Web Workers', 'PWA'],
    highlights: [
      'Ships 21 PDF tools (merge, split, compress, convert, OCR, AES-256 protect) running entirely client-side with zero server cost or document telemetry.',
      'Offloads heavy processing to WebAssembly (qpdf.wasm) and Web Workers so the UI stays responsive on large PDFs.',
      'Built as an offline-first PWA targeting WCAG 2.1 AA accessibility, with automated CI checks and Playwright tests.',
      'Designed around a macOS-inspired desktop layout with Spotlight (⌘K) command access.',
    ],
    liveUrl: 'https://clinch-file.vercel.app/',
    githubUrl: 'https://github.com/Rohit-Pandey10/Clinch',
    featured: true,
  },
  {
    id: 'brandloom',
    title: 'BrandLoom',
    subtitle: 'AI Brand Strategy Studio',
    image: '/brandloom-preview.png',
    category: 'Full Stack / LLM Pipeline',
    summary:
      'Adaptive 7-question Socratic brand interviewer that synthesizes positioning, SVG logos, palettes, and design tokens.',
    description:
      'Replaces generic brand questionnaires with an adaptive Socratic interviewer and a 5-tab brand studio — generating strategy, SVG logo systems, contrast-checked palettes, messaging, and exportable CSS/JSON design tokens.',
    tags: ['MERN Stack', 'Tailwind CSS', 'Groq / Gemini'],
    tech: ['React', 'Node.js', 'MongoDB', 'Groq', 'Gemini'],
    highlights: [
      'Built a strategic refinement gate plus an adaptive 7-question Socratic discovery engine grounded in real commercial trade-offs.',
      'Architected a dual-LLM pipeline (Groq Llama 3.3 70B → 8B → Gemini 2.5 Flash failover) so generation survives rate limits and provider outages.',
      'Delivers a 5-tab brand studio: Strategy & SWOT, Visual Identity (SVG logos & mockups), Voice & Messaging, Website Simulator, and token/PDF exports.',
      'Includes an instant static sample monograph ("Blister & Beam") with zero API cost, plus optional Google OAuth 2.0 and MongoDB persistence.',
    ],
    liveUrl: 'https://brand-loom.vercel.app/',
    githubUrl: 'https://github.com/Rohit-Pandey10/BrandLoom',
    recognition: {
      label: 'Indexed in XERJ Corpus Hub',
      url: 'https://hub.xerj.org/contributors/Rohit-Pandey10',
      detail: 'Selected and indexed as a worked reference implementation with attribution.',
    },
    featured: true,
  },
  {
    id: 'jakeresume',
    title: 'JakeResume',
    subtitle: 'LaTeX Resume Platform',
    image: '/jakeresume-preview.png',
    category: 'Full Stack / Developer Tooling',
    summary:
      "Distraction-free Jake's Resume LaTeX builder with live PDF preview, Overleaf export, and optional Google sign-in sync.",
    description:
      "A full-stack resume builder that generates clean, single-column LaTeX in Jake's Resume format, so you never have to hand-edit LaTeX.",
    credit:
      "Based on the open-source Jake's Resume LaTeX template by Jake Gutierrez.",
    tags: ['MERN Stack', 'LaTeX', 'Google OAuth'],
    tech: ['React', 'Express', 'MongoDB', 'LaTeX', 'Google OAuth'],
    highlights: [
      'Edit details and see the LaTeX resume update live in the browser with undo/redo history and zero compile wait.',
      'Special characters (#, $, &, _, ^, \\) are escaped automatically so resumes do not break at compile time.',
      'Three export paths (server PDF compile, raw .tex download, or open directly in Overleaf) so one failure never blocks the user.',
      'Supports instant guest mode (localStorage), AI-extracted JSON import, and optional Google OAuth 2.0 cloud sync.',
    ],
    liveUrl: 'https://jake-resume-builder10.vercel.app/',
    githubUrl: 'https://github.com/Rohit-Pandey10/resume-builder',
    recognition: {
      label: 'Published on Agensi.io',
      url: 'https://www.agensi.io/skills/job-tailored-latex-resume',
      detail: 'Published as a reusable AI agent skill (job-tailored LaTeX resume generation).',
    },
    featured: true,
  },
];

// ── Secondary projects shown in the compact "More on GitHub" strip ────────
export const MORE_PROJECTS = [
  {
    id: 'turboc',
    title: 'Turbo C Web',
    tag: 'TypeScript · WASM',
    summary: 'Real Borland Turbo C++ 1.01 DOS IDE running in the browser via js-dos v8 with IndexedDB persistence.',
    liveUrl: 'https://turboc-three.vercel.app',
    githubUrl: 'https://github.com/Rohit-Pandey10/turboC',
  },
  {
    id: 'site-snap',
    title: 'SiteSnap',
    tag: 'Chrome MV3',
    summary: 'Extension to crawl same-origin routes, capture desktop & mobile screenshots, audit DOM/errors, and export ZIP.',
    liveUrl: null,
    githubUrl: 'https://github.com/Rohit-Pandey10/site-snap',
  },
];

// ── Education ──────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    institution: 'Dwarkadas J. Sanghvi College of Engineering',
    degree: 'B.Tech in Computer Engineering',
    years: '2025 – 2029',
    cgpa: '9.32',
    location: 'Mumbai, India',
  },
];
