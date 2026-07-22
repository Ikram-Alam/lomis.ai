import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteJobApplication } from "@/app/ikram/jobs-actions";
import DeleteButton from "@/components/ikram/DeleteButton";
import EditJobForm from "@/components/ikram/EditJobForm";
import Container from "@/components/ui/Container";
import { getApplicationsForJob, getJobById } from "@/lib/jobs-store";

export const dynamic = "force-dynamic";

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jobId = Number(id);
  if (!Number.isInteger(jobId)) {
    notFound();
  }

  const job = await getJobById(jobId);
  if (!job) {
    notFound();
  }

  const applications = await getApplicationsForJob(job.id);

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link href="/ikram/jobs" className="text-sm font-medium text-muted hover:text-navy">
          &larr; Back to Jobs Dashboard
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
              Edit Job
            </h1>
            <div className="mt-6">
              <EditJobForm key={job.id} job={job} />
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              Applicants ({applications.length})
            </h2>
            <div className="mt-4 space-y-3">
              {applications.length === 0 && (
                <p className="text-sm text-muted">No applications yet.</p>
              )}
              {applications.map((application) => (
                <div
                  key={application.id}
                  className="clip-corner-sm border border-border bg-surface p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-navy">{application.name}</h3>
                      <a
                        href={`mailto:${application.email}`}
                        className="text-sm text-accent hover:underline"
                      >
                        {application.email}
                      </a>
                      {application.phone && (
                        <p className="mt-1 text-sm text-muted">{application.phone}</p>
                      )}
                    </div>
                    <form
                      action={deleteJobApplication.bind(null, application.id, job.id)}
                    >
                      <DeleteButton confirmText="Delete this application?" />
                    </form>
                  </div>
                  {application.resumeUrl && (
                    <a
                      href={application.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-medium text-navy underline underline-offset-4"
                    >
                      View resume
                    </a>
                  )}
                  {application.message && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {application.message}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-muted">
                    {new Date(application.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
