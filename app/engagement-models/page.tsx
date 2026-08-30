import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { engagementModels } from "@/lib/data/engagement-models";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Engagement Models",
  description: "How to work with Locus Cloud — B2B, B2B2P and partnership models.",
  path: "/engagement-models",
});

export default function EngagementModelsPage() {
  return (
    <>
      <PageHero
        eyebrow="How We Work"
        title="Engagement models built to fit"
        description="Every relationship with Locus Cloud starts differently. Here's how to find the one that fits."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {engagementModels.map((model) => (
            <Card key={model.slug} className="flex h-full flex-col">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                {model.tagline}
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-navy">
                {model.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {model.description}
              </p>

              <div className="mt-5 border-t border-border pt-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Best for
                </p>
                <p className="mt-2 text-sm text-muted">{model.bestFor}</p>
              </div>

              <ul className="mt-5 space-y-2">
                {model.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-6 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
              >
                Discuss this model &rarr;
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Not sure which model fits?"
        description="Tell us how you'd like to work with us and we'll figure it out together."
        ctaLabel="Talk to Us"
      />
    </>
  );
}
