import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { deliveryProcess } from "@/lib/data/services";

export default function ProcessSteps() {
  return (
    <Section className="bg-surface">
      <SectionHeading eyebrow="Our Approach" title="How we deliver" />
      <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {deliveryProcess.map((item, index) => (
          <li key={item.step}>
            <span className="font-display text-2xl font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display text-base font-semibold text-navy">
              {item.step}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
