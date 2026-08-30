import type { Metadata } from "next";
import { LegalSection } from "@/components/shared/LegalContent";
import Section from "@/components/ui/Section";
import PageHero from "@/components/shared/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms that govern your use of the Locus Cloud website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" description="Last updated: 2026" />
      <Section>
        <div className="mx-auto max-w-2xl">
          <LegalSection title="Acceptance of Terms">
            <p>
              By accessing this website, you agree to be bound by these
              terms. If you do not agree, please do not use this site.
            </p>
          </LegalSection>

          <LegalSection title="Use of This Site">
            <p>
              This website is provided for informational purposes about
              Locus Cloud&apos;s services. You agree not to misuse the site,
              attempt to disrupt its operation, or use it for any unlawful
              purpose.
            </p>
          </LegalSection>

          <LegalSection title="Intellectual Property">
            <p>
              All content on this site — including text, graphics, logos and
              the Locus Cloud brand mark — is the property of Locus Cloud and may
              not be reproduced without permission.
            </p>
          </LegalSection>

          <LegalSection title="No Warranty">
            <p>
              This site and its content are provided &ldquo;as is&rdquo;
              without warranties of any kind. Engagement terms for specific
              projects are governed separately by signed agreements between
              Locus Cloud and the client.
            </p>
          </LegalSection>

          <LegalSection title="Limitation of Liability">
            <p>
              Locus Cloud is not liable for any indirect, incidental or
              consequential damages arising from your use of this site.
            </p>
          </LegalSection>

          <LegalSection title="Changes to These Terms">
            <p>
              We may update these terms from time to time. Continued use of
              the site after changes constitutes acceptance of the updated
              terms.
            </p>
          </LegalSection>

          <LegalSection title="Contact Us">
            <p>
              Questions about these terms can be sent to{" "}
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
