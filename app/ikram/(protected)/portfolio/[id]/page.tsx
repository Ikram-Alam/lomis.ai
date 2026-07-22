import Link from "next/link";
import { notFound } from "next/navigation";
import EditProjectForm from "@/components/ikram/EditProjectForm";
import Container from "@/components/ui/Container";
import { getProjectById } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId)) {
    notFound();
  }

  const project = await getProjectById(projectId);
  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link href="/ikram/portfolio" className="text-sm font-medium text-muted hover:text-navy">
          &larr; Back to Portfolio Dashboard
        </Link>

        <div className="mt-6 max-w-2xl">
          <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Edit Project
          </h1>
          <div className="mt-6">
            <EditProjectForm key={project.id} project={project} />
          </div>
        </div>
      </Container>
    </div>
  );
}
