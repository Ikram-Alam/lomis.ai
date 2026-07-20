import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function ProductsTeaser() {
  return (
    <Section className="bg-navy text-white">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Coming Soon
          </span>
          <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
            Built from Research. Designed for Impact.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Products emerging from our real deployed research — across
            education, finance, MIS, ML, automation and cloud.
          </p>
        </div>
        <Button href="/products" variant="secondary" className="shrink-0">
          Get Early Access
        </Button>
      </div>
    </Section>
  );
}
