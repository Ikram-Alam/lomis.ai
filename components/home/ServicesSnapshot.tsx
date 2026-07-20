import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/services";

export default function ServicesSnapshot() {
  return (
    <Section>
      <SectionHeading
        eyebrow="What We Do"
        title="Full-spectrum capability, one delivery team"
        description="From AI research to enterprise systems, every engagement is built to move a real business outcome forward."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`}>
            <Card className="h-full">
              <h3 className="font-display text-lg font-semibold text-navy">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.summary}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
