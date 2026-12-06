import { useState } from 'react';
import searchIcon from '../../assets/icon-search.svg';

const NAV_LINKS = [
  { label: 'Home', hash: '#hero' },
  { label: 'Coffee', hash: '#special-coffee' },
  { label: 'Bakery', hash: '#special-dessert' },
  { label: 'Shop', hash: '#categories' },
  { label: 'About', hash: '#testimonials' },
];

export default function Navbar({
  searchQuery,
  onSearchChange,
  currentPage = 'home',
  onNavigate,
  variant = 'hero',
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleToggleSearch = () => {
    if (searchOpen && searchQuery) {
      onSearchChange('');
    }
    setSearchOpen((prev) => !prev);
  };

  const handleHomeLink = (event, hash) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('home', hash);
  };

  const handleFavoritesClick = (event) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('favorites', '#/favorites');
  };

  return (
    <header
      className={`relative z-20 w-full ${
        variant === 'solid' ? 'bg-espresso-dark' : ''
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-7 lg:px-12"
      >
        <a
          href="#hero"
          onClick={(event) => handleHomeLink(event, '#hero')}
          className="font-display text-brand font-bold lowercase text-surface-white transition-opacity hover:opacity-90"
        >
          Coffea
        </a>

        <ul className="hidden items-center gap-7 md:flex lg:gap-9">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.hash}
                onClick={(event) => handleHomeLink(event, item.hash)}
                className="font-ui text-body font-medium uppercase text-surface-white transition-opacity hover:opacity-75"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#/favorites"
              onClick={handleFavoritesClick}
              aria-current={currentPage === 'favorites' ? 'page' : undefined}
              className={`font-ui text-body uppercase transition-opacity hover:opacity-85 ${
                currentPage === 'favorites'
                  ? 'font-semibold underline underline-offset-8 text-cream-strip'
                  : 'font-medium text-surface-white'
              }`}
            >
              Favorites
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#/favorites"
            onClick={handleFavoritesClick}
            aria-current={currentPage === 'favorites' ? 'page' : undefined}
            className={`rounded-pill border px-3.5 py-2 font-ui text-xs font-medium uppercase transition-colors md:hidden ${
              currentPage === 'favorites'
                ? 'border-cream-strip bg-cream-strip text-espresso-dark'
                : 'border-surface-white/40 text-surface-white hover:bg-surface-white/10'
            }`}
          >
            Favorites
          </a>

          {searchOpen && (
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Cari kopi atau dessert..."
              aria-label="Cari menu Coffea"
              className="w-36 rounded-pill border border-cream-border bg-surface-white/95 px-4 py-2 font-sans text-sm text-espresso-dark placeholder:text-coffee-muted focus:outline-none sm:w-56"
            />
          )}
          <button
            type="button"
            onClick={handleToggleSearch}
            aria-label={searchOpen ? 'Tutup pencarian' : 'Buka pencarian'}
            aria-expanded={searchOpen}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-pill bg-surface-white transition-transform hover:scale-105 sm:h-12 sm:w-12"
          >
            <img src={searchIcon} alt="" className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
