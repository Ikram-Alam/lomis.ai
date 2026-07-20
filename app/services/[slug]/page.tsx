import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProcessSteps from "@/components/services/ProcessSteps";
import Section from "@/components/ui/Section";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { services } from "@/lib/data/services";
import { SITE_NAME, SITE_URL, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    serviceType: service.name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero eyebrow="Services" title={service.name} description={service.description} />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy">
              What&apos;s included
            </h2>
            <ul className="mt-6 space-y-4">
              {service.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-l-0 border-border pt-8 lg:border-l lg:pl-12 lg:pt-0">
            <h2 className="font-display text-xl font-semibold text-navy">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Tell us about your challenge and we&apos;ll walk you through how
              our {service.name.toLowerCase()} work applies to it.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-accent"
            >
              Start a conversation &rarr;
            </Link>
          </div>
        </div>
      </Section>

      <ProcessSteps />

      <CtaBand />
    </>
  );
}
