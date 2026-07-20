import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Section from "@/components/ui/Section";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your challenge — let's build your next orbit.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build your next orbit"
        description="Tell us about your challenge — we'll tell you how we'd solve it."
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <div className="space-y-8 border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
                Email
              </h2>
              <a
                href="mailto:ikramalam515@gmail.com"
                className="mt-2 block text-sm font-medium text-navy hover:text-accent"
              >
                ikramalam515@gmail.com
              </a>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">
                Social
              </h2>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm font-medium text-navy hover:text-accent"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
