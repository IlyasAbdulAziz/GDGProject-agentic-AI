import { useCallback, useEffect, useState } from 'react';
import { fetchProducts, toggleBookmark } from '../services/coffeaApi';

export function useProducts({
  type = '',
  category = '',
  q = '',
  bookmarked = false,
} = {}) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [bookmarkError, setBookmarkError] = useState('');
  const [pendingIds, setPendingIds] = useState({});

  const loadProducts = useCallback(async () => {
    setStatus('loading');
    setError('');
    try {
      const data = await fetchProducts({
        type: type || undefined,
        category: category || undefined,
        q: q.trim() || undefined,
        bookmarked: bookmarked || undefined,
      });
      setProducts(data);
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Gagal memuat katalog produk.');
      setStatus('error');
    }
  }, [type, category, q, bookmarked]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleToggleBookmark = useCallback(
    async (id) => {
      setBookmarkError('');
      setPendingIds((prev) => ({ ...prev, [id]: true }));

      let snapshot = [];
      setProducts((prev) => {
        snapshot = prev;
        if (bookmarked) {
          return prev.filter((item) => item.id !== id);
        }
        return prev.map((item) =>
          item.id === id ? { ...item, isBookmarked: !item.isBookmarked } : item
        );
      });

      try {
        const updated = await toggleBookmark(id);
        setProducts((prev) => {
          if (bookmarked && !updated.isBookmarked) {
            return prev.filter((item) => item.id !== id);
          }
          return prev.map((item) => (item.id === id ? updated : item));
        });
      } catch (err) {
        setProducts(snapshot);
        setBookmarkError(err.message || 'Gagal mengubah status favorit.');
      } finally {
        setPendingIds((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    },
    [bookmarked]
  );

  return {
    products,
    status,
    error,
    bookmarkError,
    pendingIds,
    refetch: loadProducts,
    handleToggleBookmark,
  };
}
