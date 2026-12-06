export function ProductGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-4 rounded-card border border-cream-border bg-cream-surface p-4"
        >
          <div className="h-72 w-full animate-pulse rounded-media bg-surface-placeholder sm:h-80" />
          <div className="h-7 w-2/3 animate-pulse rounded bg-surface-placeholder" />
          <div className="h-12 w-full animate-pulse rounded bg-surface-placeholder" />
          <div className="flex items-center justify-between pt-1">
            <div className="h-6 w-24 animate-pulse rounded bg-surface-placeholder" />
            <div className="h-10 w-28 animate-pulse rounded-button bg-surface-placeholder" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StatusBanner({
  title,
  message,
  actionLabel,
  onAction,
  tone = 'neutral',
}) {
  return (
    <div className="rounded-card border border-cream-border bg-cream-surface p-10 text-center">
      {title && (
        <h2 className="mb-2 font-display text-2xl font-semibold text-espresso-dark">
          {title}
        </h2>
      )}
      <p
        className={`mx-auto max-w-md font-sans text-body ${
          tone === 'error' ? 'text-roast-deep' : 'text-coffee-muted'
        }`}
      >
        {message}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 cursor-pointer rounded-pill bg-roast-deep px-7 py-2.5 font-ui text-cta-sm font-medium text-surface-white transition-opacity hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
