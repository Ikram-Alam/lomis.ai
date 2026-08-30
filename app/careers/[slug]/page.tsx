import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ApplicationForm from "@/components/careers/ApplicationForm";
import PageHero from "@/components/shared/PageHero";
import Section from "@/components/ui/Section";
import { getJobBySlug } from "@/lib/jobs-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return {};
  return buildMetadata({
    title: job.title,
    description: `${job.title} — ${job.location}, ${job.employmentType} at Locus Cloud.`,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={job.department}
        title={job.title}
        description={`${job.location} · ${job.employmentType}`}
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <article className="space-y-4 whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
            {job.description}
          </article>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              Apply for this role
            </h2>
            <div className="mt-4">
              <ApplicationForm slug={job.slug} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
