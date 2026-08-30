import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { researchAreas } from "@/lib/data/research";
import { buildMetadata } from "@/lib/seo";
import ProductsTeaser from "@/components/home/ProductsTeaser";

export const metadata: Metadata = buildMetadata({
  title: "Research & Innovation",
  description:
    "How Locus Cloud's research pipeline turns real deployed work into products — across AI, agentic systems, automation and cloud.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title="Research that ships"
        description="We don't research for its own sake. Everything we investigate is aimed at a product or a client problem we're actually solving."
      />
      <ProductsTeaser />
      <Section>
        <SectionHeading
          eyebrow="Our Philosophy"
          title="From deployed work to real products"
          description="Our research pipeline starts with problems we're solving for clients today. What we learn there feeds directly into the product line we're building next."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {researchAreas.map((area) => (
            <Card key={area.name}>
              <h3 className="font-display text-lg font-semibold text-navy">
                {area.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {area.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-navy text-white" containerClassName="text-center">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          See where this research is headed.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
          Our product line is the output of this pipeline.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/products" variant="secondary">
            Explore Products
          </Button>
        </div>
      </Section>

      <CtaBand
        title="Have a research-grade problem?"
        description="If it needs real investigation before it needs code, we'd like to hear about it."
        ctaLabel="Talk to Us"
      />
    </>
  );
}
