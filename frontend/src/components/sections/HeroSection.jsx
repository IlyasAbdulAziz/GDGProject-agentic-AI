import heroEspressoImg from '../../assets/hero-espresso.png';
import Navbar from './Navbar';

export default function HeroSection({
  searchQuery,
  onSearchChange,
  currentPage,
  onNavigate,
}) {
  return (
    <section
      id="hero"
      className="relative min-h-180 w-full overflow-hidden bg-espresso-dark lg:min-h-200"
    >
      <img
        src={heroEspressoImg}
        alt="Secangkir espresso hangat dikelilingi biji kopi sangrai"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso-dark/85 via-espresso-dark/55 to-espresso-dark/20"
      />

      <Navbar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center px-6 pb-24 pt-16 lg:px-12 lg:pb-32 lg:pt-28">
        <div className="flex max-w-xl flex-col items-start gap-10">
          <div className="flex flex-col items-start gap-6">
            <p className="font-sans text-eyebrow font-medium uppercase tracking-eyebrow text-surface-white">
              Welcome
            </p>
            <h1 className="font-display text-5xl font-bold leading-tight text-surface-white sm:text-6xl lg:text-hero">
              We serve the richest coffee in the city!
            </h1>
            <p className="max-w-md font-sans text-body font-normal text-surface-white/90">
              Seduhan kopi specialty dari biji pilihan Nusantara dan sajian dessert
              artisan yang diracik segar setiap hari untuk menemani momen terbaikmu.
            </p>
          </div>

          <a
            href="#catalog"
            className="inline-flex items-center justify-center rounded-pill bg-surface-white px-10 py-4 font-sans text-body font-medium text-espresso-dark transition-transform hover:scale-105"
          >
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  );
}
