import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { getProjectBySlug } from "@/lib/portfolio-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.outcome,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow={project.industry} title={project.title} />

      {project.imageUrl && (
        <Section className="pb-0 sm:pb-0 lg:pb-0">
          <div className="clip-corner relative aspect-[21/9] w-full overflow-hidden">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </div>
        </Section>
      )}

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 lg:space-y-10">
            <div>
              <h2 className="font-display text-xl font-semibold text-navy">
                The Challenge
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.challenge}
              </p>
            </div>
            <div className="mt-10 lg:mt-0">
              <h2 className="font-display text-xl font-semibold text-navy">
                The Solution
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.solution}
              </p>
            </div>
            <div className="mt-10 lg:mt-0">
              <h2 className="font-display text-xl font-semibold text-navy">
                The Outcome
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="clip-corner-sm mb-8 inline-flex items-center justify-center bg-navy px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-navy-2"
              >
                Visit Project &rarr;
              </a>
            )}
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
              Technologies
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border px-3 py-1 text-xs font-medium text-navy"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Have a similar challenge?"
        description="Let's talk about what it would take to solve it."
        ctaLabel="Let's Talk"
      />
    </>
  );
}
