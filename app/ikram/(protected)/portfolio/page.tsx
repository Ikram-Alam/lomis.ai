import Link from "next/link";
import { deleteProjectPosting, toggleProjectActive } from "@/app/ikram/portfolio-actions";
import DashboardNav from "@/components/ikram/DashboardNav";
import DeleteButton from "@/components/ikram/DeleteButton";
import NewProjectForm from "@/components/ikram/NewProjectForm";
import Container from "@/components/ui/Container";
import { getAllProjectsAdmin } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function PortfolioDashboardPage() {
  const projects = await getAllProjectsAdmin();

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <DashboardNav active="portfolio" />

        <div className="mt-8">
          <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Portfolio Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Publish and manage projects on{" "}
            <Link href="/portfolio" className="underline underline-offset-4">
              /portfolio
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              Projects ({projects.length})
            </h2>
            <div className="mt-4 space-y-3">
              {projects.length === 0 && (
                <p className="text-sm text-muted">No projects yet — post your first one.</p>
              )}
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="clip-corner-sm flex items-start justify-between gap-4 border border-border bg-surface p-4"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {project.industry}
                    </span>
                    <h3 className="mt-1 font-medium text-navy">
                      <Link
                        href={`/ikram/portfolio/${project.id}`}
                        prefetch={false}
                        className="hover:underline"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {project.imageUrl ? "Has image" : "No image"}
                    </p>
                    <span
                      className={`mt-2 inline-block text-xs font-medium ${
                        project.isActive ? "text-green-700" : "text-muted"
                      }`}
                    >
                      {project.isActive ? "Live on /portfolio" : "Hidden"}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <Link
                      href={`/ikram/portfolio/${project.id}`}
                      prefetch={false}
                      className="text-sm font-medium text-navy hover:underline"
                    >
                      Edit
                    </Link>
                    <form action={toggleProjectActive.bind(null, project.id, !project.isActive)}>
                      <button
                        type="submit"
                        className="text-sm font-medium text-navy hover:underline"
                      >
                        {project.isActive ? "Hide" : "Publish"}
                      </button>
                    </form>
                    <form action={deleteProjectPosting.bind(null, project.id)}>
                      <DeleteButton confirmText="Delete this project? This can't be undone." />
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">New Project</h2>
            <div className="mt-4">
              <NewProjectForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
