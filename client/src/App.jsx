/**
 * App.jsx — Root component with lightweight History API routing.
 * Routes:
 *   /                -> Home (single-page portfolio)
 *   /projects        -> AllProjects (full GitHub archive)
 *   /projects/:id    -> AllProjects with expanded project modal open
 */

import { useCallback, useEffect, useState } from 'react';
import { CpStatsProvider } from './context/CpStatsContext';
import Home from './pages/Home';
import AllProjects from './pages/AllProjects';
import './index.css';

function parseLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash || '';

  if (pathname === '/projects') {
    return { view: 'projects', projectId: null, hash };
  }

  const match = pathname.match(/^\/projects\/([^/]+)$/);
  if (match) {
    return { view: 'projects', projectId: decodeURIComponent(match[1]), hash };
  }

  return { view: 'home', projectId: null, hash };
}

export default function App() {
  const [route, setRoute] = useState(() => parseLocation());

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const { replace = false, preserveScroll = false } = options;
    const prevView = parseLocation().view;

    const url = new URL(to, window.location.origin);
    const fullTarget = `${url.pathname}${url.search}${url.hash}`;

    if (replace) {
      window.history.replaceState(null, '', fullTarget);
    } else {
      window.history.pushState(null, '', fullTarget);
    }

    const next = parseLocation();
    setRoute(next);

    if (preserveScroll) return;

    if (next.hash) {
      const targetId = next.hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: prevView === next.view ? 'smooth' : 'auto' });
        }
      };
      // Wait a frame if switching from /projects back to /.
      if (prevView !== next.view) {
        requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
      } else {
        scrollToTarget();
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <CpStatsProvider>
      {route.view === 'projects' ? (
        <AllProjects
          selectedProjectId={route.projectId}
          onNavigate={navigate}
        />
      ) : (
        <Home onNavigate={navigate} />
      )}
    </CpStatsProvider>
  );
}
