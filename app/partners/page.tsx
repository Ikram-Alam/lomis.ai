import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { partnerBenefits } from "@/lib/data/partners";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Partners",
  description: "How Locus Cloud's growing network of partners, developers and innovators extends delivery capability.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners & Ecosystem"
        title="A growing network of partners, developers and innovators"
        description="We don't build alone. Our partner network extends what we can deliver, and who we can deliver it to."
      />

      <Section>
        <SectionHeading eyebrow="Why Partner With Us" title="What partners get" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {partnerBenefits.map((benefit) => (
            <Card key={benefit.title}>
              <h3 className="font-display text-lg font-semibold text-navy">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Become a Partner"
        description="Tell us about your organization and where you think we'd fit together."
        ctaLabel="Get in Touch"
      />
    </>
  );
}
