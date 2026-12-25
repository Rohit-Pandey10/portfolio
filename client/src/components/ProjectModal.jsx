/**
 * ProjectModal.jsx — Accessible expanded project detail modal.
 * Shows full writeup, metadata strip, stack, recognition, technical notes,
 * external links, shareable link copy, and optional prev/next browsing.
 */

import { useEffect, useRef, useState } from 'react';
import { ProjectPreview } from './ProjectCard';

function formatUpdated(value) {
  if (!value) return '—';
  // Accepts ISO date string or "YYYY-MM"
  const date = new Date(value.length === 7 ? `${value}-01T00:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export default function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  positionLabel,
  shareUrl,
}) {
  const closeBtnRef = useRef(null);
  const contentRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  // Scroll detail body back to top when switching projects with Prev/Next.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
    setCopied(false);
  }, [project.id]);

  const tags = project.tech || project.tags || [];
  const highlights = project.highlights || project.bullets || [];
  const liveUrl = project.liveUrl || project.liveLink;
  const githubUrl = project.githubUrl || project.githubLink;

  const metaItems = [
    { key: 'Status', val: project.status || (liveUrl ? 'Live' : 'Repository') },
    { key: 'Language', val: project.language || tags[0] || '—' },
    { key: 'Updated', val: formatUpdated(project.pushedAt || project.updated) },
    ...(project.repo ? [{ key: 'Repo', val: project.repo }] : []),
    ...(project.stars > 0 || project.forks > 0
      ? [{ key: 'GitHub', val: `${project.stars || 0}★ · ${project.forks || 0} forks` }]
      : []),
  ];

  const handleCopyLink = async () => {
    const target = shareUrl || `${window.location.origin}/projects/${project.id}`;
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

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
            <div className="proj-modal-eyebrow">
              <span className="proj-category font-ui">{project.category}</span>
              {project.featured && (
                <span className="proj-status-pill font-mono" data-tone="blush">
                  Featured
                </span>
              )}
              {!project.featured && project.status && (
                <span className="proj-status-pill font-mono">
                  {project.status}
                </span>
              )}
              {positionLabel && (
                <span className="proj-subtitle font-mono">{positionLabel}</span>
              )}
            </div>
            <h3
              id="proj-modal-title"
              className="headline-display"
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.35rem)',
                color: 'var(--color-lavender)',
                lineHeight: 1.06,
              }}
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <p
                className="font-mono"
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--color-muted)',
                  marginTop: '0.28rem',
                }}
              >
                {project.subtitle}
              </p>
            )}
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

        <div className="proj-modal-content" ref={contentRef}>
          <ProjectPreview project={project} />

          <div className="proj-meta-strip" aria-label="Project metadata">
            {metaItems.map((item) => (
              <div key={item.key} className="proj-meta-cell">
                <span className="proj-meta-key font-mono">{item.key}</span>
                <span className="proj-meta-val font-mono" title={item.val}>
                  {item.val}
                </span>
              </div>
            ))}
          </div>

          <p className="font-body proj-modal-desc">
            {project.description || project.summary}
          </p>

          {project.credit && (
            <p className="font-ui proj-modal-credit">{project.credit}</p>
          )}

          {tags.length > 0 && (
            <>
              <span className="proj-modal-section-label font-ui">Stack</span>
              <div className="proj-tags">
                {tags.map((t) => (
                  <span key={t} className="proj-tag font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}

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
            <>
              <span className="proj-modal-section-label font-ui">
                Technical Notes
              </span>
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
            </>
          )}
        </div>

        <div className="proj-modal-footer">
          <div className="proj-modal-actions">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary proj-btn"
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
                className="btn btn-secondary proj-btn"
              >
                <span>GitHub Repo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <button
              type="button"
              className="proj-copy-btn font-mono"
              data-copied={copied ? 'true' : 'false'}
              onClick={handleCopyLink}
            >
              {copied ? 'Link copied' : 'Copy link'}
            </button>
          </div>

          {(onPrev || onNext) && (
            <div className="proj-modal-nav" aria-label="Browse projects">
              <button
                type="button"
                className="proj-nav-btn font-mono"
                onClick={onPrev}
                disabled={!onPrev}
                aria-label="Previous project"
              >
                ← Prev
              </button>
              <button
                type="button"
                className="proj-nav-btn font-mono"
                onClick={onNext}
                disabled={!onNext}
                aria-label="Next project"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
