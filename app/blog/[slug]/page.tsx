import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import Section from "@/components/ui/Section";
import { getPostBySlug } from "@/lib/blog-store";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={new Date(post.date).toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      />

      <Section>
        <article className="mx-auto max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          <ReactMarkdown
            components={{
              h1: (props) => (
                <h2
                  className="!mt-10 font-display text-2xl font-semibold text-navy first:!mt-0"
                  {...props}
                />
              ),
              h2: (props) => (
                <h2
                  className="!mt-10 font-display text-xl font-semibold text-navy first:!mt-0"
                  {...props}
                />
              ),
              h3: (props) => (
                <h3
                  className="!mt-8 font-display text-lg font-semibold text-navy first:!mt-0"
                  {...props}
                />
              ),
              p: (props) => <p className="leading-relaxed" {...props} />,
              ul: (props) => <ul className="list-disc space-y-2 pl-5" {...props} />,
              ol: (props) => <ol className="list-decimal space-y-2 pl-5" {...props} />,
              a: (props) => (
                <a
                  className="font-medium text-navy underline underline-offset-4 hover:text-accent"
                  {...props}
                />
              ),
              strong: (props) => <strong className="font-semibold text-navy" {...props} />,
              blockquote: (props) => (
                <blockquote
                  className="border-l-2 border-accent pl-4 italic text-navy/80"
                  {...props}
                />
              ),
              code: (props) => (
                <code
                  className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-navy"
                  {...props}
                />
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </article>
      </Section>

      <CtaBand />
    </>
  );
}
