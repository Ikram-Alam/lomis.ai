"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/data/services";

type Status = "idle" | "submitting" | "success" | "error";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function ContactForm() {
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
    return (
      <div className="clip-corner border border-border bg-surface p-8">
        <h3 className="font-display text-xl font-semibold text-navy">
          Message sent.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Thanks for reaching out — we&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </Field>
        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            type="text"
            className="w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </Field>

      <Field label="Service Interest" htmlFor="service">
        <select
          id="service"
          name="service"
          defaultValue=""
          className="w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        >
          <option value="">Not sure yet</option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </Field>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong sending your message. Please try again, or
          email us directly below.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="clip-corner-sm inline-flex items-center justify-center bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-medium text-navy">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
