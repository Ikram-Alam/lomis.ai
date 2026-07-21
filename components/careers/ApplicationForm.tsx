"use client";

import { useActionState, useRef } from "react";
import { submitApplication } from "@/app/careers/[slug]/actions";

const initialState = { error: null as string | null, success: false };

export default function ApplicationForm({ slug }: { slug: string }) {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, pending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) => {
      const result = await submitApplication(prevState, formData);
      if (result.success) {
        formRef.current?.reset();
      }
      return result;
    },
    initialState
  );

  if (state.success) {
    return (
      <div className="clip-corner border border-border bg-surface p-6 text-center sm:p-8">
        <h3 className="font-display text-lg font-semibold text-navy">
          Application received
        </h3>
        <p className="mt-2 text-sm text-muted">
          Thanks for applying — we'll be in touch if it's a fit.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <input type="hidden" name="slug" value={slug} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-medium text-navy">
          Phone <span className="text-muted">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="resume" className="text-sm font-medium text-navy">
          Resume <span className="text-muted">(PDF or Word, max 5MB)</span>
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">
          Anything else? <span className="text-muted">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
