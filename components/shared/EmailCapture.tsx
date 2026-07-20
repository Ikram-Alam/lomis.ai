"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function EmailCapture({
  source,
  ctaLabel = "Get Early Access",
  successMessage = "You're on the list — we'll be in touch when we launch.",
}: {
  source: string;
  ctaLabel?: string;
  successMessage?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!FORMSPREE_ENDPOINT) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const form = event.currentTarget;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="text-sm font-medium text-accent">{successMessage}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input type="hidden" name="source" value={source} />
      <input
        type="email"
        name="email"
        required
        placeholder="you@company.com"
        className="w-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-accent sm:max-w-xs"
      />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="clip-corner-sm shrink-0 bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:brightness-95 disabled:opacity-60"
      >
        {status === "submitting" ? "Joining..." : ctaLabel}
      </button>
      {status === "error" && (
        <p className="text-sm text-white/60 sm:basis-full">
          Something went wrong — please try again shortly.
        </p>
      )}
    </form>
  );
}
