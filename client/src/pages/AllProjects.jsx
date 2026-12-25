/**
 * AllProjects.jsx — Dedicated /projects archive page.
 * Renders all curated + live-synced GitHub projects in the same 2-column
 * card layout as the homepage, with category filters, search, sorting,
 * deep-linkable expanded modals (/projects/:id), and Prev/Next browsing.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { ALL_PROJECTS, LINKS } from '../data/constants';
import { fetchGitHubRepos, mergeWithGitHubRepos } from '../utils/githubProjects';
import '../styles/projects.css';

const FILTER_ORDER = [
  'All',
  'Featured',
  'AI & Automation',
  'Systems & Tooling',
  'Full Stack',
  'Backend & Web3',
  'Other',
];

function getTimestamp(project) {
  const raw = project.pushedAt || project.updated;
  if (!raw) return 0;
  const parsed = Date.parse(raw.length === 7 ? `${raw}-01T00:00:00Z` : raw);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function AllProjects({ selectedProjectId = null, onNavigate }) {
  const [projects, setProjects] = useState(ALL_PROJECTS);
  const [syncState, setSyncState] = useState('syncing'); // 'syncing' | 'live' | 'fallback'
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const searchInputRef = useRef(null);
  const lastTriggerRef = useRef(null);

  // Best-effort live enrichment from public GitHub API (cached in sessionStorage).
  useEffect(() => {
    let cancelled = false;
    fetchGitHubRepos()
      .then((repos) => {
        if (cancelled) return;
        setProjects(mergeWithGitHubRepos(repos));
        setSyncState('live');
      })
      .catch(() => {
        if (cancelled) return;
        setSyncState('fallback');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Update document title while on the archive page.
  useEffect(() => {
    const active = selectedProjectId
      ? projects.find((p) => p.id === selectedProjectId)
      : null;
    document.title = active
      ? `${active.title} — Projects — Rohit Pandey`
      : 'All Projects — Rohit Pandey';
    return () => {
      document.title = 'Rohit Pandey';
    };
  }, [projects, selectedProjectId]);

  // Press "/" outside an input to jump to search.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== '/' || selectedProjectId) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectId]);

  // Compute filter pills with counts, hiding empty groups.
  const filterCounts = useMemo(() => {
    const counts = { All: projects.length, Featured: 0 };
    for (const p of projects) {
      if (p.featured) counts.Featured += 1;
      const group = p.filterGroup || 'Other';
      counts[group] = (counts[group] || 0) + 1;
    }
    return counts;
  }, [projects]);

  const availableFilters = useMemo(
    () => FILTER_ORDER.filter((f) => f === 'All' || (filterCounts[f] || 0) > 0),
    [filterCounts]
  );

  // Filtered + sorted projects list.
  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = projects.filter((p) => {
      if (activeFilter === 'Featured' && !p.featured) return false;
      if (
        activeFilter !== 'All' &&
        activeFilter !== 'Featured' &&
        (p.filterGroup || 'Other') !== activeFilter
      ) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        p.title,
        p.subtitle,
        p.category,
        p.summary,
        p.description,
        p.repo,
        p.language,
        ...(p.tags || []),
        ...(p.tech || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (sortBy === 'updated') {
      sorted.sort((a, b) => getTimestamp(b) - getTimestamp(a));
    } else if (sortBy === 'stars') {
      sorted.sort(
        (a, b) =>
          (b.stars || 0) - (a.stars || 0) ||
          (b.forks || 0) - (a.forks || 0) ||
          Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      );
    }
    // 'featured' preserves curated order (featured 4 matching homepage, then archive, then extra GitHub repos).
    return sorted;
  }, [projects, activeFilter, query, sortBy]);

  // Resolve currently open modal project.
  const activeProject = useMemo(() => {
    if (!selectedProjectId) return null;
    return projects.find((p) => p.id === selectedProjectId) || null;
  }, [projects, selectedProjectId]);

  const browseList =
    activeProject && visibleProjects.some((p) => p.id === activeProject.id)
      ? visibleProjects
      : projects;

  const activeIndex = activeProject
    ? browseList.findIndex((p) => p.id === activeProject.id)
    : -1;

  const openProject = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    onNavigate(`/projects/${project.id}`, { replace: false, preserveScroll: true });
  };

  const closeProject = () => {
    onNavigate('/projects', { replace: true, preserveScroll: true });
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const goPrev =
    activeIndex > 0
      ? () => onNavigate(`/projects/${browseList[activeIndex - 1].id}`, { replace: true, preserveScroll: true })
      : null;

  const goNext =
    activeIndex >= 0 && activeIndex < browseList.length - 1
      ? () => onNavigate(`/projects/${browseList[activeIndex + 1].id}`, { replace: true, preserveScroll: true })
      : null;

  const resetFilters = () => {
    setActiveFilter('All');
    setQuery('');
    setSortBy('featured');
  };

  const handleBackHome = (e) => {
    e.preventDefault();
    onNavigate('/#projects');
  };

  const syncLabel =
    syncState === 'live'
      ? `Synced with GitHub · ${projects.length} repos`
      : syncState === 'syncing'
        ? `Checking GitHub · ${projects.length} listed`
        : `${projects.length} curated repos`;

  return (
    <>
      <Navbar route="/projects" onNavigate={onNavigate} />
      <main id="main-content" className="archive-page section">
        <div className="container">
          <a
            href="/#projects"
            className="archive-back font-mono"
            onClick={handleBackHome}
          >
            <span aria-hidden="true">←</span>
            <span>Back to portfolio</span>
          </a>

          <header className="archive-hero">
            <div className="archive-hero-copy">
              <p className="section-label">Projects Archive</p>
              <h1
                className="headline-display"
                style={{
                  fontSize: 'clamp(2.4rem, 6vw, 4.4rem)',
                  color: 'var(--color-blush)',
                  lineHeight: 0.98,
                }}
              >
                ALL PROJECTS
              </h1>
              <p className="archive-lead font-body">
                Every public build from my GitHub — web apps, browser tooling,
                backend APIs, and hackathon work. Click any card for the full
                writeup and technical notes.
              </p>
            </div>

            <div className="archive-sync-pill font-mono" aria-live="polite">
              <span className="archive-sync-dot" data-state={syncState} aria-hidden="true" />
              <span>{syncLabel}</span>
            </div>
          </header>

          <section className="archive-controls" aria-label="Filter and search projects">
            <div className="archive-controls-row">
              <div className="archive-filters" role="group" aria-label="Filter by category">
                {availableFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className="archive-filter-btn font-ui"
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    <span>{filter}</span>
                    <span className="archive-filter-count font-mono">
                      {filterCounts[filter] || 0}
                    </span>
                  </button>
                ))}
              </div>

              <div className="archive-tools">
                <div className="archive-search-wrap">
                  <input
                    ref={searchInputRef}
                    type="search"
                    className="archive-search font-ui"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or stack..."
                    aria-label="Search projects by name or stack"
                  />
                  {query && (
                    <button
                      type="button"
                      className="archive-search-clear font-mono"
                      onClick={() => {
                        setQuery('');
                        searchInputRef.current?.focus();
                      }}
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <select
                  className="archive-sort font-mono"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort projects"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="updated">Sort: Recently updated</option>
                  <option value="stars">Sort: Most starred</option>
                </select>
              </div>
            </div>

            <div className="archive-controls-row">
              <span className="archive-result-meta font-mono">
                Showing {visibleProjects.length} of {projects.length} projects
              </span>
              <a
                href={`${LINKS.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="proj-view-more-gh font-mono"
              >
                github.com/Rohit-Pandey10 ↗
              </a>
            </div>
          </section>

          {visibleProjects.length > 0 ? (
            <div className="proj-grid">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpenDetails={openProject}
                  animate={false}
                />
              ))}
            </div>
          ) : (
            <div className="archive-empty" role="status">
              <p className="archive-empty-title font-ui">No matching projects</p>
              <p className="archive-empty-sub font-body">
                Try another stack keyword or switch back to all categories.
              </p>
              <button
                type="button"
                className="btn btn-secondary proj-btn"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer onNavigate={onNavigate} />

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={closeProject}
          onPrev={goPrev}
          onNext={goNext}
          positionLabel={
            activeIndex >= 0 ? `${activeIndex + 1} / ${browseList.length}` : undefined
          }
          shareUrl={`${window.location.origin}/projects/${activeProject.id}`}
        />
      )}
    </>
  );
}
