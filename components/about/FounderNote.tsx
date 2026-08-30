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
              alt="Founder of Locus Cloud"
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
            &ldquo;I&apos;ve watched technology move from floppy disks to the
            cloud to intelligent systems. Locus Cloud started as a one-person
            effort because I believe that shift isn&apos;t finished — and I
            wanted to help businesses build for what&apos;s next, not just
            catch up to what&apos;s already here.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-muted">
            &mdash; Founder, Locus Cloud
          </p>
        </div>
      </div>
    </Section>
  );
}
