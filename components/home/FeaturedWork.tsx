import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { caseStudies } from "@/lib/data/case-studies";

export default function FeaturedWork() {
  return (
    <Section>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Featured Work"
          title="Proof, not promises"
          description="A sample of the systems we've researched, built and deployed."
        />
        <Link
          href="/portfolio"
          className="shrink-0 text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
        >
          View full portfolio &rarr;
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((project) => (
          <Link key={project.slug} href={`/portfolio/${project.slug}`}>
            <Card className="h-full">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                {project.industry}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.outcome}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
