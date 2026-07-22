import Link from "next/link";
import { deleteBlogPost } from "@/app/ikram/actions";
import DashboardNav from "@/components/ikram/DashboardNav";
import DeleteButton from "@/components/ikram/DeleteButton";
import NewPostForm from "@/components/ikram/NewPostForm";
import Container from "@/components/ui/Container";
import { getAllPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const posts = await getAllPosts();

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <DashboardNav active="blog" />

        <div className="mt-8">
          <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Blog Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Publish and manage posts on{" "}
            <Link href="/blog" className="underline underline-offset-4">
              /blog
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              Published Posts ({posts.length})
            </h2>
            <div className="mt-4 space-y-3">
              {posts.length === 0 && (
                <p className="text-sm text-muted">No posts yet — publish your first one.</p>
              )}
              {posts.map((post) => (
                <div
                  key={post.slug}
                  className="clip-corner-sm flex items-start justify-between gap-4 border border-border bg-surface p-4"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {post.category}
                    </span>
                    <h3 className="mt-1 font-medium text-navy">{post.title}</h3>
                    <p className="mt-1 text-xs text-muted">
                      {new Date(post.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <Link
                      href={`/ikram/blog/${post.slug}`}
                      prefetch={false}
                      className="text-sm font-medium text-navy hover:underline"
                    >
                      Edit
                    </Link>
                    <form action={deleteBlogPost.bind(null, post.slug)}>
                      <DeleteButton />
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">New Post</h2>
            <div className="mt-4">
              <NewPostForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
