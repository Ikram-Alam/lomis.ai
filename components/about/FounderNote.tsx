import Section from "@/components/ui/Section";

// Placeholder note — replace with your real personal message, name and photo.
export default function FounderNote() {
  return (
    <Section>
      <div className="mx-auto max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Founder&apos;s Note
        </span>
        <blockquote className="mt-5 font-display text-xl font-medium leading-relaxed text-navy sm:text-2xl">
          &ldquo;I&apos;ve watched technology move from floppy disks to the
          cloud to intelligent systems. Lomis.AI started as a one-person
          effort because I believe that shift isn&apos;t finished — and I
          wanted to help businesses build for what&apos;s next, not just
          catch up to what&apos;s already here.&rdquo;
        </blockquote>
        <p className="mt-6 text-sm font-semibold text-muted">
          &mdash; Founder, Lomis.AI
        </p>
      </div>
    </Section>
  );
}
