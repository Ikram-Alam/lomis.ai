import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import EmailCapture from "@/components/shared/EmailCapture";
import PageHero from "@/components/shared/PageHero";
import ProductLaunchSplit from "@/components/products/ProductLaunchSplit";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Products built from Locus Cloud's real deployed research — across education, finance, MIS, ML, automation and cloud. Coming soon.",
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
        <ProductLaunchSplit />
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
