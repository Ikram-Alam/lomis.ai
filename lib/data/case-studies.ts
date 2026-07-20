// Placeholder sample projects — replace with your real 6-7 deployed projects before launch.
export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-reconciliation-engine",
    industry: "Finance",
    title: "Automated Reconciliation Engine",
    challenge: "Manual, error-prone daily reconciliation across multiple ledgers.",
    outcome: "Reduced reconciliation time from days to hours.",
  },
  {
    slug: "adaptive-learning-platform",
    industry: "Education",
    title: "Adaptive Learning Platform",
    challenge: "One-size-fits-all courseware failing to serve diverse learners.",
    outcome: "Personalized learning paths powered by predictive analytics.",
  },
  {
    slug: "erp-modernization",
    industry: "Enterprise",
    title: "ERP Modernization",
    challenge: "Legacy ERP unable to scale with business growth.",
    outcome: "Modern, integrated ERP/CRM stack supporting continued growth.",
  },
];
