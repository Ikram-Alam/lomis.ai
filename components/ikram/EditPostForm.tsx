"use client";

import { useActionState } from "react";
import { updateBlogPost } from "@/app/ikram/actions";
import { blogCategories } from "@/lib/data/blog";
import type { StoredBlogPost } from "@/lib/blog-store";

const initialState = { error: null as string | null };

export default function EditPostForm({ post }: { post: StoredBlogPost }) {
  const [state, formAction, pending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) =>
      updateBlogPost(post.slug, prevState, formData),
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="text-sm font-medium text-navy">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post.title}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="category" className="text-sm font-medium text-navy">
          Category
        </label>
        <select
          id="category"
          name="category"
          required
          defaultValue={post.category}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        >
          {blogCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="excerpt" className="text-sm font-medium text-navy">
          Excerpt
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          rows={2}
          defaultValue={post.excerpt}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="content" className="text-sm font-medium text-navy">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={16}
          defaultValue={post.content}
          className="mt-2 w-full border border-border bg-surface px-4 py-3 font-mono text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
