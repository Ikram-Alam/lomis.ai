import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { values } from "@/lib/data/about";
import { getActiveJobs } from "@/lib/jobs-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: "Why work at Locus Cloud, and how to reach us about future openings.",
  path: "/careers",
});

export default async function CareersPage() {
  const jobs = await getActiveJobs();

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Help us build what comes next"
        description="We're a small, AI-first team that treats every engagement as a chance to build something that actually ships."
      />

      <Section>
        <SectionHeading eyebrow="Life at Locus Cloud" title="How we work" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <Card key={value.name}>
              <h3 className="font-display text-lg font-semibold text-navy">
                {value.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Open Positions
          </span>
          <h2 className="mt-3 font-display text-2xl font-semibold text-navy sm:text-3xl">
            {jobs.length > 0
              ? "Current openings"
              : "No open roles right now — but we're always looking for talent."}
          </h2>
          {jobs.length === 0 && (
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              If you think you'd be a good fit for where Locus Cloud is headed,
              send us your CV. We read every one.
            </p>
          )}
        </div>

        {jobs.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {jobs.map((job) => (
              <Link key={job.slug} href={`/careers/${job.slug}`}>
                <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {job.department}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-navy">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {job.location} &middot; {job.employmentType}
                    </p>
                  </div>
                  <span className="clip-corner-sm shrink-0 bg-navy px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-navy-2">
                    View role
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </Section>

      <CtaBand
        title="Think you're a fit?"
        description="Send us your CV and tell us why."
        ctaLabel="Get in Touch"
      />
    </>
  );
}
