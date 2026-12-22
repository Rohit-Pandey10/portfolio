import { getResumeLatex } from '../templates/resumeLatexTemplate';
import { PROJECTS } from '../data/constants';

const FALLBACK_URL = `${import.meta.env.BASE_URL}resume.pdf`;

// Bump template version or edit PROJECTS to invalidate the cached PDF immediately.
const PROJECTS_KEY = `v2|${PROJECTS.map((p) => `${p.id}:${p.title}`).join('|')}`;

function extractTotalSolved(stats = {}) {
  const raw = stats.totalSolved ?? stats.problemsSolved ?? stats.totalProblemsSolved ?? 0;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}

function downloadBlob(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rohit_Pandey_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadFallback() {
  const link = document.createElement('a');
  link.href = FALLBACK_URL;
  link.download = 'Rohit_Pandey_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/** Fetch the milestone-cached resume PDF, recompiling only on a new 50-question milestone or project change. */
export async function downloadDynamicResume(stats = {}) {
  try {
    const totalSolved = extractTotalSolved(stats);
    const milestone = Math.floor(totalSolved / 50) * 50;
    const tex = getResumeLatex(stats);
    console.info('[Resume] Requesting milestone resume:', JSON.stringify({
      totalSolved,
      milestone,
      projectsKey: PROJECTS_KEY,
    }));

    const response = await fetch('/api/compile-latex', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tex, totalSolved, projectsKey: PROJECTS_KEY }),
    });

    const contentType = response.headers.get('content-type') || '';
    const cacheStatus = response.headers.get('x-resume-cache') || 'unknown';
    console.info('[Resume] Response:', JSON.stringify({
      status: response.status,
      contentType,
      cacheStatus,
      milestone: response.headers.get('x-resume-milestone'),
      ok: response.ok,
    }));

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`LaTeX compilation failed with status ${response.status}: ${detail.slice(0, 300)}`);
    }

    downloadBlob(await response.blob());
  } catch (error) {
    console.error('[Resume] LaTeX compilation failed; downloading the static fallback /resume.pdf.', error);
    downloadFallback();
  }
}
