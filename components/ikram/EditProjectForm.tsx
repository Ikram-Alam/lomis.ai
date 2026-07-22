"use client";

import { useActionState } from "react";
import Image from "next/image";
import { updateProjectPosting } from "@/app/ikram/portfolio-actions";
import type { Project } from "@/lib/portfolio-store";

const initialState = { error: null as string | null };

export default function EditProjectForm({ project }: { project: Project }) {
  const [state, formAction, pending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) =>
      updateProjectPosting(project.id, prevState, formData),
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="text-sm font-medium text-navy">
          Project title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={project.title}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="industry" className="text-sm font-medium text-navy">
          Industry
        </label>
        <input
          id="industry"
          name="industry"
          type="text"
          required
          defaultValue={project.industry}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="challenge" className="text-sm font-medium text-navy">
          Challenge
        </label>
        <textarea
          id="challenge"
          name="challenge"
          required
          rows={3}
          defaultValue={project.challenge}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="solution" className="text-sm font-medium text-navy">
          Solution
        </label>
        <textarea
          id="solution"
          name="solution"
          required
          rows={3}
          defaultValue={project.solution}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="outcome" className="text-sm font-medium text-navy">
          Outcome
        </label>
        <textarea
          id="outcome"
          name="outcome"
          required
          rows={3}
          defaultValue={project.outcome}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="technologies" className="text-sm font-medium text-navy">
          Technologies <span className="text-muted">(comma-separated)</span>
        </label>
        <input
          id="technologies"
          name="technologies"
          type="text"
          required
          defaultValue={project.technologies.join(", ")}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="url" className="text-sm font-medium text-navy">
          Project URL <span className="text-muted">(optional)</span>
        </label>
        <input
          id="url"
          name="url"
          type="url"
          placeholder="https://..."
          defaultValue={project.url ?? ""}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-navy">Current image</label>
        {project.imageUrl ? (
          <div className="relative mt-2 aspect-video w-full max-w-xs overflow-hidden border border-border">
            <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted">No image uploaded yet.</p>
        )}
      </div>

      <div>
        <label htmlFor="image" className="text-sm font-medium text-navy">
          Replace image <span className="text-muted">(optional, max 5MB)</span>
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
