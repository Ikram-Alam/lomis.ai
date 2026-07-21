import { query } from "@/lib/db";

export type Job = {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type JobWithApplicantCount = Job & { applicantCount: number };

export type JobApplication = {
  id: number;
  jobId: number;
  name: string;
  email: string;
  phone: string | null;
  resumeUrl: string | null;
  message: string | null;
  createdAt: string;
};

type JobRow = {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type ApplicationRow = {
  id: number;
  job_id: number;
  name: string;
  email: string;
  phone: string | null;
  resume_url: string | null;
  message: string | null;
  created_at: string;
};

function mapJob(row: JobRow): Job {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    department: row.department,
    location: row.location,
    employmentType: row.employment_type,
    description: row.description,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapApplication(row: ApplicationRow): JobApplication {
  return {
    id: row.id,
    jobId: row.job_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    resumeUrl: row.resume_url,
    message: row.message,
    createdAt: row.created_at,
  };
}

let schemaReady: Promise<void> | null = null;

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await query(`
        CREATE TABLE IF NOT EXISTS jobs (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          department TEXT NOT NULL,
          location TEXT NOT NULL,
          employment_type TEXT NOT NULL,
          description TEXT NOT NULL,
          is_active BOOLEAN NOT NULL DEFAULT true,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);
      await query(`
        CREATE TABLE IF NOT EXISTS job_applications (
          id SERIAL PRIMARY KEY,
          job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          resume_url TEXT,
          message TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);
    })();
  }
  return schemaReady;
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getActiveJobs(): Promise<Job[]> {
  await ensureSchema();
  const { rows } = await query<JobRow>(
    `SELECT * FROM jobs WHERE is_active = true ORDER BY created_at DESC`
  );
  return rows.map(mapJob);
}

export async function getAllJobsAdmin(): Promise<JobWithApplicantCount[]> {
  await ensureSchema();
  const { rows } = await query<JobRow & { applicant_count: string }>(
    `SELECT j.*, COUNT(a.id) AS applicant_count
     FROM jobs j
     LEFT JOIN job_applications a ON a.job_id = j.id
     GROUP BY j.id
     ORDER BY j.created_at DESC`
  );
  return rows.map((row) => ({
    ...mapJob(row),
    applicantCount: Number(row.applicant_count),
  }));
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  await ensureSchema();
  const { rows } = await query<JobRow>(
    `SELECT * FROM jobs WHERE slug = $1 AND is_active = true LIMIT 1`,
    [slug]
  );
  return rows[0] ? mapJob(rows[0]) : null;
}

export async function getJobById(id: number): Promise<Job | null> {
  await ensureSchema();
  const { rows } = await query<JobRow>(`SELECT * FROM jobs WHERE id = $1 LIMIT 1`, [id]);
  return rows[0] ? mapJob(rows[0]) : null;
}

export async function createJob(input: {
  title: string;
  department: string;
  location: string;
  employmentType: string;
  description: string;
}): Promise<Job> {
  await ensureSchema();

  const baseSlug = slugify(input.title);
  if (!baseSlug) {
    throw new Error("Title must contain at least one letter or number.");
  }

  const { rows: existing } = await query<{ slug: string }>(
    `SELECT slug FROM jobs WHERE slug = $1 OR slug LIKE $1 || '-%'`,
    [baseSlug]
  );
  const taken = new Set(existing.map((row) => row.slug));
  let slug = baseSlug;
  let suffix = 2;
  while (taken.has(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const { rows } = await query<JobRow>(
    `INSERT INTO jobs (slug, title, department, location, employment_type, description)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [slug, input.title, input.department, input.location, input.employmentType, input.description]
  );
  return mapJob(rows[0]);
}

export async function updateJob(
  id: number,
  input: {
    title: string;
    department: string;
    location: string;
    employmentType: string;
    description: string;
  }
): Promise<void> {
  await ensureSchema();
  await query(
    `UPDATE jobs
     SET title = $2, department = $3, location = $4, employment_type = $5, description = $6, updated_at = now()
     WHERE id = $1`,
    [id, input.title, input.department, input.location, input.employmentType, input.description]
  );
}

export async function setJobActive(id: number, isActive: boolean): Promise<void> {
  await ensureSchema();
  await query(`UPDATE jobs SET is_active = $2, updated_at = now() WHERE id = $1`, [id, isActive]);
}

export async function deleteJob(id: number): Promise<void> {
  await ensureSchema();
  await query(`DELETE FROM jobs WHERE id = $1`, [id]);
}

export async function createApplication(input: {
  jobId: number;
  name: string;
  email: string;
  phone?: string | null;
  resumeUrl?: string | null;
  message?: string | null;
}): Promise<void> {
  await ensureSchema();
  await query(
    `INSERT INTO job_applications (job_id, name, email, phone, resume_url, message)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      input.jobId,
      input.name,
      input.email,
      input.phone ?? null,
      input.resumeUrl ?? null,
      input.message ?? null,
    ]
  );
}

export async function getApplicationsForJob(jobId: number): Promise<JobApplication[]> {
  await ensureSchema();
  const { rows } = await query<ApplicationRow>(
    `SELECT * FROM job_applications WHERE job_id = $1 ORDER BY created_at DESC`,
    [jobId]
  );
  return rows.map(mapApplication);
}

export async function deleteApplication(id: number): Promise<void> {
  await ensureSchema();
  await query(`DELETE FROM job_applications WHERE id = $1`, [id]);
}
