import Link from "next/link";
import DashboardNav from "@/components/ikram/DashboardNav";
import NewProjectForm from "@/components/ikram/NewProjectForm";
import PortfolioProjectList from "@/components/ikram/PortfolioProjectList";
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
            <PortfolioProjectList projects={projects} />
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
