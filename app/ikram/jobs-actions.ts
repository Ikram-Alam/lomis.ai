"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import {
  createJob,
  deleteApplication,
  deleteJob,
  setJobActive,
  updateJob,
} from "@/lib/jobs-store";

function readJobInput(formData: FormData) {
  const title = formData.get("title")?.toString().trim() ?? "";
  const department = formData.get("department")?.toString().trim() ?? "";
  const location = formData.get("location")?.toString().trim() ?? "";
  const employmentType = formData.get("employmentType")?.toString().trim() ?? "";
  const description = formData.get("description")?.toString().trim() ?? "";
  return { title, department, location, employmentType, description };
}

export async function createJobPosting(_prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const input = readJobInput(formData);
  if (!input.title || !input.department || !input.location || !input.employmentType || !input.description) {
    return { error: "All fields are required." };
  }

  try {
    await createJob(input);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create job." };
  }

  revalidatePath("/ikram/jobs");
  revalidatePath("/careers");
  return { error: null };
}

export async function updateJobPosting(id: number, _prevState: unknown, formData: FormData) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  const input = readJobInput(formData);
  if (!input.title || !input.department || !input.location || !input.employmentType || !input.description) {
    return { error: "All fields are required." };
  }

  await updateJob(id, input);
  revalidatePath("/ikram/jobs");
  revalidatePath(`/ikram/jobs/${id}`);
  revalidatePath("/careers");
  return { error: null };
}

export async function toggleJobActive(id: number, isActive: boolean) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await setJobActive(id, isActive);
  revalidatePath("/ikram/jobs");
  revalidatePath("/careers");
}

export async function deleteJobPosting(id: number) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await deleteJob(id);
  revalidatePath("/ikram/jobs");
  revalidatePath("/careers");
  redirect("/ikram/jobs");
}

export async function deleteJobApplication(id: number, jobId: number) {
  if (!(await isAuthenticated())) {
    redirect("/ikram/login");
  }

  await deleteApplication(id);
  revalidatePath(`/ikram/jobs/${jobId}`);
}
