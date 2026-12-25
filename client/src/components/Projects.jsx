/**
 * Projects.jsx — Featured 2×2 project showcase with case-study modal
 *                and a "View more projects" button linking to /projects.
 */

import { useRef, useState } from 'react';
import { ALL_PROJECTS, ARCHIVE_PROJECTS, LINKS, PROJECTS } from '../data/constants';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import '../styles/projects.css';

export default function Projects({ onNavigate }) {
  const [activeProject, setActiveProject] = useState(null);
  const lastTriggerRef = useRef(null);

  const openDetails = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActiveProject(project);
  };

  const closeDetails = () => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleViewMore = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/projects');
  };

  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <p className="section-label reveal" style={{ marginBottom: '1rem' }}>
          Projects
        </p>

        <div className="proj-header-row">
          <h2
            className="headline-display reveal"
            style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
              color: 'var(--color-blush)',
              lineHeight: 1,
              animationDelay: '0.04s',
            }}
          >
            SELECT WORK
          </h2>
          <p
            className="font-ui reveal"
            style={{
              fontSize: '0.84rem',
              color: 'var(--color-muted)',
              animationDelay: '0.08s',
            }}
          >
            Click any card for architecture details.
          </p>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenDetails={openDetails}
            />
          ))}
        </div>

        {/* View more projects bar -> opens dedicated /projects page */}
        <div className="proj-view-more-bar reveal">
          <div className="proj-view-more-copy">
            <span className="proj-view-more-title font-ui">
              {ARCHIVE_PROJECTS.length} more projects on GitHub
            </span>
            <span className="proj-view-more-sub font-body">
              Browser tooling, WebAssembly demos, backend APIs, and hackathon builds.
            </span>
          </div>

          <div className="proj-view-more-actions">
            <a
              href={`${LINKS.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-view-more-gh font-mono"
            >
              GitHub ↗
            </a>
            <a
              href="/projects"
              onClick={handleViewMore}
              className="btn btn-primary proj-btn"
              id="projects-view-more-btn"
            >
              <span>View all {ALL_PROJECTS.length} projects</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={closeDetails} />
      )}
    </section>
  );
}
