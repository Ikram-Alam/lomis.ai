import Link from "next/link";
import ProjectCard from "@/components/portfolio/ProjectCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getActiveProjects } from "@/lib/portfolio-store";

export default async function FeaturedWork() {
  const projects = (await getActiveProjects()).slice(0, 3);

  if (projects.length === 0) {
    return null;
  }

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
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
