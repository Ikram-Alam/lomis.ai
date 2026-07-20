import type { Metadata } from "next";
import EmailCapture from "@/components/shared/EmailCapture";
import Section from "@/components/ui/Section";
import PageHero from "@/components/shared/PageHero";
import { blogCategories, blogPosts } from "@/lib/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description: "AI trends, case studies, enterprise tech and company news from Lomis.AI.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Thinking out loud about AI and enterprise tech"
        description="AI trends, case studies, lessons learned and the occasional company update."
      />

      <Section>
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((category) => (
            <span
              key={category}
              className="clip-corner-sm border border-border bg-surface px-4 py-2 text-sm font-medium text-navy"
            >
              {category}
            </span>
          ))}
        </div>

      </Section>

      {blogPosts.length === 0 && (
        <Section className="bg-navy text-white" containerClassName="text-center">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Our first post is on the way.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
            We&apos;d rather publish nothing than publish filler. Leave your
            email and we&apos;ll let you know the moment something real goes
            up.
          </p>
          <div className="mt-8 flex justify-center">
            <EmailCapture
              source="blog-notify"
              ctaLabel="Notify Me"
              successMessage="Done — we'll let you know when we publish."
            />
          </div>
        </Section>
      )}
    </>
  );
}
