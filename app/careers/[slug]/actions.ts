"use server";

import { put } from "@vercel/blob";
import { createApplication, getJobBySlug } from "@/lib/jobs-store";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function submitApplication(_prevState: unknown, formData: FormData) {
  const slug = formData.get("slug")?.toString() ?? "";
  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";
  const resume = formData.get("resume");

  if (!name || !email) {
    return { error: "Name and email are required.", success: false };
  }

  const job = await getJobBySlug(slug);
  if (!job) {
    return { error: "This role is no longer open.", success: false };
  }

  let resumeUrl: string | null = null;
  if (resume instanceof File && resume.size > 0) {
    if (resume.size > MAX_RESUME_BYTES) {
      return { error: "Resume must be smaller than 5MB.", success: false };
    }
    if (!ALLOWED_RESUME_TYPES.has(resume.type)) {
      return { error: "Resume must be a PDF or Word document.", success: false };
    }
    const safeName = resume.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const blob = await put(`applications/${job.slug}-${Date.now()}-${safeName}`, resume, {
      access: "public",
    });
    resumeUrl = blob.url;
  }

  try {
    await createApplication({
      jobId: job.id,
      name,
      email,
      phone: phone || null,
      resumeUrl,
      message: message || null,
    });
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Failed to submit application.",
      success: false,
    };
  }

  return { error: null, success: true };
}
