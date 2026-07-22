import Link from "next/link";
import { notFound } from "next/navigation";
import EditPostForm from "@/components/ikram/EditPostForm";
import Container from "@/components/ui/Container";
import { getPostBySlug } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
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
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link href="/ikram" className="text-sm font-medium text-muted hover:text-navy">
          &larr; Back to Blog Dashboard
        </Link>

        <div className="mt-6 max-w-2xl">
          <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Edit Post
          </h1>
          <div className="mt-6">
            <EditPostForm key={post.slug} post={post} />
          </div>
        </div>
      </Container>
    </div>
  );
}
