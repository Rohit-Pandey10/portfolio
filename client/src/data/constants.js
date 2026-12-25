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
// Featured 4 shown in the homepage 2×2 grid.
export const PROJECTS = [
  {
    id: 'clearscope',
    repo: 'clearscope',
    title: 'ClearScope',
    subtitle: 'Source-Traced Scope Clarity',
    image: '/clearscope-preview.png',
    category: 'AI Engineering / Full Stack',
    filterGroup: 'AI & Automation',
    status: 'Live',
    language: 'JavaScript',
    updated: '2026-12',
    summary:
      'Turns raw client messages into verbatim-verified scope items, vague-word flags, missing details, and client-ready briefs.',
    description:
      'Analyses raw client messages (emails, Slack notes, WhatsApp briefs, or mixed-language requests) and separates confirmed requirements, vague wording, and missing project details — tracing every finding back to the exact verbatim words that started it.',
    tags: ['React', 'Express', 'LLM Guardrails'],
    tech: ['React', 'Express', 'Vite', 'Groq / Gemini'],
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
    repo: 'Clinch',
    title: 'Clinch',
    subtitle: 'On-Device PDF Workstation',
    image: '/clinch-preview.png',
    category: 'Systems / Offline-First PWA',
    filterGroup: 'Systems & Tooling',
    status: 'Live',
    language: 'TypeScript',
    updated: '2026-12',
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
    repo: 'BrandLoom',
    title: 'BrandLoom',
    subtitle: 'AI Brand Strategy Studio',
    image: '/brandloom-preview.png',
    category: 'Full Stack / LLM Pipeline',
    filterGroup: 'AI & Automation',
    status: 'Live',
    language: 'JavaScript',
    updated: '2026-12',
    summary:
      'Adaptive 7-question Socratic brand interviewer that synthesizes positioning, SVG logos, palettes, and design tokens.',
    description:
      'Replaces generic brand questionnaires with an adaptive Socratic interviewer and a 5-tab brand studio — generating strategy, SVG logo systems, contrast-checked palettes, messaging, and exportable CSS/JSON design tokens.',
    tags: ['MERN Stack', 'Tailwind CSS', 'Groq / Gemini'],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Groq', 'Gemini'],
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
    repo: 'resume-builder',
    title: 'JakeResume',
    subtitle: 'LaTeX Resume Platform',
    image: '/jakeresume-preview.png',
    category: 'Full Stack / Developer Tooling',
    filterGroup: 'Full Stack',
    status: 'Live',
    language: 'JavaScript',
    updated: '2026-12',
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

// ── Additional GitHub projects shown on the /projects archive page ─────────
// Descriptions and highlights are pulled directly from each repo's README.
export const ARCHIVE_PROJECTS = [
  {
    id: 'turboc',
    repo: 'turboC',
    title: 'Turbo C Web',
    subtitle: 'Browser DOS IDE',
    image: '/turboc-preview.png',
    category: 'Systems / WebAssembly',
    filterGroup: 'Systems & Tooling',
    status: 'Live',
    language: 'TypeScript',
    updated: '2026-12',
    specLabel: 'js-dos v8 · wdosbox.wasm',
    specMark: 'TURBO C++',
    specMeta: '1.84 MB bundle · C:\\WORK IndexedDB',
    summary:
      'Borland Turbo C++ 1.01 running directly in the browser via js-dos v8 with C:\\WORK persistence in IndexedDB.',
    description:
      'A static web wrapper around the real Borland Turbo C++ 1.01 DOS IDE using js-dos v8 (wdosbox.wasm). No backend, database, or server-side compiler — students can write, compile, and run C, C++ 2.0, and BGI graphics programs straight from a browser tab.',
    tags: ['TypeScript', 'js-dos', 'WASM'],
    tech: ['TypeScript', 'Vite', 'js-dos v8', 'wdosbox.wasm', 'fflate', 'IndexedDB', 'Playwright'],
    highlights: [
      'Ships a trimmed 1.84 MB turbo-cpp-101.jsdos bundle with only BIN/, INCLUDE/, LIB/, BGI/, and preloaded C:\\WORK samples (HELLO.C, CONIO.C, GRAPHICS.C, ERRORS.C, CPP_DEMO.CPP).',
      'Preserves authentic IDE shortcuts (F1 help, F2 save, F3 open, F9 make, Ctrl+F9 run, Alt+F5 user screen) plus jump-to-line compile error navigation.',
      'Persists only C:\\WORK deltas in IndexedDB (excluding C:\\TC\\ and .SWP files) with caps of 256 KB/file, 100 files, and 10 MB total so broken IDE files self-repair on reload.',
      'Caps DOSBox at 16 MB RAM and cycles=max limit 60000 to cut idle CPU polling by ~64%, with auto-pause on hidden tabs and a 20s stall detector for runaway loops.',
    ],
    liveUrl: 'https://turboc-three.vercel.app',
    githubUrl: 'https://github.com/Rohit-Pandey10/turboC',
    featured: false,
  },
  {
    id: 'site-snap',
    repo: 'site-snap',
    title: 'SiteSnap',
    subtitle: 'Site Capture & Audit Extension',
    image: '/sitesnap-preview.png',
    category: 'Developer Tooling / Chrome MV3',
    filterGroup: 'Systems & Tooling',
    status: 'Extension',
    language: 'JavaScript',
    updated: '2026-12',
    specLabel: 'Manifest V3 · CDP',
    specMark: 'SITESNAP',
    specMeta: 'desktop + mobile PNG · site-text.md',
    summary:
      'Chrome MV3 extension that crawls same-origin routes, captures desktop and mobile screenshots, audits DOM errors, and exports a ZIP.',
    description:
      'Built for reviewing live web apps in one pass. SiteSnap opens a dedicated background window, crawls same-origin routes and sitemaps, expands scrollable inner containers so content is not clipped, captures full-page desktop and mobile PNGs, runs DOM/runtime checks, and bundles everything into one downloadable ZIP.',
    tags: ['Chrome MV3', 'CDP', 'JavaScript'],
    tech: ['JavaScript (ES Modules)', 'Manifest V3', 'Service Worker', 'Offscreen Document', 'Chrome Debugger (CDP)', 'node --test'],
    highlights: [
      'Generates stitched contact sheets (2×2 at 960px tile width for desktop, 4-column at 420px for mobile) alongside full-page PNG captures in pages/.',
      'Writes site-text.md with a route index, overflow/broken-image/unlabeled-button/console/network audit table, and deduplicated shared navigation text.',
      'Includes manifest-capture.json with structured route, semantic heading/input, skipped-route, and error telemetry.',
      'Supports optional incognito crawling and email/token redaction in exported text before sharing a capture ZIP.',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Rohit-Pandey10/site-snap',
    featured: false,
  },
  {
    id: 'form-filler',
    repo: 'form-filler',
    title: 'Form Filler',
    subtitle: 'Bulk Google Form Runner',
    image: '/form-filler-preview.png',
    category: 'Automation / Full Stack',
    filterGroup: 'AI & Automation',
    status: 'Live',
    language: 'JavaScript',
    updated: '2026-12',
    specLabel: 'Playwright · Groq · SSE',
    specMark: 'FORM FILLER',
    specMeta: '1–50 batch runs · live SSE stream',
    summary:
      'Express, Playwright, and Groq tool that reads Google Form fields, generates distinct persona responses, and streams batch submissions.',
    description:
      'Takes a Google Form URL and batch size (1 to 50), inspects questions and required rules via headless Chromium, generates distinct answers per run with Groq, fills fields with human-paced delays across isolated browser contexts, and verifies each submission confirmation screen.',
    tags: ['Playwright', 'Express', 'Groq'],
    tech: ['Node.js', 'Express', 'Playwright Chromium', 'groq-sdk', 'SSE', 'Tailwind CSS'],
    highlights: [
      'Extracts questions, choices, descriptions, and required constraints directly from the target form using Playwright Chromium.',
      'Rotates dynamic persona seeds (engineer, junior dev, tech lead, minimalist) at temperature 0.85–0.95 using llama-3.1-8b-instant with backoff retry and 70B fallback.',
      'Runs each iteration in an isolated BrowserContext with cookie wiping, 30–90ms typing jitter, and 3–7s pauses between submissions.',
      'Streams live progress over Server-Sent Events (EventSource), supports bring-your-own Groq key or offline mock mode, and captures confirmation screenshots.',
    ],
    liveUrl: 'https://form-filler-rohit.vercel.app',
    githubUrl: 'https://github.com/Rohit-Pandey10/form-filler',
    featured: false,
  },
  {
    id: 'portfolio',
    repo: 'portfolio',
    title: 'Portfolio',
    subtitle: 'Live CP Telemetry Hub',
    image: '/portfolio-preview.png',
    category: 'Full Stack / Personal Site',
    filterGroup: 'Full Stack',
    status: 'Live',
    language: 'JavaScript',
    updated: '2026-12',
    summary:
      'This site — React 19, Vite, and Express 5 with a 4-tier CP stats pipeline and milestone-cached LaTeX resume compilation.',
    description:
      'A dark-editorial developer portfolio backed by an Express 5 microservice and MongoDB cache. Continuously syncs Codeforces, LeetCode, CodeChef, and AtCoder telemetry through a fault-tolerant fallback chain and caches compiled LaTeX resumes every 50 solved problems.',
    tags: ['React 19', 'Express 5', 'MongoDB'],
    tech: ['React 19', 'Vite 8', 'Tailwind CSS v4', 'Express 5', 'Mongoose', 'Axios', 'Cheerio'],
    highlights: [
      'Runs a 4-tier CP stats chain: fresh MongoDB cache (15 min TTL), live platform APIs/scrapers, stale cache, and static baseline fallback.',
      'Merges LeetCode GraphQL submissions and Codeforces timestamps into a unified daily activity heatmap and aggregates contest counts across 4 platforms.',
      'Compiles the hosted LaTeX resume via ytotech with latexonline backup, caching the PDF in memory and MongoDB per 50-question milestone.',
      'Deployed as a unified Vercel monorepo serving the SPA and serverless Express API from one origin.',
    ],
    liveUrl: 'https://rohit-pandey10.vercel.app',
    githubUrl: 'https://github.com/Rohit-Pandey10/portfolio',
    featured: false,
  },
];

// Full curated catalog (featured first, then archive).
export const ALL_PROJECTS = [...PROJECTS, ...ARCHIVE_PROJECTS];

// Repos intentionally hidden when auto-syncing extra public repos from GitHub.
export const HIDDEN_GITHUB_REPOS = new Set([
  'rohit-pandey10',                // profile README repo
  'vorssaint-utils',               // pure upstream fork
  'dioptra',                       // pure upstream fork
  'waltersafed_maharashtra_round', // excluded from portfolio
  'lp_unicode',                    // excluded from portfolio
  'clg-eventmanagement',           // excluded from portfolio
]);

// ── Legacy alias kept for reference ────────────────────────────────────────
export const MORE_PROJECTS = ARCHIVE_PROJECTS.slice(0, 2).map((p) => ({
  id: p.id,
  title: p.title,
  tag: p.tags.slice(0, 2).join(' · '),
  summary: p.summary,
  liveUrl: p.liveUrl,
  githubUrl: p.githubUrl,
}));

// ── Education ──────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    institution: 'Dwarkadas J. Sanghvi College of Engineering',
    degree: 'B.Tech in Computer Engineering',
    years: '2025 – 2029',
    cgpa: '9.32',
    location: 'Mumbai, India',
    previous: 'Class X (ICSE) · 97%',
  },
];
