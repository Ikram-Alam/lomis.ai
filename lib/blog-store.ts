import { del, list, put } from "@vercel/blob";

export type StoredBlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  date: string;
};

// Vercel Blob's public storage serves files with a long max-age Cache-Control
// header, and the CDN ignores query strings for cache-key purposes — so
// overwriting one fixed pathname can serve stale content indefinitely, even
// with a cache-busting query param. Instead, every write goes to a brand-new
// timestamped path (never reused, so there's nothing to ever cache-bust), and
// the previous version is deleted after the new one is confirmed written.
const POSTS_PREFIX = "blog/posts-";

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function readAll(): Promise<StoredBlogPost[]> {
  const { blobs } = await list({ prefix: POSTS_PREFIX });
  if (blobs.length === 0) return [];

  const latest = blobs.reduce((newest, blob) =>
    blob.uploadedAt > newest.uploadedAt ? blob : newest
  );

  const res = await fetch(latest.url, { cache: "no-store" });
  if (!res.ok) return [];

  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

async function writeAll(posts: StoredBlogPost[]) {
  const { blobs: previous } = await list({ prefix: POSTS_PREFIX });

  await put(`${POSTS_PREFIX}${Date.now()}.json`, JSON.stringify(posts, null, 2), {
    access: "public",
    contentType: "application/json",
  });

  await Promise.allSettled(previous.map((blob) => del(blob.url)));
}

export async function getAllPosts(): Promise<StoredBlogPost[]> {
  const posts = await readAll();
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<StoredBlogPost | null> {
  const posts = await readAll();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function createPost(input: {
  title: string;
  excerpt: string;
  category: string;
  content: string;
}): Promise<StoredBlogPost> {
  const posts = await readAll();
  const baseSlug = slugify(input.title);

  if (!baseSlug) {
    throw new Error("Title must contain at least one letter or number.");
  }

  let slug = baseSlug;
  let suffix = 2;
  while (posts.some((post) => post.slug === slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const newPost: StoredBlogPost = {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    category: input.category,
    content: input.content,
    date: new Date().toISOString(),
  };

  posts.push(newPost);
  await writeAll(posts);
  return newPost;
}

export async function updatePost(
  slug: string,
  input: {
    title: string;
    excerpt: string;
    category: string;
    content: string;
  }
): Promise<StoredBlogPost> {
  const posts = await readAll();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    throw new Error("Post not found.");
  }

  const updated: StoredBlogPost = {
    ...posts[index],
    title: input.title,
    excerpt: input.excerpt,
    category: input.category,
    content: input.content,
  };
  posts[index] = updated;
  await writeAll(posts);
  return updated;
}

export async function deletePostBySlug(slug: string): Promise<void> {
  const posts = await readAll();
  const filtered = posts.filter((post) => post.slug !== slug);
  await writeAll(filtered);
}
