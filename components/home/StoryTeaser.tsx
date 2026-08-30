import Link from "next/link";
import Section from "@/components/ui/Section";

export default function StoryTeaser() {
  return (
    <Section className="bg-surface">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          The Locus Cloud Story
        </span>
        <p className="mt-4 font-display text-2xl font-medium leading-snug text-navy sm:text-3xl">
          From floppy disks, to the cloud, to intelligent systems — we&apos;ve
          watched technology evolve firsthand, and we&apos;re building
          what comes next.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
        >
          Read our full story &rarr;
        </Link>
      </div>
    </Section>
  );
}
