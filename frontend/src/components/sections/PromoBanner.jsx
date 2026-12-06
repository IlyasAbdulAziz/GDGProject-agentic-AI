import promoBeansLeft from '../../assets/promo-beans-left.png';
import promoBeansRight from '../../assets/promo-beans-right.png';
import chevronRightIcon from '../../assets/icon-chevron-right.svg';

export default function PromoBanner() {
  return (
    <section
      id="promo"
      aria-label="Promo biji kopi terbaik"
      className="relative overflow-hidden bg-cream-strip py-16 lg:py-20"
    >
      <img
        src={promoBeansLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-full max-w-md object-cover opacity-90 lg:block"
      />
      <img
        src={promoBeansRight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 hidden h-full max-w-md object-cover opacity-90 md:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto flex max-w-md flex-col items-start gap-6 md:ml-24 lg:ml-72">
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink-black sm:text-promo-title">
            Check Out Our Best Coffee Beans
          </h2>
          <a
            href="#special-coffee"
            className="inline-flex items-center gap-2 rounded-pill bg-espresso-dark px-8 py-3.5 font-sans text-ui-base font-medium text-surface-ivory transition-transform hover:scale-105"
          >
            <span>Explore Our Products</span>
            <span className="flex items-center" aria-hidden="true">
              <img src={chevronRightIcon} alt="" className="-mr-2.5 h-5 w-5" />
              <img src={chevronRightIcon} alt="" className="h-5 w-5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
