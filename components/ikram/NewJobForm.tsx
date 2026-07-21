"use client";

import { useActionState, useRef } from "react";
import { createJobPosting } from "@/app/ikram/jobs-actions";
import { employmentTypes } from "@/lib/data/careers";

const initialState = { error: null as string | null };

export default function NewJobForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, pending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) => {
      const result = await createJobPosting(prevState, formData);
      if (!result.error) {
        formRef.current?.reset();
      }
      return result;
    },
    initialState
  );

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="text-sm font-medium text-navy">
          Job title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="department" className="text-sm font-medium text-navy">
            Department
          </label>
          <input
            id="department"
            name="department"
            type="text"
            required
            placeholder="e.g. Engineering"
            className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </div>
        <div>
          <label htmlFor="location" className="text-sm font-medium text-navy">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="e.g. Remote"
            className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </div>
      </div>

      <div>
        <label htmlFor="employmentType" className="text-sm font-medium text-navy">
          Employment type
        </label>
        <select
          id="employmentType"
          name="employmentType"
          required
          defaultValue=""
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        >
          <option value="" disabled>
            Select a type
          </option>
          {employmentTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium text-navy">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={10}
          placeholder="Role responsibilities, requirements, etc."
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Posting..." : "Post Job"}
      </button>
    </form>
  );
}
