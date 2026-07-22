"use server";

import { put } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import {
  createProject,
  deleteProject,
  getProjectById,
  setProjectActive,
  updateProject,
  updateProjectsOrder,
} from "@/lib/portfolio-store";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

function readProjectInput(formData: FormData) {
  const title = formData.get("title")?.toString().trim() ?? "";
  const industry = formData.get("industry")?.toString().trim() ?? "";
  const challenge = formData.get("challenge")?.toString().trim() ?? "";
  const solution = formData.get("solution")?.toString().trim() ?? "";
  const outcome = formData.get("outcome")?.toString().trim() ?? "";
  const url = formData.get("url")?.toString().trim() ?? "";
  const technologies = (formData.get("technologies")?.toString() ?? "")
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);
  return { title, industry, challenge, solution, outcome, url, technologies };
}

function validateUrl(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "Project URL must start with http:// or https://.";
    }
  } catch {
    return "Project URL is not a valid URL.";
  }
  return null;
}

async function uploadImageIfPresent(
  formData: FormData,
  slug: string
): Promise<{ url: string | null; error: string | null }> {
  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) {
    return { url: null, error: null };
  }
  if (image.size > MAX_IMAGE_BYTES) {
    return { url: null, error: "Image must be smaller than 5MB." };
  }
  if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
    return { url: null, error: "Image must be a JPEG, PNG, WebP or AVIF file." };
  }
  const safeName = image.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const blob = await put(`portfolio/${slug}-${Date.now()}-${safeName}`, image, {
    access: "public",
  });
  return { url: blob.url, error: null };
}

export async function createProjectPosting(_prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const input = readProjectInput(formData);
  if (
    !input.title ||
    !input.industry ||
    !input.challenge ||
    !input.solution ||
    !input.outcome ||
    input.technologies.length === 0
  ) {
    return { error: "All fields, including at least one technology, are required." };
  }

  const urlError = validateUrl(input.url);
  if (urlError) {
    return { error: urlError };
  }

  const slugForUpload = input.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const { url: imageUrl, error: imageError } = await uploadImageIfPresent(
    formData,
    slugForUpload || "project"
  );
  if (imageError) {
    return { error: imageError };
  }

  try {
    await createProject({ ...input, url: input.url || null, imageUrl });
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create project." };
  }

  revalidatePath("/ikram/portfolio");
  revalidatePath("/portfolio");
  revalidatePath("/");
  return { error: null };
}

export async function updateProjectPosting(id: number, _prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const input = readProjectInput(formData);
  if (
    !input.title ||
    !input.industry ||
    !input.challenge ||
    !input.solution ||
    !input.outcome ||
    input.technologies.length === 0
  ) {
    return { error: "All fields, including at least one technology, are required." };
  }

  const urlError = validateUrl(input.url);
  if (urlError) {
    return { error: urlError };
  }

  const existing = await getProjectById(id);
  if (!existing) {
    return { error: "Project not found." };
  }

  const { url: imageUrl, error: imageError } = await uploadImageIfPresent(
    formData,
    existing.slug
  );
  if (imageError) {
    return { error: imageError };
  }

  await updateProject(id, {
    ...input,
    url: input.url || null,
    ...(imageUrl ? { imageUrl } : {}),
  });

  revalidatePath("/ikram/portfolio");
  revalidatePath(`/ikram/portfolio/${id}`);
  revalidatePath("/portfolio");
  revalidatePath("/");
  return { error: null };
}

export async function toggleProjectActive(id: number, isActive: boolean) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await setProjectActive(id, isActive);
  revalidatePath("/ikram/portfolio");
  revalidatePath("/portfolio");
  revalidatePath("/");
}

export async function deleteProjectPosting(id: number) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await deleteProject(id);
  revalidatePath("/ikram/portfolio");
  revalidatePath("/portfolio");
  revalidatePath("/");
  redirect("/ikram/portfolio");
}

export async function reorderProjects(orderedIds: number[]) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await updateProjectsOrder(orderedIds);
  revalidatePath("/ikram/portfolio");
  revalidatePath("/portfolio");
  revalidatePath("/");
}
