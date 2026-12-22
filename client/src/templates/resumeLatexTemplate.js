function escapeLatex(value) {
  return String(value)
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([{}%$&#_^])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}');
}

function readMetric(stats, nestedKey, flatKeys, fallback) {
  const flatKeysArray = Array.isArray(flatKeys) ? flatKeys : [flatKeys];
  return stats?.[nestedKey] ?? flatKeysArray.map((key) => stats?.[key]).find((value) => value != null) ?? fallback;
}

function formatMilestoneSolved(stats, fallback) {
  const raw = readMetric(stats, 'totalSolved', ['problemsSolved', 'totalProblemsSolved'], fallback);
  const numeric = Number(raw);
  if (Number.isFinite(numeric) && numeric >= 0) {
    return `${Math.floor(numeric / 50) * 50}+`;
  }
  return raw;
}

/** Build the complete resume source using milestone-bucketed live CP stats. */
export function getResumeLatex(stats = {}) {
  const codeforces = stats.codeforces ?? stats;
  const codechef = stats.codechef ?? stats;
  const leetcode = stats.leetcode ?? stats;
  const values = {
    totalSolved: escapeLatex(formatMilestoneSolved(stats, '350+')),
    contestsCount: escapeLatex(readMetric(stats, 'totalContests', ['contests', 'contestsAttended'], '39')),
    codeforcesRating: escapeLatex(readMetric(codeforces, 'rating', 'codeforcesRating', '1109')),
    codeforcesMax: escapeLatex(readMetric(codeforces, 'maxRating', 'codeforcesMaxRating', '1199')),
    codechefRating: escapeLatex(readMetric(codechef, 'rating', 'codechefRating', '1406')),
    codechefMax: escapeLatex(readMetric(codechef, 'maxRating', 'codechefMaxRating', '1426')),
    leetcodeRating: escapeLatex(readMetric(leetcode, 'rating', ['leetcodeContestRating'], '1500')),
    codechefDsa: escapeLatex(readMetric(codechef, 'dsaRating', 'codechefDsaRating', '1508')),
  };

  const tex = `\\documentclass[10pt, letterpaper]{article}
\\usepackage[top=0.48in,bottom=0.48in,left=0.60in,right=0.60in]{geometry}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{titlesec}
\\usepackage[T1]{fontenc}
\\usepackage{lmodern}
\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0pt}
\\titleformat{\\section}{\\normalsize\\bfseries}{}{0pt}{}[\\vspace{-3pt}\\rule{\\textwidth}{0.45pt}]
\\titlespacing{\\section}{0pt}{6pt}{3pt}
\\setlist[itemize]{leftmargin=14pt,itemsep=1pt,topsep=1pt,parsep=0pt,partopsep=0pt}
\\renewcommand{\\labelitemi}{\\textbullet}

\\begin{document}
\\begin{center}
    {\\Large \\textbf{Rohit Pandey}} \\\\[2pt]
    Mumbai, India \\\\
    \\href{mailto:rohitpdev10@gmail.com}{rohitpdev10@gmail.com}
    \\enspace|\\enspace \\href{https://rohit-pandey10.vercel.app}{Portfolio}
    \\enspace|\\enspace \\href{https://github.com/Rohit-Pandey10}{GitHub}
    \\enspace|\\enspace \\href{https://www.linkedin.com/in/rohit-pandey-dev/}{LinkedIn}
\\end{center}

\\section{Profile}
Computer Engineering student interested in full-stack web development, backend systems, AI-assisted applications, and problem solving. Experienced with the MERN stack, REST APIs, MVC architecture, MongoDB, authentication, LaTeX generation, and LLM integrations. Actively strengthening Data Structures and Algorithms through competitive programming.

\\section{Education}
\\textbf{Dwarkadas J. Sanghvi College of Engineering} \\hfill Mumbai, India \\\\
Bachelor of Technology (B.Tech.) in Computer Engineering \\hfill 2025 -- 2029 \\\\
CGPA: 9.32

\\section{Projects}
\\textbf{ClearScope -- Source-Traced Scope Clarity Engine} \\hfill \\textit{React, Express, LLM Guardrails}\\
\\textbf{\\href{https://clearscope-eight.vercel.app}{Live Website}} \\enspace|\\enspace \\textbf{\\href{https://github.com/Rohit-Pandey10/clearscope}{GitHub}}
\\begin{itemize}
    \\item Built an AI scoping tool that converts raw client messages into verified requirements, vague-word flags, and missing project details.
    \\item Enforced verbatim quote verification (\\texttt{source.slice(start, end) === quote}) so unverified LLM claims are rejected before reaching the UI.
    \\item Added multi-turn reply re-scans with real-time Project Brief updates and exports to follow-up messages, Markdown, and PDF.
\\end{itemize}
\\textbf{Clinch -- On-Device PDF Workstation (PWA)} \\hfill \\textit{React, TypeScript, WebAssembly, Web Workers}\\
\\textbf{\\href{https://clinch-file.vercel.app/}{Live Website}} \\enspace|\\enspace \\textbf{\\href{https://github.com/Rohit-Pandey10/Clinch}{GitHub}}
\\begin{itemize}
    \\item Shipped 21 PDF tools (merge, split, compress, OCR, AES-256 protect) running 100\\% client-side in browser RAM with zero cloud uploads.
    \\item Offloaded heavy processing to WebAssembly (\\texttt{qpdf.wasm}) and Web Workers so the UI remains responsive on large documents.
    \\item Engineered as an offline-first PWA targeting WCAG 2.1 AA accessibility with automated CI checks and Playwright tests.
\\end{itemize}
\\textbf{BrandLoom -- AI Brand Strategy Studio} \\hfill \\textit{MERN Stack, Tailwind CSS, Groq / Gemini}\\
\\textbf{\\href{https://brand-loom.vercel.app}{Live Website}} \\enspace|\\enspace \\textbf{\\href{https://github.com/Rohit-Pandey10/BrandLoom}{GitHub}} \\enspace|\\enspace \\href{https://hub.xerj.org/contributors/Rohit-Pandey10}{XERJ Corpus Hub}
\\begin{itemize}
    \\item Built an adaptive 7-question Socratic brand interviewer and 5-tab studio generating positioning, SVG logos, palettes, and design tokens.
    \\item Architected a dual-LLM pipeline (Groq Llama 3.3 70B $\\rightarrow$ 8B $\\rightarrow$ Gemini 2.5 Flash failover) to survive rate limits and outages.
    \\item Selected and indexed as a worked reference implementation with attribution on XERJ Corpus Hub.
\\end{itemize}

\\section{Competitive Programming}
\\begin{itemize}
    \\item Solved \\textbf{${values.totalSolved} algorithmic problems} across LeetCode, CodeChef, Codeforces, and AtCoder, covering Data Structures, Algorithms, and competitive programming.
    \\item Participated in \\textbf{${values.contestsCount} coding contests} across multiple competitive programming platforms.
    \\item \\textbf{CodeChef: ${values.codechefRating}} (Max: ${values.codechefMax}) \\quad \\textbf{Codeforces: ${values.codeforcesRating}} (Max: ${values.codeforcesMax})
    \\item \\textbf{LeetCode: ${values.leetcodeRating}} \\quad \\textbf{CodeChef DSA: ${values.codechefDsa}} (Max: ${values.codechefDsa})
\\end{itemize}

\\section{Technical Skills}
\\textbf{Languages:} JavaScript, C++, C, Java, Python \\\\
\\textbf{Frontend:} HTML5, CSS3, Tailwind CSS, React.js, Vite \\\\
\\textbf{Backend:} Node.js, Express.js, REST APIs, MongoDB, MySQL \\\\
\\textbf{Tools:} Git, GitHub, Postman, VS Code, Antigravity \\\\
\\textbf{Data \\& ML (Learning):} NumPy, Pandas, Matplotlib, Seaborn
\\end{document}`;

  // Template literals turn each escaped pair into one backslash. Restore
  // LaTeX's double-backslash line breaks before returning the source.
  return tex.replace(/(?<!\\)\\\n/g, '\\\\\n');
}
