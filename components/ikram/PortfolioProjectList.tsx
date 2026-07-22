"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import {
  deleteProjectPosting,
  reorderProjects,
  toggleProjectActive,
} from "@/app/ikram/portfolio-actions";
import DeleteButton from "@/components/ikram/DeleteButton";
import type { Project } from "@/lib/portfolio-store";

export default function PortfolioProjectList({ projects: initial }: { projects: Project[] }) {
  const [projects, setProjects] = useState(initial);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [isSaving, startTransition] = useTransition();

  // Re-sync when the server list changes for reasons other than our own
  // drag-reorder (a new project posted, hidden, or deleted elsewhere).
  useEffect(() => {
    setProjects(initial);
  }, [initial]);

  function handleDrop(targetIndex: number) {
    if (dragIndex === null || dragIndex === targetIndex) {
      setDragIndex(null);
      return;
    }

    const reordered = [...projects];
    const [moved] = reordered.splice(dragIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    setProjects(reordered);
    setDragIndex(null);

    startTransition(() => {
      reorderProjects(reordered.map((project) => project.id));
    });
  }

  if (projects.length === 0) {
    return <p className="text-sm text-muted">No projects yet — post your first one.</p>;
  }

  return (
    <div className="mt-4 space-y-3">
      <p className="text-xs text-muted">
        Drag a project by its handle to change its order on /portfolio.
        {isSaving && " Saving..."}
      </p>
      {projects.map((project, index) => (
        <div
          key={project.id}
          draggable
          onDragStart={(event) => {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", String(project.id));
            setDragIndex(index);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
          }}
          onDrop={(event) => {
            event.preventDefault();
            handleDrop(index);
          }}
          onDragEnd={() => setDragIndex(null)}
          className={`clip-corner-sm flex items-start gap-3 border border-border bg-surface p-4 transition-opacity ${
            dragIndex === index ? "opacity-40" : ""
          }`}
        >
          <span
            className="mt-1 shrink-0 cursor-grab select-none text-lg leading-none text-muted active:cursor-grabbing"
            title="Drag to reorder"
            aria-hidden
          >
            ⠿
          </span>

          <div className="flex flex-1 items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                {project.industry}
              </span>
              <h3 className="mt-1 font-medium text-navy">
                <Link
                  href={`/ikram/portfolio/${project.id}`}
                  prefetch={false}
                  className="hover:underline"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-xs text-muted">
                {project.imageUrl ? "Has image" : "No image"}
              </p>
              <span
                className={`mt-2 inline-block text-xs font-medium ${
                  project.isActive ? "text-green-700" : "text-muted"
                }`}
              >
                {project.isActive ? "Live on /portfolio" : "Hidden"}
              </span>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <Link
                href={`/ikram/portfolio/${project.id}`}
                prefetch={false}
                className="text-sm font-medium text-navy hover:underline"
              >
                Edit
              </Link>
              <form action={toggleProjectActive.bind(null, project.id, !project.isActive)}>
                <button type="submit" className="text-sm font-medium text-navy hover:underline">
                  {project.isActive ? "Hide" : "Publish"}
                </button>
              </form>
              <form action={deleteProjectPosting.bind(null, project.id)}>
                <DeleteButton confirmText="Delete this project? This can't be undone." />
              </form>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
