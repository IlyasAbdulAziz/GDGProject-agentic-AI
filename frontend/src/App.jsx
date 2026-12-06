import { useCallback, useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';

function getPageFromHash() {
  return window.location.hash === '#/favorites' ? 'favorites' : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page, targetHash = '') => {
    setCurrentPage(page);

    if (page === 'favorites') {
      window.location.hash = '#/favorites';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionId = targetHash.startsWith('#') ? targetHash.slice(1) : '';
    window.history.replaceState(null, '', targetHash || '#hero');

    requestAnimationFrame(() => {
      const targetEl = sectionId ? document.getElementById(sectionId) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  if (currentPage === 'favorites') {
    return <FavoritesPage onNavigate={handleNavigate} />;
  }

  return <HomePage onNavigate={handleNavigate} />;
}
