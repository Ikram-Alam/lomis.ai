import { query } from "@/lib/db";
import { caseStudies as seedProjects } from "@/lib/data/case-studies";

export type Project = {
  id: number;
  slug: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  imageUrl: string | null;
  url: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

type ProjectRow = {
  id: number;
  slug: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  image_url: string | null;
  url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

function mapProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    industry: row.industry,
    challenge: row.challenge,
    solution: row.solution,
    outcome: row.outcome,
    technologies: row.technologies,
    imageUrl: row.image_url,
    url: row.url,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

let schemaReady: Promise<void> | null = null;

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await query(`
        CREATE TABLE IF NOT EXISTS portfolio_projects (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          industry TEXT NOT NULL,
          challenge TEXT NOT NULL,
          solution TEXT NOT NULL,
          outcome TEXT NOT NULL,
          technologies TEXT[] NOT NULL DEFAULT '{}',
          image_url TEXT,
          url TEXT,
          is_active BOOLEAN NOT NULL DEFAULT true,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);
      // Table may already exist from before the `url` column was introduced.
      await query(`ALTER TABLE portfolio_projects ADD COLUMN IF NOT EXISTS url TEXT;`);

      const { rows } = await query<{ count: string }>(
        `SELECT COUNT(*) AS count FROM portfolio_projects`
      );
      if (Number(rows[0].count) === 0 && seedProjects.length > 0) {
        for (const project of seedProjects) {
          await query(
            `INSERT INTO portfolio_projects
               (slug, title, industry, challenge, solution, outcome, technologies)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (slug) DO NOTHING`,
            [
              project.slug,
              project.title,
              project.industry,
              project.challenge,
              project.solution,
              project.outcome,
              project.technologies,
            ]
          );
        }
      }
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

export async function getActiveProjects(): Promise<Project[]> {
  await ensureSchema();
  const { rows } = await query<ProjectRow>(
    `SELECT * FROM portfolio_projects WHERE is_active = true ORDER BY created_at DESC`
  );
  return rows.map(mapProject);
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  await ensureSchema();
  const { rows } = await query<ProjectRow>(
    `SELECT * FROM portfolio_projects ORDER BY created_at DESC`
  );
  return rows.map(mapProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  await ensureSchema();
  const { rows } = await query<ProjectRow>(
    `SELECT * FROM portfolio_projects WHERE slug = $1 AND is_active = true LIMIT 1`,
    [slug]
  );
  return rows[0] ? mapProject(rows[0]) : null;
}

export async function getProjectById(id: number): Promise<Project | null> {
  await ensureSchema();
  const { rows } = await query<ProjectRow>(
    `SELECT * FROM portfolio_projects WHERE id = $1 LIMIT 1`,
    [id]
  );
  return rows[0] ? mapProject(rows[0]) : null;
}

export async function createProject(input: {
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  imageUrl?: string | null;
  url?: string | null;
}): Promise<Project> {
  await ensureSchema();

  const baseSlug = slugify(input.title);
  if (!baseSlug) {
    throw new Error("Title must contain at least one letter or number.");
  }

  const { rows: existing } = await query<{ slug: string }>(
    `SELECT slug FROM portfolio_projects WHERE slug = $1 OR slug LIKE $1 || '-%'`,
    [baseSlug]
  );
  const taken = new Set(existing.map((row) => row.slug));
  let slug = baseSlug;
  let suffix = 2;
  while (taken.has(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const { rows } = await query<ProjectRow>(
    `INSERT INTO portfolio_projects
       (slug, title, industry, challenge, solution, outcome, technologies, image_url, url)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [
      slug,
      input.title,
      input.industry,
      input.challenge,
      input.solution,
      input.outcome,
      input.technologies,
      input.imageUrl ?? null,
      input.url ?? null,
    ]
  );
  return mapProject(rows[0]);
}

export async function updateProject(
  id: number,
  input: {
    title: string;
    industry: string;
    challenge: string;
    solution: string;
    outcome: string;
    technologies: string[];
    imageUrl?: string | null;
    url?: string | null;
  }
): Promise<void> {
  await ensureSchema();

  if (input.imageUrl !== undefined) {
    await query(
      `UPDATE portfolio_projects
       SET title = $2, industry = $3, challenge = $4, solution = $5, outcome = $6,
           technologies = $7, image_url = $8, url = $9, updated_at = now()
       WHERE id = $1`,
      [
        id,
        input.title,
        input.industry,
        input.challenge,
        input.solution,
        input.outcome,
        input.technologies,
        input.imageUrl,
        input.url ?? null,
      ]
    );
  } else {
    await query(
      `UPDATE portfolio_projects
       SET title = $2, industry = $3, challenge = $4, solution = $5, outcome = $6,
           technologies = $7, url = $8, updated_at = now()
       WHERE id = $1`,
      [
        id,
        input.title,
        input.industry,
        input.challenge,
        input.solution,
        input.outcome,
        input.technologies,
        input.url ?? null,
      ]
    );
  }
}

export async function setProjectActive(id: number, isActive: boolean): Promise<void> {
  await ensureSchema();
  await query(`UPDATE portfolio_projects SET is_active = $2, updated_at = now() WHERE id = $1`, [
    id,
    isActive,
  ]);
}

export async function deleteProject(id: number): Promise<void> {
  await ensureSchema();
  await query(`DELETE FROM portfolio_projects WHERE id = $1`, [id]);
}
