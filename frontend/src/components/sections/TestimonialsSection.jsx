import { useState } from 'react';
import { useTestimonials } from '../../hooks/useTestimonials';
import starsIcon from '../../assets/icon-stars.svg';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function TestimonialsSection() {
  const { testimonials, status, error, refetch } = useTestimonials();
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20"
    >
      <div className="mb-12 flex flex-col items-center gap-2 text-center">
        <p className="font-accent text-section-title text-espresso-dark">
          Come and Join
        </p>
        <h2 className="font-display text-section-title font-semibold uppercase tracking-section text-espresso-dark">
          Our Happy Customers
        </h2>
      </div>

      {status === 'loading' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-card border-2 border-espresso-border bg-cream-card p-7"
            >
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 rounded-pill bg-surface-placeholder" />
                <div className="space-y-2">
                  <div className="h-4 w-28 rounded bg-surface-placeholder" />
                  <div className="h-3 w-20 rounded bg-surface-placeholder" />
                </div>
              </div>
              <div className="mt-6 h-14 w-full rounded bg-surface-placeholder" />
            </div>
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-card border-2 border-espresso-border bg-cream-card p-8 text-center">
          <p className="font-sans text-body text-roast-deep">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-4 cursor-pointer rounded-button bg-espresso-dark px-6 py-2.5 font-ui text-cta-sm font-medium text-surface-ivory transition-opacity hover:opacity-90"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {status === 'ready' && testimonials.length === 0 && (
        <div className="rounded-card border-2 border-espresso-border bg-cream-card p-10 text-center">
          <p className="font-sans text-body text-coffee-muted">
            Belum ada testimoni pelanggan yang tersedia saat ini.
          </p>
        </div>
      )}

      {status === 'ready' && testimonials.length > 0 && (
        <>
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => {
              const isFeatured = index === activeIndex;

              return (
                <article
                  key={item.id}
                  className={`rounded-card border-2 border-espresso-border bg-cream-card p-7 shadow-card transition-all ${
                    isFeatured
                      ? 'md:scale-105 md:py-9'
                      : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-pill bg-espresso-dark font-display text-lg font-bold text-surface-white"
                      >
                        {getInitials(item.name)}
                      </div>
                      <div>
                        <h3 className="font-ui text-body font-semibold text-espresso-dark">
                          {item.name}
                        </h3>
                        <p className="font-ui text-cta-sm font-semibold text-espresso-muted">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <img
                      src={starsIcon}
                      alt={`Rating ${item.rating} dari 5 bintang`}
                      className="h-5 w-auto shrink-0"
                    />
                  </div>

                  <p className="mt-5 font-ui text-sm font-medium leading-relaxed text-espresso-dark">
                    {item.quote}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2.5">
            {testimonials.map((item, index) => {
              const isCurrent = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Pilih testimoni ${item.name}`}
                  aria-pressed={isCurrent}
                  className={`h-3 w-3 cursor-pointer rounded-pill transition-colors ${
                    isCurrent ? 'bg-espresso-dark' : 'bg-espresso-border'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
