// One-time seed data for the `portfolio_projects` table (see lib/portfolio-store.ts).
// Only used to populate the DB the first time it's empty — after that, projects are
// managed entirely through the /ikram/portfolio dashboard and this file is no longer read.
export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  technologies: string[];
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-reconciliation-engine",
    industry: "Finance",
    title: "Automated Reconciliation Engine",
    challenge: "Manual, error-prone daily reconciliation across multiple ledgers.",
    solution:
      "Built an automated reconciliation pipeline that ingests multi-ledger data, flags discrepancies, and routes exceptions for human review.",
    technologies: ["Python", "PostgreSQL", "Airflow", "AWS"],
    outcome: "Reduced reconciliation time from days to hours.",
  },
  {
    slug: "adaptive-learning-platform",
    industry: "Education",
    title: "Adaptive Learning Platform",
    challenge: "One-size-fits-all courseware failing to serve diverse learners.",
    solution:
      "Designed a predictive analytics engine that adapts course pacing and content to individual learner performance in real time.",
    technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
    outcome: "Personalized learning paths powered by predictive analytics.",
  },
  {
    slug: "erp-modernization",
    industry: "Enterprise & MIS",
    title: "ERP Modernization",
    challenge: "Legacy ERP unable to scale with business growth.",
    solution:
      "Re-architected the ERP and CRM stack onto modern infrastructure with clean integration points for future systems.",
    technologies: ["Node.js", "React", "PostgreSQL", "Docker"],
    outcome: "Modern, integrated ERP/CRM stack supporting continued growth.",
  },
];
