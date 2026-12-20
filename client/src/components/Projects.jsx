/**
 * Projects.jsx — Compact 2x2 project showcase with case-study modal
 *                and a single-row "More on GitHub" strip.
 */

import { useEffect, useRef, useState } from 'react';
import { LINKS, MORE_PROJECTS, PROJECTS } from '../data/constants';

function formatDomain(url) {
  if (!url) return '';
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

// ── Reusable slim browser frame ─────────────────────────────────────────────
function BrowserPreview({ image, title, liveUrl, compact = false }) {
  const domain = formatDomain(liveUrl);

  return (
    <div className="proj-browser" data-compact={compact ? 'true' : 'false'}>
      <div className="proj-browser-bar" aria-hidden="true">
        <div className="proj-dots">
          <span style={{ backgroundColor: '#FF5F57' }} />
          <span style={{ backgroundColor: '#FEBC2E' }} />
          <span style={{ backgroundColor: '#28C840' }} />
        </div>
        {domain && (
          <div className="proj-url-pill font-mono">
            <span className="proj-lock">●</span>
            <span>{domain}</span>
          </div>
        )}
      </div>
      <div className="proj-img-wrap">
        <img
          src={image}
          alt={`${title} preview`}
          loading="lazy"
          className="proj-img"
        />
      </div>
    </div>
  );
}

// ── Compact grid card ───────────────────────────────────────────────────────
function ProjectCard({ project, index, onOpenDetails }) {
  const tags = (project.tags || project.tech || []).slice(0, 3);
  const liveUrl = project.liveUrl || project.liveLink;
  const githubUrl = project.githubUrl || project.githubLink;

  return (
    <article
      className="proj-card reveal"
      aria-label={`Project: ${project.title}`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <button
        type="button"
        className="proj-preview-trigger"
        onClick={(e) => onOpenDetails(project, e.currentTarget)}
        aria-label={`View case study for ${project.title}`}
      >
        <BrowserPreview
          image={project.image}
          title={project.title}
          liveUrl={liveUrl}
          compact
        />
      </button>

      <div className="proj-card-body">
        <div className="proj-card-head">
          <span className="proj-category font-ui">{project.category}</span>
          {project.subtitle && (
            <span className="proj-subtitle font-mono">{project.subtitle}</span>
          )}
        </div>

        <h3 className="proj-title headline-display">{project.title}</h3>

        <p className="proj-summary font-body">
          {project.summary || project.description}
        </p>

        <div className="proj-tags">
          {tags.map((t) => (
            <span key={t} className="proj-tag font-mono">
              {t}
            </span>
          ))}
        </div>

        {project.recognition && (
          <a
            href={project.recognition.url}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-recognition font-mono"
            title={project.recognition.detail || project.recognition.label}
          >
            <span className="proj-recognition-dot" aria-hidden="true" />
            <span>{project.recognition.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        <div className="proj-actions">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary proj-btn"
              id={`project-${project.id}-live`}
            >
              <span>Live</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary proj-btn"
              id={`project-${project.id}-github`}
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          <button
            type="button"
            className="proj-details-link font-ui"
            id={`project-${project.id}-details`}
            onClick={(e) => onOpenDetails(project, e.currentTarget)}
          >
            <span>Details</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}

// ── Accessible Case-Study Modal ─────────────────────────────────────────────
function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const tags = project.tech || project.tags || [];
  const highlights = project.highlights || project.bullets || [];
  const liveUrl = project.liveUrl || project.liveLink;
  const githubUrl = project.githubUrl || project.githubLink;

  return (
    <div
      className="proj-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proj-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="proj-modal">
        <div className="proj-modal-top">
          <div style={{ minWidth: 0 }}>
            <p className="proj-category font-ui" style={{ marginBottom: '0.25rem' }}>
              {project.category}
            </p>
            <h3
              id="proj-modal-title"
              className="headline-display"
              style={{
                fontSize: 'clamp(1.5rem, 3.2vw, 2.25rem)',
                color: 'var(--color-lavender)',
                lineHeight: 1.08,
              }}
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="proj-modal-close font-mono"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <div className="proj-modal-content">
          {project.image && (
            <BrowserPreview
              image={project.image}
              title={project.title}
              liveUrl={liveUrl}
            />
          )}

          <p className="font-body proj-modal-desc">{project.description}</p>

          {project.credit && (
            <p className="font-ui proj-modal-credit">{project.credit}</p>
          )}

          <div className="proj-tags">
            {tags.map((t) => (
              <span key={t} className="proj-tag font-mono">
                {t}
              </span>
            ))}
          </div>

          {project.recognition && (
            <a
              href={project.recognition.url}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-recognition proj-recognition-modal font-mono"
            >
              <span className="proj-recognition-dot" aria-hidden="true" />
              <span>
                {project.recognition.label}
                {project.recognition.detail ? ` — ${project.recognition.detail}` : ''}
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          {highlights.length > 0 && (
            <ul role="list" className="proj-modal-list">
              {highlights.map((bullet, idx) => (
                <li key={idx} className="font-body proj-modal-item">
                  <span aria-hidden="true" className="proj-modal-arrow font-mono">
                    →
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="proj-modal-actions">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.35rem' }}
              >
                <span>Live App</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.35rem' }}
              >
                <span>GitHub Repo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Section ─────────────────────────────────────────────────────────────────
export default function Projects() {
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

  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <style>{`
          .proj-header-row {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 1rem;
            flex-wrap: wrap;
            margin-bottom: 2rem;
          }

          .proj-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          @media (min-width: 820px) {
            .proj-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 1.35rem;
            }
          }

          .proj-card {
            background-color: var(--color-charcoal);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-card);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            min-width: 0;
            transition: border-color 0.2s ease, transform 0.2s ease;
          }
          .proj-card:hover {
            border-color: rgba(217, 207, 242, 0.35);
            transform: translateY(-2px);
          }

          .proj-preview-trigger {
            display: block;
            width: 100%;
            padding: 0;
            border: 0;
            background: #0D0C0B;
            cursor: pointer;
            text-align: left;
            border-bottom: 1px solid var(--color-border);
          }
          .proj-preview-trigger:focus-visible {
            outline: 2px solid var(--color-lavender);
            outline-offset: -2px;
          }

          .proj-browser {
            background-color: #0D0C0B;
            width: 100%;
            overflow: hidden;
          }
          .proj-browser[data-compact="false"] {
            border: 1px solid var(--color-border);
            border-radius: var(--radius-card);
            flex-shrink: 0;
          }
          .proj-browser-bar {
            background-color: rgba(28, 26, 24, 0.95);
            border-bottom: 1px solid var(--color-border);
            padding: 0.45rem 0.8rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
          }
          .proj-dots {
            display: flex;
            align-items: center;
            gap: 0.38rem;
            flex-shrink: 0;
          }
          .proj-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            display: inline-block;
          }
          .proj-url-pill {
            background-color: rgba(0, 0, 0, 0.32);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-pill);
            padding: 0.14rem 0.65rem;
            font-size: 0.64rem;
            color: var(--color-muted);
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            min-width: 0;
            max-width: 100%;
          }
          .proj-url-pill > span:last-child {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .proj-lock {
            color: var(--color-mint);
            font-size: 0.5rem;
            flex-shrink: 0;
          }
          .proj-img-wrap {
            position: relative;
            aspect-ratio: 16 / 9;
            overflow: hidden;
            background-color: #0a0a0c;
          }
          .proj-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            display: block;
            transition: transform 0.3s ease;
          }
          .proj-preview-trigger:hover .proj-img {
            transform: scale(1.03);
          }

          .proj-card-body {
            padding: 1.25rem 1.35rem 1.3rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            flex: 1;
            min-width: 0;
          }
          .proj-card-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            flex-wrap: wrap;
          }
          .proj-category {
            font-size: 0.68rem;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: var(--color-secondary);
            font-weight: 600;
          }
          .proj-subtitle {
            font-size: 0.66rem;
            color: var(--color-secondary);
          }
          .proj-title {
            font-size: clamp(1.3rem, 2.2vw, 1.6rem);
            color: var(--color-lavender);
            line-height: 1.08;
          }
          .proj-summary {
            font-size: 0.88rem;
            color: var(--color-secondary);
            line-height: 1.55;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .proj-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.38rem;
          }
          .proj-tag {
            font-size: 0.65rem;
            color: var(--color-mint);
            background-color: rgba(191, 239, 212, 0.09);
            border: 1px solid rgba(191, 239, 212, 0.2);
            border-radius: var(--radius-pill);
            padding: 0.16rem 0.55rem;
          }
          .proj-recognition {
            display: inline-flex;
            align-items: center;
            gap: 0.42rem;
            align-self: flex-start;
            max-width: 100%;
            font-size: 0.68rem;
            color: var(--color-blush);
            background-color: rgba(246, 201, 214, 0.08);
            border: 1px solid rgba(246, 201, 214, 0.28);
            border-radius: var(--radius-pill);
            padding: 0.22rem 0.65rem;
            text-decoration: none;
            transition: border-color 0.18s ease, background-color 0.18s ease;
          }
          .proj-recognition:hover {
            border-color: rgba(246, 201, 214, 0.55);
            background-color: rgba(246, 201, 214, 0.14);
          }
          .proj-recognition:focus-visible {
            outline: 2px solid var(--color-blush);
            outline-offset: 2px;
          }
          .proj-recognition-dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background-color: var(--color-blush);
            flex-shrink: 0;
          }
          .proj-recognition-modal {
            border-radius: 10px;
            padding: 0.45rem 0.75rem;
            line-height: 1.45;
          }
          .proj-actions {
            margin-top: auto;
            padding-top: 0.45rem;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.55rem;
          }
          .proj-btn {
            font-size: 0.78rem !important;
            padding: 0.42rem 0.9rem !important;
          }
          .proj-details-link {
            margin-left: auto;
            background: transparent;
            border: 0;
            color: var(--color-text);
            font-size: 0.8rem;
            font-weight: 600;
            padding: 0.35rem 0.25rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
            transition: color 0.18s ease, transform 0.18s ease;
          }
          .proj-details-link:hover {
            color: var(--color-blush);
            transform: translateX(2px);
          }
          .proj-details-link:focus-visible {
            outline: 2px solid var(--color-lavender);
            outline-offset: 2px;
            border-radius: 4px;
          }

          /* More on GitHub strip */
          .proj-more {
            margin-top: 1.5rem;
            background-color: var(--color-charcoal);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-card);
            padding: 1.1rem 1.35rem;
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
          }
          .proj-more-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.75rem;
            flex-wrap: wrap;
          }
          .proj-more-label {
            font-size: 0.7rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--color-secondary);
            font-weight: 600;
          }
          .proj-more-all {
            font-size: 0.76rem;
            color: var(--color-lavender);
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
          }
          .proj-more-all:hover {
            text-decoration: underline;
          }
          .proj-more-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 0.85rem;
          }
          @media (min-width: 720px) {
            .proj-more-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 1.1rem;
            }
          }
          .proj-more-item {
            border-top: 1px solid var(--color-border);
            padding-top: 0.8rem;
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            min-width: 0;
          }
          .proj-more-item-top {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 0.5rem;
            flex-wrap: wrap;
          }
          .proj-more-title {
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--color-text);
          }
          .proj-more-tag {
            font-size: 0.64rem;
            color: var(--color-mint);
          }
          .proj-more-summary {
            font-size: 0.82rem;
            color: var(--color-secondary);
            line-height: 1.5;
          }
          .proj-more-links {
            display: flex;
            gap: 0.9rem;
            margin-top: 0.15rem;
            flex-wrap: wrap;
          }
          .proj-more-links a {
            font-size: 0.74rem;
            color: var(--color-lavender);
            text-decoration: none;
          }
          .proj-more-links a:hover {
            text-decoration: underline;
          }

          /* Case-study modal */
          .proj-modal-backdrop {
            position: fixed;
            inset: 0;
            z-index: 1000;
            background: rgba(10, 8, 8, 0.82);
            backdrop-filter: blur(6px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
            animation: projFadeIn 0.18s ease-out;
          }
          .proj-modal {
            width: 100%;
            max-width: 720px;
            max-height: calc(100vh - 2rem);
            background-color: var(--color-charcoal);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-card);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.65);
            animation: projPopIn 0.2s ease-out;
          }
          .proj-modal-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
            padding: 1.25rem 1.4rem;
            border-bottom: 1px solid var(--color-border);
          }
          .proj-modal-close {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: 1px solid var(--color-border);
            background: rgba(0, 0, 0, 0.25);
            color: var(--color-text);
            cursor: pointer;
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            transition: border-color 0.15s ease, color 0.15s ease;
          }
          .proj-modal-close:hover {
            border-color: var(--color-blush);
            color: var(--color-blush);
          }
          .proj-modal-close:focus-visible {
            outline: 2px solid var(--color-lavender);
            outline-offset: 2px;
          }
          .proj-modal-content {
            padding: 1.25rem 1.4rem 1.5rem;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .proj-modal-content > * {
            flex-shrink: 0;
          }
          .proj-modal-desc {
            font-size: 0.95rem;
            color: var(--color-secondary);
            line-height: 1.7;
          }
          .proj-modal-credit {
            font-size: 0.78rem;
            color: var(--color-muted);
            margin-top: -0.45rem;
          }
          .proj-modal-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
          }
          .proj-modal-item {
            display: flex;
            gap: 0.65rem;
            font-size: 0.88rem;
            color: var(--color-secondary);
            line-height: 1.6;
          }
          .proj-modal-arrow {
            color: var(--color-mint);
            flex-shrink: 0;
          }
          .proj-modal-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            padding-top: 0.35rem;
          }

          @keyframes projFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes projPopIn {
            from { opacity: 0; transform: translateY(10px) scale(0.985); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }

          @media (max-width: 480px) {
            .proj-card-body {
              padding: 1.05rem 1rem 1.15rem;
            }
            .proj-details-link {
              margin-left: 0;
            }
            .proj-modal-top,
            .proj-modal-content {
              padding-left: 1rem;
              padding-right: 1rem;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .proj-card,
            .proj-img,
            .proj-details-link,
            .proj-modal-backdrop,
            .proj-modal {
              transition: none !important;
              animation: none !important;
            }
          }
        `}</style>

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

        {/* Compact secondary projects strip */}
        <aside className="proj-more reveal" aria-label="More projects on GitHub">
          <div className="proj-more-header">
            <span className="proj-more-label font-ui">More on GitHub</span>
            <a
              href={`${LINKS.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-more-all font-mono"
            >
              <span>All repositories</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="proj-more-grid">
            {MORE_PROJECTS.map((item) => (
              <div key={item.id} className="proj-more-item">
                <div className="proj-more-item-top">
                  <span className="proj-more-title font-ui">{item.title}</span>
                  <span className="proj-more-tag font-mono">{item.tag}</span>
                </div>
                <p className="proj-more-summary font-body">{item.summary}</p>
                <div className="proj-more-links font-mono">
                  {item.liveUrl && (
                    <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live ↗
                    </a>
                  )}
                  <a href={item.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={closeDetails} />
      )}
    </section>
  );
}
