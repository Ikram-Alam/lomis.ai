import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { values } from "@/lib/data/about";

export default function Values() {
  return (
    <Section className="bg-surface">
      <SectionHeading eyebrow="Values" title="What we hold ourselves to" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
          <Card key={value.name}>
            <h3 className="font-display text-lg font-semibold text-navy">
              {value.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {value.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
