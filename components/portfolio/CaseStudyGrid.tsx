"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Card from "@/components/ui/Card";
import { caseStudies } from "@/lib/data/case-studies";

export default function CaseStudyGrid() {
  const searchParams = useSearchParams();
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(caseStudies.map((c) => c.industry)))],
    []
  );
  const initialIndustry = searchParams.get("industry");
  const [active, setActive] = useState(
    initialIndustry && industries.includes(initialIndustry) ? initialIndustry : "All"
  );

  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((project) => project.industry === active);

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
    </div>
  );
}
