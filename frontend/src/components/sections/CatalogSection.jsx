import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../ui/ProductCard';
import StatusBanner, { ProductGridSkeleton } from '../ui/StatusBanner';

export default function CatalogSection({
  id,
  title,
  type,
  selectedCategory,
  searchQuery,
  onResetFilters,
  onSelectProduct,
}) {
  const {
    products,
    status,
    error,
    bookmarkError,
    pendingIds,
    refetch,
    handleToggleBookmark,
  } = useProducts({
    type,
    category: selectedCategory,
    q: searchQuery,
  });

  const hasActiveFilter = Boolean(selectedCategory || searchQuery.trim());

  return (
    <section id={id} className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-16">
      <div className="mb-10 flex flex-col items-center gap-3 text-center">
        <h2 className="font-display text-section-title font-semibold uppercase tracking-section text-espresso-dark">
          {title}
        </h2>
        {hasActiveFilter && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-sans text-sm text-coffee-muted">
              Filter aktif:{' '}
              {[selectedCategory, searchQuery.trim()]
                .filter(Boolean)
                .join(' · ')}
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-button border border-cream-border bg-cream-surface px-3 py-1 font-ui text-xs font-medium text-espresso-dark transition-colors hover:bg-cream-strip"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {bookmarkError && (
        <div
          role="alert"
          className="mb-6 rounded-button border border-cream-border bg-cream-surface px-4 py-3 text-center font-sans text-sm text-roast-deep"
        >
          {bookmarkError}
        </div>
      )}

      {status === 'loading' && <ProductGridSkeleton />}

      {status === 'error' && (
        <StatusBanner
          tone="error"
          message={error}
          actionLabel="Coba Lagi"
          onAction={refetch}
        />
      )}

      {status === 'ready' && products.length === 0 && (
        <StatusBanner
          message={`Belum ada menu yang cocok pada bagian ${title}.`}
          actionLabel={hasActiveFilter ? 'Tampilkan Semua Menu' : ''}
          onAction={hasActiveFilter ? onResetFilters : undefined}
        />
      )}

      {status === 'ready' && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleBookmark={handleToggleBookmark}
              onSelectProduct={onSelectProduct}
              isBookmarking={Boolean(pendingIds[product.id])}
            />
          ))}
        </div>
      )}
    </section>
  );
}
