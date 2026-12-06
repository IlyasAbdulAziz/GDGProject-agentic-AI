import { useCallback, useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import StoryOutletsPage from './pages/StoryOutletsPage';
import ProductDetailPage from './pages/ProductDetailPage';

function getRouteFromHash() {
  const hash = window.location.hash;
  if (hash === '#/favorites') {
    return { page: 'favorites', productId: '' };
  }
  if (hash === '#/story') {
    return { page: 'story', productId: '' };
  }
  if (hash.startsWith('#/product/')) {
    const productId = decodeURIComponent(hash.slice('#/product/'.length));
    return { page: 'product', productId };
  }
  return { page: 'home', productId: '' };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page, targetHash = '') => {
    if (page === 'favorites' || page === 'story') {
      const nextHash = page === 'favorites' ? '#/favorites' : '#/story';
      setRoute({ page, productId: '' });
      window.location.hash = nextHash;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRoute({ page: 'home', productId: '' });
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

  const handleSelectProduct = useCallback((id) => {
    setRoute({ page: 'product', productId: id });
    window.location.hash = `#/product/${encodeURIComponent(id)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (route.page === 'favorites') {
    return (
      <FavoritesPage
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
      />
    );
  }

  if (route.page === 'story') {
    return <StoryOutletsPage onNavigate={handleNavigate} />;
  }

  if (route.page === 'product') {
    return (
      <ProductDetailPage
        productId={route.productId}
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
      />
    );
  }

  return (
    <HomePage
      onNavigate={handleNavigate}
      onSelectProduct={handleSelectProduct}
    />
  );
}
