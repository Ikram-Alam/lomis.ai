export type Service = {
  slug: string;
  name: string;
  summary: string;
};

export const services: Service[] = [
  {
    slug: "ai-data-science",
    name: "AI & Data Science",
    summary: "Model development, predictive analytics, data engineering and BI.",
  },
  {
    slug: "agentic-ai-automation",
    name: "Agentic AI & Automation",
    summary: "Autonomous agents and intelligent process automation.",
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise Systems",
    summary: "ERP, CRM and MIS design, implementation and integration.",
  },
  {
    slug: "software-development",
    name: "Software Development",
    summary: "Custom web and mobile apps, SaaS product engineering.",
  },
  {
    slug: "solution-design-architecture",
    name: "Solution Design & Architecture",
    summary: "Technical consulting, system architecture, digital transformation strategy.",
  },
  {
    slug: "cloud-engineering",
    name: "Cloud Engineering",
    summary: "Cloud migration, infrastructure and DevOps.",
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support",
    summary: "Post-deployment support, SLAs and managed services.",
  },
  {
    slug: "high-engineering-solutions",
    name: "High-Engineering Solutions",
    summary: "Complex, custom engineering builds for demanding requirements.",
  },
];
