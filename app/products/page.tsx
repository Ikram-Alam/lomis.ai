import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import EmailCapture from "@/components/shared/EmailCapture";
import PageHero from "@/components/shared/PageHero";
import { productDomains } from "@/lib/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Products built from Lomis.AI's real deployed research — across education, finance, MIS, ML, automation and cloud. Coming soon.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Coming Soon"
        title="Built from Research. Designed for Impact."
        description="High-standard, problem-solving products emerging from our real deployed research — across education, finance, MIS, ML, automation and cloud."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productDomains.map((domain) => (
            <Card key={domain.name}>
              <span
                aria-hidden
                className="inline-block h-2.5 w-2.5 rotate-45 bg-accent"
              />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                {domain.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {domain.teaser}
              </p>
              <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
                Coming Soon
              </span>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-navy text-white" containerClassName="text-center">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          Be the first to know when we launch.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
          No spam — just a note when there&apos;s something real to see.
        </p>
        <div className="mt-8 flex justify-center">
          <EmailCapture source="products-waitlist" />
        </div>
      </Section>
    </>
  );
}
