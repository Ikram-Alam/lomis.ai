import { productLaunches, productStages, type ProductLaunch } from "@/lib/data/products";

function LockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <rect
        x="5"
        y="11"
        width="14"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 11V7.5a4 4 0 0 1 8 0V11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="15" r="1.4" fill="currentColor" />
    </svg>
  );
}

function StageTracker({ currentStage }: { currentStage: ProductLaunch["currentStage"] }) {
  const currentIndex = productStages.indexOf(currentStage);

  return (
    <div className="mt-8">
      <div className="flex items-center">
        {productStages.map((stage, index) => {
          const isDone = index < currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <div key={stage} className="flex flex-1 items-center last:flex-none">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
                  isDone
                    ? "border-accent bg-accent text-accent-foreground"
                    : isCurrent
                      ? "border-accent text-accent"
                      : "border-border text-muted"
                }`}
              >
                {isDone ? "✓" : index + 1}
              </div>
              {index < productStages.length - 1 && (
                <div
                  className={`h-px flex-1 ${isDone ? "bg-accent" : "bg-border"}`}
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between">
        {productStages.map((stage, index) => (
          <span
            key={stage}
            className={`text-[11px] font-semibold uppercase tracking-wide ${
              index === currentIndex ? "text-navy" : "text-muted"
            }`}
          >
            {stage}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductColumn({ product }: { product: ProductLaunch }) {
  return (
    <div className="relative flex flex-col p-8 sm:p-10 lg:p-12">
      <div className="clip-corner-sm absolute right-6 top-6 flex items-center gap-1.5 bg-navy px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white sm:right-8 lg:right-10">
        <LockIcon className="h-3.5 w-3.5" />
        {product.badge}
      </div>

      <span className="text-sm font-semibold uppercase tracking-widest text-accent">
        {product.eyebrow}
      </span>
      <h3 className="mt-3 max-w-xs font-display text-2xl font-semibold leading-tight text-navy sm:text-3xl">
        {product.name}
      </h3>
      <p className="mt-3 text-sm font-medium leading-relaxed text-navy/70 sm:text-base">
        {product.tagline}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
        {product.description}
      </p>

      <ul className="mt-6 space-y-2.5">
        {product.hints.map((hint) => (
          <li key={hint} className="flex items-start gap-2.5 text-sm text-muted">
            <span
              aria-hidden
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent"
            />
            {hint}
          </li>
        ))}
      </ul>

      <StageTracker currentStage={product.currentStage} />

      <div className="relative mt-8 flex-1 overflow-hidden clip-corner-sm border border-border bg-background">
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col gap-3 p-6 opacity-50 blur-[2px]"
        >
          <div className="h-3 w-2/3 rounded bg-border" />
          <div className="h-3 w-1/2 rounded bg-border" />
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="h-14 rounded bg-border" />
            <div className="h-14 rounded bg-border" />
            <div className="h-14 rounded bg-border" />
          </div>
          <div className="h-3 w-full rounded bg-border" />
          <div className="h-3 w-4/5 rounded bg-border" />
        </div>
        <div className="relative flex min-h-[140px] items-center justify-center py-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="clip-corner-sm flex h-11 w-11 items-center justify-center bg-navy text-white">
              <LockIcon className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              Preview Locked
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductLaunchSplit() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-56 w-56 -rotate-12 bg-navy/5 sm:h-72 sm:w-72"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }}
      />
      <div className="clip-corner relative grid grid-cols-1 divide-y divide-border border border-border bg-surface lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {productLaunches.map((product) => (
          <ProductColumn key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
