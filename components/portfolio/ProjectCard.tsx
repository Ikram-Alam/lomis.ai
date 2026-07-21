import Image from "next/image";
import Link from "next/link";
import Card from "@/components/ui/Card";
import type { Project } from "@/lib/portfolio-store";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/portfolio/${project.slug}`}>
      <Card className="h-full">
        {project.imageUrl && (
          <div className="relative -mx-6 -mt-6 mb-6 aspect-video overflow-hidden bg-surface sm:-mx-8 sm:-mt-8 sm:mb-8">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
          {project.industry}
        </span>
        <h3 className="mt-3 font-display text-lg font-semibold text-navy">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.outcome}</p>
      </Card>
    </Link>
  );
}
