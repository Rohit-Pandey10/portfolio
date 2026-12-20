/**
 * HeroDevGrid.jsx — Supporting card stack for the Hero section right column
 *
 * Scope: ONLY used by Hero.jsx. Do not import elsewhere without reviewing the
 * layout implications — these cards are sized/spaced for the Hero side column.
 *
 * Three cards:
 *   1. Socials — clickable icon links (GitHub, LinkedIn, Codolio, Email)
 *   2. Achievements — pulled directly from PROJECTS recognition entries (read-only)
 *   3. CP teaser — reads from the shared useCpStats context (same instance already
 *      powering Hero stat cards + the CP section). No second fetch.
 */

import { useCpStats, formatSolved } from '../context/CpStatsContext';
import { PROJECTS, CP_FALLBACK, LINKS } from '../data/constants';

// ── Card 2: derive achievements directly from PROJECTS (single source of truth) ─
const ACHIEVEMENTS = PROJECTS
  .filter((p) => p.recognition)
  .map((p, i) => ({
    id: `hero-achievement-${p.id}`,
    project: p.title,
    label: p.recognition.label,
    detail: p.recognition.detail,
    url: p.recognition.url,
    accent: i === 0 ? 'var(--color-mint)' : 'var(--color-lavender)',
  }));

// ── Shared card chrome ────────────────────────────────────────────────────────
const CARD_STYLE = {
  backgroundColor: 'var(--color-charcoal)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-card)',
  padding: '1.1rem 1.25rem',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.75rem',
};

const LABEL_STYLE = {
  fontFamily: 'var(--font-ui)',
  fontSize: '0.62rem',
  fontWeight: 700,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'var(--color-muted)',
  marginBottom: '0.85rem',
};

