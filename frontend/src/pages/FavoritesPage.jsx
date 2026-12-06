import { useState } from 'react';
import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';
import ProductCard from '../components/ui/ProductCard';
import StatusBanner, { ProductGridSkeleton } from '../components/ui/StatusBanner';
import { useProducts } from '../hooks/useProducts';

const TYPE_FILTERS = [
  { id: '', label: 'All Saved' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'dessert', label: 'Dessert' },
];

export default function FavoritesPage({ onNavigate, onSelectProduct }) {
  const [selectedType, setSelectedType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const {
    products, status, error, bookmarkError, pendingIds, refetch, handleToggleBookmark,
  } = useProducts({ type: selectedType, q: searchQuery, bookmarked: true });

  const hasFilters = Boolean(selectedType || searchQuery.trim());
  const handleReset = () => {
    setSelectedType('');
    setSearchQuery('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface-white text-espresso-dark">
      <Navbar
        variant="solid"
        currentPage="favorites"
        onNavigate={onNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <section className="bg-cream-strip py-12 lg:py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-end lg:px-12">
            <div className="max-w-2xl">
              <p className="font-sans text-sm font-medium uppercase tracking-eyebrow text-coffee-muted">
                Saved Menu
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold text-espresso-dark sm:text-promo-title">
                Your Favorite Coffea Picks
              </h1>
              <p className="mt-3 font-sans text-body text-coffee-muted">
                Daftar kopi dan dessert pilihan yang sudah kamu tandai dengan ikon
                hati agar mudah ditemukan kembali kapan saja.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home', '#catalog')}
              className="cursor-pointer rounded-pill bg-espresso-dark px-7 py-3 font-ui text-cta-sm font-medium text-surface-ivory transition-opacity hover:opacity-90"
            >
              Kembali ke Katalog
            </button>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {TYPE_FILTERS.map((filter) => {
                const isActive = selectedType === filter.id;
                return (
                  <button
                    key={filter.label}
                    type="button"
                    onClick={() => setSelectedType(filter.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-pill border px-5 py-2 font-ui text-cta-sm font-medium transition-colors ${
                      isActive
                        ? 'border-espresso-dark bg-espresso-dark text-surface-ivory'
                        : 'border-cream-border bg-cream-surface text-espresso-dark hover:bg-cream-strip'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            {status === 'ready' && (
              <p className="font-ui text-cta-sm font-medium text-coffee-muted">
                {products.length} menu tersimpan
              </p>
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
            <StatusBanner tone="error" message={error} actionLabel="Coba Lagi" onAction={refetch} />
          )}

          {status === 'ready' && products.length === 0 && (
            <StatusBanner
              title={hasFilters ? 'Tidak ada favorit yang cocok' : 'Belum ada menu favorit tersimpan'}
              message={
                hasFilters
                  ? 'Coba ubah filter atau kata kunci pencarian kamu.'
                  : 'Klik ikon hati pada kartu kopi atau dessert di katalog utama untuk menyimpannya di sini.'
              }
              actionLabel={hasFilters ? 'Reset Filter' : 'Jelajahi Katalog Menu'}
              onAction={hasFilters ? handleReset : () => onNavigate('home', '#catalog')}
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
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
