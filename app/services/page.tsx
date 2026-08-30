import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { services } from "@/lib/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "AI & data science, agentic automation, enterprise systems, software development, cloud engineering and more — full-spectrum capability, one delivery team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-spectrum capability, one delivery team"
        description="From AI research to enterprise systems, every engagement is built to move a real business outcome forward."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="h-full">
                <h2 className="font-display text-xl font-semibold text-navy">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-navy underline underline-offset-4">
                  Learn more &rarr;
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Not sure which service you need?"
        description="Tell us the problem, and we'll tell you which parts of Locus Cloud apply."
        ctaLabel="Talk to Us"
      />
    </>
  );
}
