"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSession,
  destroySession,
  isAuthenticated,
  verifyCredentials,
} from "@/lib/auth";
import { createPost, deletePostBySlug, updatePost } from "@/lib/blog-store";

export async function login(_prevState: unknown, formData: FormData) {
  const id = formData.get("id")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  if (!verifyCredentials(id, password)) {
    return { error: "Incorrect ID or password." };
  }

  await createSession();
  redirect("/ikram");
}

export async function logout() {
  await destroySession();
  redirect("/ikram/login");
}

export async function createBlogPost(_prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const title = formData.get("title")?.toString().trim() ?? "";
  const excerpt = formData.get("excerpt")?.toString().trim() ?? "";
  const category = formData.get("category")?.toString().trim() ?? "";
  const content = formData.get("content")?.toString().trim() ?? "";

  if (!title || !excerpt || !category || !content) {
    return { error: "All fields are required." };
  }

  try {
    await createPost({ title, excerpt, category, content });
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create post." };
  }

  revalidatePath("/ikram");
  revalidatePath("/blog");
  return { error: null };
}

export async function updateBlogPost(slug: string, _prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const title = formData.get("title")?.toString().trim() ?? "";
  const excerpt = formData.get("excerpt")?.toString().trim() ?? "";
  const category = formData.get("category")?.toString().trim() ?? "";
  const content = formData.get("content")?.toString().trim() ?? "";

  if (!title || !excerpt || !category || !content) {
    return { error: "All fields are required." };
  }

  try {
    await updatePost(slug, { title, excerpt, category, content });
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update post." };
  }

  revalidatePath("/ikram");
  revalidatePath(`/ikram/blog/${slug}`);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return { error: null };
}

export async function deleteBlogPost(slug: string) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await deletePostBySlug(slug);
  revalidatePath("/ikram");
  revalidatePath("/blog");
}
