export type Industry = {
  slug: string;
  name: string;
  description: string;
};

export const industries: Industry[] = [
  {
    slug: "education",
    name: "Education",
    description: "Adaptive learning platforms and analytics for institutions serving diverse learners.",
  },
  {
    slug: "finance",
    name: "Finance",
    description: "Automation and AI for reconciliation, reporting and the operational work behind the numbers.",
  },
  {
    slug: "enterprise-mis",
    name: "Enterprise & MIS",
    description: "ERP, CRM and MIS systems built to scale with growing organizations.",
  },
  {
    slug: "retail",
    name: "Retail",
    description: "Software and automation for retail and e-commerce operations.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    description: "Systems and automation for manufacturing operations and supply chains.",
  },
  {
    slug: "public-sector",
    name: "Public Sector",
    description: "Reliable, secure systems for public sector and government-adjacent work.",
  },
];
