import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { engagementModels } from "@/lib/data/engagement-models";

export default function EngagementModels() {
  return (
    <Section>
      <SectionHeading eyebrow="How We Work" title="Engagement models built to fit" />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {engagementModels.map((model) => (
          <Card key={model.name}>
            <h3 className="font-display text-lg font-semibold text-navy">
              {model.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {model.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
