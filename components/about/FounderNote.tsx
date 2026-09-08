import Image from "next/image";
import Section from "@/components/ui/Section";

// Quote text and signature are placeholder — replace with your real personal message.
export default function FounderNote() {
  return (
    <Section>
      <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-xs lg:max-w-none">
          <div
            aria-hidden
            className="absolute -bottom-4 -right-4 h-full w-full rounded-full bg-accent"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-full border border-border bg-surface">
            <Image
              src="/founder.png"
              alt="Founder of Bucky AI"
              fill
              sizes="(min-width: 1024px) 320px, 320px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Founder&apos;s Note
          </span>
          <blockquote className="mt-5 font-display text-xl font-medium leading-relaxed text-navy sm:text-2xl">
            Technology has evolved from floppy disks to the cloud and now to
            intelligent systems that are reshaping how businesses operate.
            Bucky AI began as a one-person vision, driven by a simple belief:
            the next transformation is already underway. We&apos;re here to help
            businesses move beyond simply keeping up with technology—to harness
            intelligence, build what&apos;s next, and shape the future.
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-muted">
            &mdash; Founder, Bucky AI
          </p>
        </div>
      </div>
    </Section>
  );
}
