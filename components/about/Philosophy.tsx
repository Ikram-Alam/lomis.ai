import Section from "@/components/ui/Section";

export default function Philosophy() {
  return (
    <Section className="bg-navy text-white">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Our Philosophy
        </span>
        <p className="mt-5 font-display text-2xl font-medium leading-snug sm:text-4xl">
          AI should amplify human intelligence, not replace it.
        </p>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          Every system we build starts with a person trying to make a better
          decision, faster. AI is the leverage — the judgment, context and
          accountability stay human.
        </p>
      </div>
    </Section>
  );
}
