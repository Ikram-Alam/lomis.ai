import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function CtaBand({
  title = "Let's build your next orbit.",
  description = "Tell us about your challenge — we'll tell you how we'd solve it.",
  ctaLabel = "Book a Consultation",
  ctaHref = "/contact",
}: {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <Section className="bg-surface" containerClassName="text-center">
      <h2 className="font-display text-2xl font-semibold text-navy sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
        {description}
      </p>
      <div className="mt-8 flex justify-center">
        <Button href={ctaHref}>{ctaLabel}</Button>
      </div>
    </Section>
  );
}
