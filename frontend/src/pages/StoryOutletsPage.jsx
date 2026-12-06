import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';
import heroEspressoImg from '../assets/hero-espresso.png';

const STORY_PILLARS = [
  {
    title: 'Biji Pilihan Nusantara',
    description:
      'Kami bermitra langsung dengan petani kopi di Gayo, Toraja, dan Jawa Barat untuk memastikan profil sangrai segar dan konsisten.',
  },
  {
    title: 'Racikan Barista Harian',
    description:
      'Setiap ekstraksi espresso dan seduhan manual V60 dikalibrasi setiap pagi agar karakter rasa bersih tetap terjaga.',
  },
  {
    title: 'Ruang Hangat untuk Berkarya',
    description:
      'Dirancang untuk mahasiswa, kreator, dan pekerja remote dengan pencahayaan nyaman serta sajian pastry artisan.',
  },
];

const OUTLET_LOCATIONS = [
  {
    city: 'Depok — Kampus B',
    address: 'Jl. Lenteng Agung Raya No. 20, Jakarta Selatan',
    hours: 'Senin–Minggu · 08.00 – 22.00 WIB',
    highlight: 'Slow Bar & Study Lounge',
  },
  {
    city: 'Kemang — Jakarta Selatan',
    address: 'Jl. Kemang Timur No. 48, Jakarta Selatan',
    hours: 'Senin–Minggu · 07.30 – 23.00 WIB',
    highlight: 'Roastery & Dessert Kitchen',
  },
  {
    city: 'Dago — Bandung',
    address: 'Jl. Ir. H. Juanda No. 112, Bandung',
    hours: 'Senin–Minggu · 08.00 – 22.30 WIB',
    highlight: 'Garden Seating & Pour-Over Bar',
  },
];

export default function StoryOutletsPage({ onNavigate }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-white text-espresso-dark">
      <Navbar variant="solid" currentPage="story" onNavigate={onNavigate} />

      <main className="flex-1">
        <section className="bg-cream-strip py-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <p className="font-sans text-sm font-medium uppercase tracking-eyebrow text-coffee-muted">
                Our Story &amp; Outlets
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold text-espresso-dark sm:text-promo-title">
                Crafted with Passion, Served Across Cities
              </h1>
              <p className="mt-4 font-sans text-body text-coffee-muted">
                Berawal dari kedai kecil pecinta seduhan manual, Coffea hadir
                mempertemukan biji kopi terbaik Nusantara dengan suasana ruang
                ketiga yang hangat untuk belajar, berdiskusi, dan bersantai.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('home', '#catalog')}
                  className="cursor-pointer rounded-pill bg-espresso-dark px-7 py-3 font-ui text-cta-sm font-medium text-surface-ivory transition-opacity hover:opacity-90"
                >
                  Jelajahi Menu
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('favorites', '#/favorites')}
                  className="cursor-pointer rounded-pill border border-espresso-dark bg-surface-white px-7 py-3 font-ui text-cta-sm font-medium text-espresso-dark transition-colors hover:bg-cream-surface"
                >
                  Lihat Favorit
                </button>
              </div>
            </div>
            <div className="h-72 overflow-hidden rounded-card border border-cream-border bg-surface-placeholder sm:h-80">
              <img src={heroEspressoImg} alt="Espresso Coffea dan biji kopi sangrai" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
          <h2 className="text-center font-display text-section-title font-semibold uppercase tracking-section text-espresso-dark">
            Why Coffea
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STORY_PILLARS.map((pillar) => (
              <article key={pillar.title} className="rounded-card border border-cream-border bg-cream-surface p-7">
                <h3 className="font-display text-2xl font-semibold text-espresso-dark">{pillar.title}</h3>
                <p className="mt-3 font-sans text-body text-coffee-muted">{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-cream-surface py-14">
          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="text-center">
              <p className="font-sans text-sm font-medium uppercase tracking-eyebrow text-coffee-muted">Visit Us</p>
              <h2 className="mt-2 font-display text-section-title font-semibold uppercase tracking-section text-espresso-dark">
                Outlet Locations &amp; Hours
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {OUTLET_LOCATIONS.map((outlet) => (
                <article key={outlet.city} className="flex flex-col justify-between gap-4 rounded-card border border-cream-border bg-surface-white p-7">
                  <div>
                    <span className="inline-block rounded-pill bg-cream-strip px-3.5 py-1 font-ui text-xs font-medium text-espresso-dark">
                      {outlet.highlight}
                    </span>
                    <h3 className="mt-4 font-sans text-2xl font-semibold text-espresso-dark">{outlet.city}</h3>
                    <p className="mt-2 font-sans text-sm text-coffee-muted">{outlet.address}</p>
                  </div>
                  <p className="border-t border-cream-border pt-4 font-ui text-cta-sm font-medium text-roast-deep">
                    {outlet.hours}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
