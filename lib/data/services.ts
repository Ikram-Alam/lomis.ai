export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  capabilities: string[];
};

export const services: Service[] = [
  {
    slug: "ai-data-science",
    name: "AI & Data Science",
    summary: "Model development, predictive analytics, data engineering and BI.",
    description:
      "We build AI systems that are grounded in your data and measured against a real business metric — not proofs of concept that never leave the lab.",
    capabilities: [
      "Custom AI & machine learning model development",
      "Predictive analytics",
      "Data engineering & pipelines",
      "Business intelligence & analytics dashboards",
    ],
  },
  {
    slug: "agentic-ai-automation",
    name: "Agentic AI & Automation",
    summary: "Autonomous agents and intelligent process automation.",
    description:
      "We design autonomous agents and automated workflows that take real operational work off your team's plate, with the guardrails production systems need.",
    capabilities: [
      "Autonomous AI agents",
      "Workflow automation",
      "Intelligent process automation",
      "Agent orchestration & monitoring",
    ],
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise Systems",
    summary: "ERP, CRM and MIS design, implementation and integration.",
    description:
      "We design, implement and integrate the enterprise systems that run your business day-to-day — built to scale with you, not just handle today's load.",
    capabilities: [
      "ERP design & implementation",
      "CRM design & implementation",
      "MIS design & implementation",
      "Systems integration",
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    summary: "Custom web and mobile apps, SaaS product engineering.",
    description:
      "From internal tools to full SaaS products, we engineer software that's built to be maintained, not just shipped once.",
    capabilities: [
      "Custom web application development",
      "Mobile app development",
      "SaaS product engineering",
      "API design & development",
    ],
  },
  {
    slug: "solution-design-architecture",
    name: "Solution Design & Architecture",
    summary: "Technical consulting, system architecture, digital transformation strategy.",
    description:
      "Before we write a line of code, we validate the architecture — so the system you build is the one you actually need in two years, not just today.",
    capabilities: [
      "Technical consulting",
      "System architecture",
      "Digital transformation strategy",
      "Technology roadmapping",
    ],
  },
  {
    slug: "cloud-engineering",
    name: "Cloud Engineering",
    summary: "Cloud migration, infrastructure and DevOps.",
    description:
      "We migrate, provision and operate cloud infrastructure that's built for reliability and cost-efficiency, with DevOps practices baked in from the start.",
    capabilities: [
      "Cloud migration",
      "Infrastructure design & provisioning",
      "DevOps & CI/CD",
      "Cost & performance optimization",
    ],
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support",
    summary: "Post-deployment support, SLAs and managed services.",
    description:
      "Launch day isn't the finish line. We keep what we build (or what you already have) running, monitored and improving after deployment.",
    capabilities: [
      "Post-deployment support",
      "SLA-backed maintenance",
      "Managed services",
      "Monitoring & incident response",
    ],
  },
  {
    slug: "high-engineering-solutions",
    name: "High-Engineering Solutions",
    summary: "Complex, custom engineering builds for demanding requirements.",
    description:
      "For problems that don't fit an off-the-shelf answer, we take on the complex, custom engineering work other teams pass on.",
    capabilities: [
      "Custom systems engineering",
      "Performance-critical builds",
      "Legacy system modernization",
      "Specialized technical R&D",
    ],
  },
];

export const deliveryProcess = [
  { step: "Discover", description: "Understand the business problem, constraints and success criteria." },
  { step: "Design", description: "Architect the solution and validate the approach before building." },
  { step: "Build", description: "Engineer the system with production-grade practices from day one." },
  { step: "Deploy", description: "Ship to production with a rollout plan, not just a demo." },
  { step: "Support", description: "Maintain, monitor and evolve the system after launch." },
];
