import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import EmailCapture from "@/components/shared/EmailCapture";
import Section from "@/components/ui/Section";
import PageHero from "@/components/shared/PageHero";
import { blogCategories } from "@/lib/data/blog";
import { getAllPosts } from "@/lib/blog-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description: "AI trends, case studies, enterprise tech and company news from Locus Cloud.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllPosts();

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

        {posts.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="h-full">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                    {post.category}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-navy">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-muted">
                    {new Date(post.date).toLocaleDateString()}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </Section>

      {posts.length === 0 && (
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
