import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";

export default function MissionVision() {
  return (
    <Section className="bg-surface">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card>
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Mission
          </span>
          <p className="mt-4 font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
            Build intelligent, scalable and reliable technology that helps
            businesses thrive in the AI era.
          </p>
        </Card>
        <Card>
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Vision
          </span>
          <p className="mt-4 font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
            To be the delivery partner enterprises trust to turn AI research
            into production systems — not pilots that never ship.
          </p>
        </Card>
      </div>
    </Section>
  );
}
