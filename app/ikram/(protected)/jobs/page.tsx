import Link from "next/link";
import { deleteJobPosting, toggleJobActive } from "@/app/ikram/jobs-actions";
import DashboardNav from "@/components/ikram/DashboardNav";
import DeleteButton from "@/components/ikram/DeleteButton";
import NewJobForm from "@/components/ikram/NewJobForm";
import Container from "@/components/ui/Container";
import { getAllJobsAdmin } from "@/lib/jobs-store";

export const dynamic = "force-dynamic";

export default async function JobsDashboardPage() {
  const jobs = await getAllJobsAdmin();

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <DashboardNav active="jobs" />

        <div className="mt-8">
          <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
            Jobs Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Post and manage openings on{" "}
            <Link href="/careers" className="underline underline-offset-4">
              /careers
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              Postings ({jobs.length})
            </h2>
            <div className="mt-4 space-y-3">
              {jobs.length === 0 && (
                <p className="text-sm text-muted">No jobs yet — post your first one.</p>
              )}
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="clip-corner-sm flex items-start justify-between gap-4 border border-border bg-surface p-4"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {job.department}
                    </span>
                    <h3 className="mt-1 font-medium text-navy">
                      <Link
                        href={`/ikram/jobs/${job.id}`}
                        prefetch={false}
                        className="hover:underline"
                      >
                        {job.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {job.location} &middot; {job.employmentType} &middot;{" "}
                      {job.applicantCount} applicant{job.applicantCount === 1 ? "" : "s"}
                    </p>
                    <span
                      className={`mt-2 inline-block text-xs font-medium ${
                        job.isActive ? "text-green-700" : "text-muted"
                      }`}
                    >
                      {job.isActive ? "Live on /careers" : "Hidden"}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <Link
                      href={`/ikram/jobs/${job.id}`}
                      prefetch={false}
                      className="text-sm font-medium text-navy hover:underline"
                    >
                      Edit
                    </Link>
                    <form action={toggleJobActive.bind(null, job.id, !job.isActive)}>
                      <button
                        type="submit"
                        className="text-sm font-medium text-navy hover:underline"
                      >
                        {job.isActive ? "Hide" : "Publish"}
                      </button>
                    </form>
                    <form action={deleteJobPosting.bind(null, job.id)}>
                      <DeleteButton confirmText="Delete this job posting? This can't be undone." />
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">New Job</h2>
            <div className="mt-4">
              <NewJobForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
