import type { Metadata } from "next";
import { LegalSection } from "@/components/shared/LegalContent";
import Section from "@/components/ui/Section";
import PageHero from "@/components/shared/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Locus Cloud collects, uses and protects your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: 2026" />
      <Section>
        <div className="mx-auto max-w-2xl">
          <LegalSection title="Information We Collect">
            <p>
              When you use our contact form, product waitlist, or otherwise
              reach out to us, we collect the information you provide
              directly — such as your name, email address, company name, and
              the contents of your message.
            </p>
            <p>
              We do not sell your personal information to third parties.
            </p>
          </LegalSection>

          <LegalSection title="How We Use Your Information">
            <p>
              We use the information you provide to respond to your
              inquiries, deliver the services you request, and — only if you
              opt in — notify you about product updates.
            </p>
          </LegalSection>

          <LegalSection title="Third-Party Services">
            <p>
              We use third-party services to operate this site, including
              form-processing providers to handle contact and waitlist
              submissions. These providers process data on our behalf and
              are bound by their own privacy and security practices.
            </p>
          </LegalSection>

          <LegalSection title="Data Retention">
            <p>
              We retain information you submit for as long as necessary to
              respond to your inquiry or provide our services, unless a
              longer retention period is required by law.
            </p>
          </LegalSection>

          <LegalSection title="Your Rights">
            <p>
              You may request access to, correction of, or deletion of your
              personal information at any time by contacting us.
            </p>
          </LegalSection>

          <LegalSection title="Contact Us">
            <p>
              Questions about this policy can be sent to{" "}
              <a href="mailto:ikramalam515@gmail.com" className="text-navy underline underline-offset-4">
                ikramalam515@gmail.com
              </a>
              .
            </p>
          </LegalSection>
        </div>
      </Section>
    </>
  );
}
