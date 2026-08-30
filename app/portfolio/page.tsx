import type { Metadata } from "next";
import { Suspense } from "react";
import CaseStudyGrid from "@/components/portfolio/CaseStudyGrid";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { getActiveProjects } from "@/lib/portfolio-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "A sample of the AI, enterprise systems and automation projects Locus Cloud has researched, built and deployed.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getActiveProjects();

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Proof, not promises"
        description="A sample of the systems we've researched, built and deployed."
      />
      <Section>
        <Suspense fallback={null}>
          <CaseStudyGrid projects={projects} />
        </Suspense>
      </Section>
      <CtaBand
        title="Have a similar challenge?"
        description="Tell us what you're working on and we'll tell you how we'd approach it."
        ctaLabel="Let's Talk"
      />
    </>
  );
}
