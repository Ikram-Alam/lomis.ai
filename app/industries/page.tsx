import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { industries } from "@/lib/data/industries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description:
    "Industries Locus Cloud serves — education, finance, enterprise & MIS, retail, manufacturing and public sector.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for the sectors we know"
        description="Every engagement is grounded in the operational realities of your industry, not a generic template."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Card key={industry.slug}>
              <h2 className="font-display text-lg font-semibold text-navy">
                {industry.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {industry.description}
              </p>
              <Link
                href={`/portfolio?industry=${encodeURIComponent(industry.name)}`}
                className="mt-4 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
              >
                See related work &rarr;
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Don't see your industry?"
        description="We adapt our approach to your operational reality, not the other way around."
        ctaLabel="Talk to Us"
      />
    </>
  );
}