// ── Social links config (AtCoder intentionally excluded — see AGENTS.md) ─────
const SOCIAL_ITEMS = [
  {
    id: 'hero-github-btn',
    label: 'GitHub',
    href: LINKS.github,
    accent: 'var(--color-mint)',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    id: 'hero-linkedin-btn',
    label: 'LinkedIn',
    href: LINKS.linkedin,
    accent: 'var(--color-lavender)',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: 'hero-codolio-btn',
    label: 'Codolio',
    href: LINKS.codolio,
    accent: 'var(--color-blush)',
    external: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'hero-email-btn',
    label: 'Email',
    href: 'mailto:rohitpdev10@gmail.com',
    accent: 'var(--color-mint)',
    external: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

// ── Card 1: Clickable social icons ───────────────────────────────────────────
function SocialsCard() {
  return (
    <div style={{ ...CARD_STYLE, fontFamily: 'var(--font-ui)' }}>
      <p style={LABEL_STYLE}>Socials</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.55rem',
        }}
      >
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.id}
            id={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            className="hero-social-icon"
            style={{
              '--social-accent': item.accent,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {item.icon}
            </span>
            <span
              className="hero-social-label"
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'var(--color-muted)',
              }}
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── Card 2: Achievements & external listings ─────────────────────────────────
function AchievementsCard() {
  return (
    <div style={{ ...CARD_STYLE, fontFamily: 'var(--font-ui)' }}>
      <p style={LABEL_STYLE}>Achievements</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {ACHIEVEMENTS.map((item) => (
          <a
            key={item.id}
            id={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-achievement-item"
            style={{ '--achievement-accent': item.accent }}
          >
            <div style={{ minWidth: 0 }}>
              <p
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  lineHeight: 1.35,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '9999px',
                    backgroundColor: item.accent,
                    flexShrink: 0,
                  }}
                />
                <span>{item.project}</span>
                <span style={{ color: 'var(--color-muted)', fontWeight: 400 }}>·</span>
                <span style={{ color: item.accent, fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 500 }}>
                  {item.label}
                </span>
              </p>
              <p
                style={{
                  fontSize: '0.66rem',
                  color: 'var(--color-secondary)',
                  lineHeight: 1.45,
                  margin: '0.25rem 0 0',
                }}
              >
                {item.detail}
              </p>
            </div>
            <span
              className="hero-achievement-arrow"
              aria-hidden="true"
              style={{
                fontSize: '0.85rem',
                color: 'var(--color-muted)',
                flexShrink: 0,
                lineHeight: 1,
                marginTop: '0.1rem',
              }}
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── Card 2: Live CP teaser ────────────────────────────────────────────────────
// Reads from the SAME useCpStats context instance already used by Hero stat cards
// and the CP section. No second fetch is triggered here.
function CpTeaserCard() {
  const { data, loading } = useCpStats();

  return (
    <a
      href="#cp"
      aria-label="Jump to Competitive Programming section"
      style={{
        display: 'block',
        textDecoration: 'none',
        ...CARD_STYLE,
        transition: 'border-color 200ms ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-mint)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
    >
      <p style={LABEL_STYLE}>
        Competitive Programming
        <span style={{ float: 'right', opacity: 0.5, fontSize: '0.65rem' }}>↓</span>
      </p>

      {loading ? (
        // Same skeleton style used elsewhere on the site
        <div>
          <div
            className="skeleton"
            style={{ height: '1.4rem', width: '50%', marginBottom: '0.5rem', borderRadius: 'var(--radius-sm)' }}
          />
          <div
            className="skeleton"
            style={{ height: '1.4rem', width: '40%', borderRadius: 'var(--radius-sm)' }}
          />
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-mint)', lineHeight: 1 }}>
              {formatSolved(data)}
            </p>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', color: 'var(--color-muted)', marginTop: '0.25rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Solved
            </p>
          </div>
          <div>
            <p style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-lavender)', lineHeight: 1 }}>
              {data?.contestsAttended ?? CP_FALLBACK.contestsAttended}
            </p>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', color: 'var(--color-muted)', marginTop: '0.25rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Contests
            </p>
          </div>
        </div>
      )}
    </a>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function HeroDevGrid() {
  return (
    <div
      aria-label="Socials and dev workspace snapshot"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        width: '100%',
        maxWidth: '380px',
      }}
    >
      <style>{`
        .hero-social-icon {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.8rem 0.35rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
          background-color: rgba(255, 255, 255, 0.025);
          color: var(--color-secondary);
          text-decoration: none;
          transition: border-color 180ms ease-out, color 180ms ease-out, background-color 180ms ease-out, transform 180ms ease-out;
        }
        .hero-social-icon:hover {
          border-color: var(--social-accent);
          color: var(--social-accent);
          background-color: rgba(255, 255, 255, 0.05);
          transform: translateY(-2px);
        }
        .hero-social-icon:hover .hero-social-label {
          color: var(--color-text);
        }
        @media (max-width: 360px) {
          .hero-social-icon {
            padding: 0.7rem 0.25rem;
          }
        }
        .hero-social-icon:focus-visible {
          outline: 2px solid var(--social-accent);
          outline-offset: 2px;
        }
        .hero-social-icon:active {
          transform: translateY(0);
        }
        .hero-achievement-item {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.65rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
          background-color: rgba(255, 255, 255, 0.025);
          text-decoration: none;
          transition: border-color 180ms ease-out, background-color 180ms ease-out, transform 180ms ease-out;
        }
        .hero-achievement-item:hover {
          border-color: var(--achievement-accent);
          background-color: rgba(255, 255, 255, 0.05);
          transform: translateY(-1px);
        }
        .hero-achievement-item:hover .hero-achievement-arrow {
          color: var(--achievement-accent);
        }
        .hero-achievement-item:focus-visible {
          outline: 2px solid var(--achievement-accent);
          outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-social-icon,
          .hero-achievement-item {
            transition: none;
          }
          .hero-social-icon:hover,
          .hero-achievement-item:hover {
            transform: none;
          }
        }
      `}</style>
      <SocialsCard />
      <AchievementsCard />
      <CpTeaserCard />
    </div>
  );
}
