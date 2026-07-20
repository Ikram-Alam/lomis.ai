import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/data/about";

export default function StoryTimeline() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our Story"
        title="Floppy disks, to the cloud, to intelligent systems"
        description="We've watched technology evolve firsthand — and we're building what comes next."
      />

      <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-2 hidden h-px bg-border lg:block"
        />
        {timeline.map((stop) => (
          <div key={stop.title} className="relative">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                {stop.year}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold text-navy">
              {stop.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {stop.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
