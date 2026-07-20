import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="animate-orbit-spin absolute right-[-4rem] top-1/2 h-72 w-72 -translate-y-1/2 text-navy/10 sm:h-96 sm:w-96"
      >
        <ellipse cx="100" cy="100" rx="95" ry="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <Container className="relative py-24 text-center sm:text-left">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          404
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Off orbit.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:mx-0 sm:text-lg">
          This page has drifted out of range. Let&apos;s get you back on
          trajectory.
        </p>
        <div className="mt-8 flex justify-center sm:justify-start">
          <Button href="/">Return Home</Button>
        </div>
      </Container>
    </section>
  );
}
