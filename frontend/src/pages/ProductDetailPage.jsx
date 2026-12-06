import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';
import ProductCard from '../components/ui/ProductCard';
import StatusBanner, { ProductGridSkeleton } from '../components/ui/StatusBanner';
import { useProducts } from '../hooks/useProducts';

const CATEGORY_NOTES = {
  'Hot Coffee': {
    notes: 'Roasted Caramel · Dark Cocoa · Balanced Body',
    composition: '100% Arabika Nusantara, ekstraksi suhu optimal 92°C.',
  },
  'Cold Coffee': {
    notes: 'Sweet Cream · Velvet Espresso · Crisp Finish',
    composition: 'Double shot espresso, susu segar dingin, dan es kristal.',
  },
  'Cup Coffee': {
    notes: 'Floral Citrus · Clean Tea-Like · Sweet Aftertaste',
    composition: 'Biji single origin giling segar dengan seduhan manual V60.',
  },
  Dessert: {
    notes: 'Buttery Pastry · Creamy Mascarpone · Rich Cocoa',
    composition: 'Bahan pastry pilihan dipanggang segar setiap pagi.',
  },
};

export default function ProductDetailPage({ productId, onNavigate, onSelectProduct }) {
  const {
    products, status, error, bookmarkError, pendingIds, refetch, handleToggleBookmark,
  } = useProducts();

  const product = products.find((item) => item.id === productId);
  const pairings = product
    ? products.filter((item) => item.id !== product.id && item.type !== product.type).slice(0, 4)
    : [];
  const profile = product ? CATEGORY_NOTES[product.category] || CATEGORY_NOTES['Hot Coffee'] : null;

  return (
    <div className="flex min-h-screen flex-col bg-surface-white text-espresso-dark">
      <Navbar variant="solid" currentPage="product" onNavigate={onNavigate} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-12 lg:px-12 lg:py-16">
        <button
          type="button"
          onClick={() => onNavigate('home', '#catalog')}
          className="mb-8 cursor-pointer rounded-pill border border-cream-border bg-cream-surface px-5 py-2 font-ui text-cta-sm font-medium text-espresso-dark transition-colors hover:bg-cream-strip"
        >
          ← Kembali ke Katalog
        </button>

        {bookmarkError && (
          <div role="alert" className="mb-6 rounded-button border border-cream-border bg-cream-surface px-4 py-3 text-center font-sans text-sm text-roast-deep">
            {bookmarkError}
          </div>
        )}

        {status === 'loading' && <ProductGridSkeleton count={2} />}
        {status === 'error' && (
          <StatusBanner tone="error" message={error} actionLabel="Coba Lagi" onAction={refetch} />
        )}
        {status === 'ready' && !product && (
          <StatusBanner
            title="Produk tidak ditemukan"
            message="Menu yang kamu cari tidak tersedia atau telah berpindah kategori."
            actionLabel="Lihat Semua Menu"
            onAction={() => onNavigate('home', '#catalog')}
          />
        )}

        {status === 'ready' && product && (
          <>
            <section className="grid grid-cols-1 gap-10 rounded-card border border-cream-border bg-cream-surface p-6 md:grid-cols-2 lg:p-10">
              <div className="h-80 overflow-hidden rounded-media bg-surface-placeholder sm:h-96">
                <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-pill bg-cream-strip px-4 py-1 font-ui text-xs font-medium uppercase text-espresso-dark">
                      {product.category}
                    </span>
                    <span className="font-ui text-cta-sm font-semibold text-coffee-muted">
                      Rating {product.rating} / 5
                    </span>
                  </div>
                  <h1 className="mt-4 font-display text-4xl font-bold text-espresso-dark sm:text-promo-title">
                    {product.name}
                  </h1>
                  <p className="mt-4 font-sans text-body-lg text-roast-deep">{product.description}</p>

                  <div className="mt-6 space-y-3 rounded-media border border-cream-border bg-surface-white p-5">
                    <div>
                      <p className="font-ui text-xs font-semibold uppercase text-coffee-muted">Tasting Notes</p>
                      <p className="mt-1 font-sans text-sm font-medium text-espresso-dark">{profile.notes}</p>
                    </div>
                    <div>
                      <p className="font-ui text-xs font-semibold uppercase text-coffee-muted">Komposisi</p>
                      <p className="mt-1 font-sans text-sm text-coffee-muted">{profile.composition}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-cream-border pt-6">
                  <span className="font-ui text-2xl font-semibold text-roast-deep">{product.priceFormatted}</span>
                  <button
                    type="button"
                    disabled={Boolean(pendingIds[product.id])}
                    onClick={() => handleToggleBookmark(product.id)}
                    aria-pressed={product.isBookmarked}
                    className={`cursor-pointer rounded-pill px-7 py-3 font-ui text-cta-sm font-medium transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70 ${
                      product.isBookmarked ? 'bg-roast-deep text-surface-white' : 'bg-espresso-dark text-surface-ivory'
                    }`}
                  >
                    {product.isBookmarked ? 'Tersimpan di Favorit ♥' : 'Simpan ke Favorit ♡'}
                  </button>
                </div>
              </div>
            </section>

            {pairings.length > 0 && (
              <section className="mt-16">
                <h2 className="mb-8 font-display text-section-title font-semibold uppercase tracking-section text-espresso-dark">
                  Recommended Pairing
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {pairings.map((item) => (
                    <ProductCard
                      key={item.id}
                      product={item}
                      onToggleBookmark={handleToggleBookmark}
                      onSelectProduct={onSelectProduct}
                      isBookmarking={Boolean(pendingIds[item.id])}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
