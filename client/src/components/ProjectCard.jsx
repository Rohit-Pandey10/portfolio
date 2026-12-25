/**
 * ProjectCard.jsx — Shared project card & visual preview frame.
 * Used identically on the homepage 2×2 grid and the /projects archive page.
 */

export function formatDomain(url) {
  if (!url) return '';
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function getSpecTone(project) {
  if (project.filterGroup === 'AI & Automation') return 'blush';
  if (project.filterGroup === 'Systems & Tooling') return 'mint';
  if (project.filterGroup === 'Backend & Web3') return 'lavender';
  return 'text';
}

export function ProjectPreview({ project, compact = false }) {
  const liveUrl = project.liveUrl || project.liveLink;
  const domain = formatDomain(liveUrl);
  const pillText = domain || `github.com/Rohit-Pandey10/${project.repo || project.id}`;
  const isLive = Boolean(domain);

  return (
    <div className="proj-browser" data-compact={compact ? 'true' : 'false'}>
      <div className="proj-browser-bar" aria-hidden="true">
        <div className="proj-dots">
          <span style={{ backgroundColor: '#FF5F57' }} />
          <span style={{ backgroundColor: '#FEBC2E' }} />
          <span style={{ backgroundColor: '#28C840' }} />
        </div>
        <div className="proj-url-pill font-mono">
          <span className="proj-lock" data-kind={isLive ? 'live' : 'repo'}>
            ●
          </span>
          <span>{pillText}</span>
        </div>
      </div>

      {project.image ? (
        <div
          className="proj-img-wrap"
          data-fit={project.imageFit || 'cover'}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="proj-img"
            data-fit={project.imageFit || 'cover'}
          />
        </div>
      ) : (
        <div className="proj-spec-wrap">
          <div className="proj-spec-top">
            <span className="proj-spec-badge font-mono">
              {project.specLabel || project.language || 'Repository'}
            </span>
            {project.status && (
              <span className="proj-spec-status font-mono">{project.status}</span>
            )}
          </div>

          <div className="proj-spec-center">
            <span className="proj-spec-mark" data-tone={getSpecTone(project)}>
              {project.specMark || project.title}
            </span>
            {project.subtitle && (
              <span className="proj-spec-sub font-mono">{project.subtitle}</span>
            )}
          </div>

          <div className="proj-spec-bottom font-mono">
            <span className="proj-spec-meta">
              {project.specMeta || project.repo || project.language || 'Public GitHub repo'}
            </span>
            <span>{project.language || 'Code'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ project, index = 0, onOpenDetails, animate = true }) {
  const allTags = project.tags || project.tech || [];
  const visibleTags = allTags.slice(0, 3);
  const extraCount = Math.max(0, (project.tech || allTags).length - visibleTags.length);
  const liveUrl = project.liveUrl || project.liveLink;
  const githubUrl = project.githubUrl || project.githubLink;

  const handleCardClick = (e) => {
    // Allow inner links and buttons to handle their own clicks cleanly.
    if (e.target.closest('a') || e.target.closest('button')) return;
    onOpenDetails(project, e.currentTarget);
  };

  return (
    <article
      className={animate ? 'proj-card reveal' : 'proj-card'}
      aria-label={`Project: ${project.title}`}
      style={animate ? { animationDelay: `${Math.min(index, 5) * 0.05}s` } : undefined}
      onClick={handleCardClick}
    >
      <button
        type="button"
        className="proj-preview-shell proj-preview-trigger"
        onClick={(e) => onOpenDetails(project, e.currentTarget)}
        aria-label={`Open details for ${project.title}`}
      >
        <ProjectPreview project={project} compact />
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
          {visibleTags.map((t) => (
            <span key={t} className="proj-tag font-mono">
              {t}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="proj-tag-more font-mono">+{extraCount}</span>
          )}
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
