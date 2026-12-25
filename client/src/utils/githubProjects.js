/**
 * githubProjects.js — Merges curated project data with live public GitHub metadata.
 * Caches responses in sessionStorage (15 min TTL) to keep navigation fast and avoid rate limits.
 * Any new non-fork, non-hidden public repo appears automatically on /projects.
 */

import { ALL_PROJECTS, HIDDEN_GITHUB_REPOS } from '../data/constants';

const GITHUB_REPOS_URL =
  'https://api.github.com/users/Rohit-Pandey10/repos?per_page=100&sort=updated';
const CACHE_KEY = 'rp_github_repos_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

function normalizeUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatRepoTitle(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function mapRepoToProject(repo) {
  const topics = Array.isArray(repo.topics) ? repo.topics : [];
  const tags = [
    ...(repo.language ? [repo.language] : []),
    ...topics.slice(0, 3),
  ];
  const uniqueTags = [...new Set(tags)];
  const liveUrl = normalizeUrl(repo.homepage);

  return {
    id: repo.name.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
    repo: repo.name,
    title: formatRepoTitle(repo.name),
    subtitle: repo.language || 'GitHub Repository',
    category: 'GitHub Repository',
    filterGroup: 'Other',
    status: liveUrl ? 'Live' : 'Repository',
    language: repo.language || 'Code',
    updated: repo.pushed_at || repo.updated_at,
    pushedAt: repo.pushed_at || repo.updated_at,
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    specLabel: repo.language ? `${repo.language} · GitHub` : 'Public Repository',
    specMark: repo.name.replace(/[-_]+/g, ' ').toUpperCase(),
    specMeta: `github.com/Rohit-Pandey10/${repo.name}`,
    summary:
      repo.description ||
      'Public repository on GitHub. Open the repo for source files and setup instructions.',
    description:
      repo.description ||
      'Public repository synced directly from GitHub. View the source repository for code structure, commits, and documentation.',
    tags: uniqueTags.slice(0, 4),
    tech: uniqueTags,
    highlights: [],
    liveUrl,
    githubUrl: repo.html_url,
    featured: false,
    fromGitHubOnly: true,
  };
}

export function mergeWithGitHubRepos(repos) {
  if (!Array.isArray(repos)) return ALL_PROJECTS;

  const repoByName = new Map();
  for (const r of repos) {
    if (r?.name) repoByName.set(r.name.toLowerCase(), r);
  }

  const matchedKeys = new Set();

  const enrichedCurated = ALL_PROJECTS.map((project) => {
    const key = (project.repo || project.id).toLowerCase();
    const gh = repoByName.get(key);
    if (!gh) return project;
    matchedKeys.add(key);

    return {
      ...project,
      stars: gh.stargazers_count ?? project.stars ?? 0,
      forks: gh.forks_count ?? project.forks ?? 0,
      pushedAt: gh.pushed_at || gh.updated_at || project.updated,
      language: project.language || gh.language,
      githubUrl: project.githubUrl || gh.html_url,
      liveUrl: project.liveUrl || normalizeUrl(gh.homepage),
    };
  });

  const extraRepos = repos
    .filter((repo) => {
      if (!repo?.name) return false;
      const key = repo.name.toLowerCase();
      if (matchedKeys.has(key)) return false;
      if (HIDDEN_GITHUB_REPOS.has(key)) return false;
      if (repo.fork || repo.archived) return false;
      return true;
    })
    .map(mapRepoToProject);

  return [...enrichedCurated, ...extraRepos];
}

function readCache() {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // ignore quota / privacy errors
  }
}

export async function fetchGitHubRepos() {
  const cached = readCache();
  if (cached) return cached;

  const response = await fetch(GITHUB_REPOS_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected GitHub API payload');
  }
  writeCache(data);
  return data;
}
