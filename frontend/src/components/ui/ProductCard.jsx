import heartOutlineIcon from '../../assets/icon-heart-outline.svg';

export default function ProductCard({
  product,
  onToggleBookmark,
  onSelectProduct,
  isBookmarking = false,
}) {
  const { id, name, description, priceFormatted, imageUrl, isBookmarked } =
    product;

  return (
    <article className="flex flex-col gap-4 rounded-card border border-cream-border bg-cream-surface p-4 shadow-card">
      <div className="relative h-72 w-full overflow-hidden rounded-media bg-surface-placeholder sm:h-80">
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          onClick={() => onToggleBookmark(id)}
          disabled={isBookmarking}
          aria-pressed={isBookmarked}
          aria-label={
            isBookmarked
              ? `Hapus ${name} dari favorit`
              : `Simpan ${name} ke favorit`
          }
          className={`absolute right-3.5 top-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-pill transition-transform hover:scale-105 disabled:cursor-wait disabled:opacity-70 ${
            isBookmarked
              ? 'bg-roast-deep text-surface-white'
              : 'bg-espresso-dark/40 text-surface-white hover:bg-espresso-dark/60'
          }`}
        >
          {isBookmarked ? (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <img src={heartOutlineIcon} alt="" className="h-6 w-6" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-sans text-2xl font-semibold leading-tight text-espresso-dark">
            {name}
          </h3>
          <p className="line-clamp-2 font-sans text-body font-normal text-roast-deep">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="font-ui text-price font-semibold text-roast-deep">
            {priceFormatted}
          </span>
          <button
            type="button"
            onClick={() => onSelectProduct?.(id)}
            className="cursor-pointer rounded-button bg-roast-deep px-6 py-2.5 font-ui text-cta-sm font-medium text-surface-white transition-opacity hover:opacity-90"
          >
            See Detail
          </button>
        </div>
      </div>
    </article>
  );
}
