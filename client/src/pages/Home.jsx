/**
 * Home.jsx — Single-page assembly
 * Renders all sections in order. The CpStatsProvider is set in App.jsx
 * so useCpStats context is available everywhere on this page.
 */

import { useEffect }             from 'react';
import { useScrollReveal }        from '../hooks/useScrollReveal';
import Navbar                     from '../components/Navbar';
import Hero                       from '../components/Hero';
import Skills                     from '../components/Skills';
import CompetitiveProgramming     from '../components/CompetitiveProgramming';
import Projects                   from '../components/Projects';
import Education                  from '../components/Education';
import Footer                     from '../components/Footer';
import ErrorBoundary              from '../components/ErrorBoundary';

export default function Home({ onNavigate }) {
  // Initialise scroll reveal — re-runs on each render so newly mounted
  // elements (after route changes or data loads) get observed.
  useScrollReveal();

  // Keep URL hash updated with section currently in view
  useEffect(() => {
    const sections = ['hero', 'projects', 'cp', 'skills', 'education']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;

        const heroEntry = visible.find((e) => e.target.id === 'hero');
        if (heroEntry && window.scrollY < 150) {
          if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          }
          return;
        }

        visible.sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        const activeId = visible[0].target.id;

        if (activeId === 'hero') {
          if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        } else {
          const newHash = `#${activeId}`;
          if (window.location.hash !== newHash) {
            history.replaceState(null, '', newHash);
          }
        }
      },
      {
        rootMargin: '-15% 0px -40% 0px',
        threshold: [0, 0.25],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar route="/" onNavigate={onNavigate} />
      <main id="main-content">
        <Hero />
        <Projects onNavigate={onNavigate} />
        <ErrorBoundary>
          <CompetitiveProgramming />
        </ErrorBoundary>
        <Skills />
        <Education />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
