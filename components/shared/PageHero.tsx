import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-56 w-56 -rotate-12 bg-navy/5 sm:h-72 sm:w-72"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }}
      />
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="animate-orbit-spin absolute -right-10 top-6 h-32 w-32 text-navy/10 sm:h-44 sm:w-44"
      >
        <ellipse cx="100" cy="100" rx="95" ry="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <Container className="relative py-16 sm:py-24">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-navy sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
