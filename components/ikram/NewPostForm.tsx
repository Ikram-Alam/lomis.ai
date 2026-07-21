"use client";

import { useActionState, useRef } from "react";
import { createBlogPost } from "@/app/ikram/actions";
import { blogCategories } from "@/lib/data/blog";

const initialState = { error: null as string | null };

export default function NewPostForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, pending] = useActionState(
    async (prevState: typeof initialState, formData: FormData) => {
      const result = await createBlogPost(prevState, formData);
      if (!result.error) {
        formRef.current?.reset();
      }
      return result;
    },
    initialState
  );

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="text-sm font-medium text-navy">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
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
          defaultValue=""
          className="mt-2 w-full border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-navy"
        >
          <option value="" disabled>
            Select a category
          </option>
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
          placeholder="One or two sentences shown on the blog listing page."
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
          rows={12}
          placeholder="Write in Markdown — headings, **bold**, links, lists all supported."
          className="mt-2 w-full border border-border bg-surface px-4 py-3 font-mono text-sm text-foreground outline-none focus:border-navy"
        />
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="clip-corner-sm bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-2 disabled:opacity-60"
      >
        {pending ? "Publishing..." : "Publish Post"}
      </button>
    </form>
  );
}
