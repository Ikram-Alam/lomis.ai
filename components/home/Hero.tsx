import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -left-24 -top-24 h-72 w-72 rotate-12 bg-navy/5 sm:h-96 sm:w-96"
        style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-32">
        <div>
          {/* <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            AI-First Technology Company
          </span> */}
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Engineering the Next Orbit of Intelligence
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            We turn ideas into scalable, intelligent, future-ready solutions —
            combining human expertise with AI to build software that solves
            today&apos;s problems and tomorrow&apos;s opportunities.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact" variant="primary">
              Start a Project
            </Button>
            <Button href="/portfolio" variant="secondary">
              Explore Our Work
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-72 sm:w-72 lg:h-96 lg:w-96">
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="animate-orbit-spin absolute inset-0 h-full w-full text-navy/15"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="95"
              ry="38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <Image
            src="/lomis-logo-mark.png"
            alt="Locus Cloud orbit mark"
            width={220}
            height={220}
            priority
            className="relative w-2/3 max-w-[220px]"
          />
        </div>
      </Container>
    </section>
  );
}
