"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import ProjectCard from "@/components/portfolio/ProjectCard";
import type { Project } from "@/lib/portfolio-store";

export default function CaseStudyGrid({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
    [projects]
  );
  const initialIndustry = searchParams.get("industry");
  const [active, setActive] = useState(
    initialIndustry && industries.includes(initialIndustry) ? initialIndustry : "All"
  );

  const filtered =
    active === "All" ? projects : projects.filter((project) => project.industry === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            type="button"
            onClick={() => setActive(industry)}
            className={`clip-corner-sm px-4 py-2 text-sm font-medium transition-colors ${
              active === industry
                ? "bg-navy text-white"
                : "border border-border bg-surface text-navy hover:border-navy"
            }`}
          >
            {industry}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {projects.length === 0 && (
        <p className="mt-10 text-sm text-muted">
          No projects published yet — check back soon.
        </p>
      )}
    </div>
  );
}
