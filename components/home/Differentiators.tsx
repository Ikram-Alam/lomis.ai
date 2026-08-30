import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { differentiators } from "@/lib/data/differentiators";

export default function Differentiators() {
  return (
    <Section className="bg-navy text-white">
      <SectionHeading
        eyebrow="Why Locus Cloud"
        title="Built differently, on purpose"
        invert
      />
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((item, index) => (
          <div key={item.title}>
            <span className="font-display text-3xl font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
