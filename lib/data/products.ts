export const productStages = ["Research", "Build", "Beta", "Launch"] as const;

export type ProductStage = (typeof productStages)[number];

export type ProductLaunch = {
  slug: string;
  eyebrow: string;
  name: string;
  tagline: string;
  description: string;
  hints: string[];
  currentStage: ProductStage;
  badge: string;
};

// Placeholder names/copy — rename before launch.
export const productLaunches: ProductLaunch[] = [
  {
    slug: "innovation",
    eyebrow: "Innovation",
    name: "Research, Productized",
    tagline: "Every deployment teaches us something. We're turning the sharpest lessons into a standalone product.",
    description:
      "Built directly from the patterns we keep seeing across real client work — not a lab experiment, a product shaped by production.",
    hints: [
      "Drawn from 6+ deployed research projects",
      "AI-first from the ground up, not bolted on",
      "For teams who've outgrown spreadsheets and scripts",
    ],
    currentStage: "Build",
    badge: "Coming Soon",
  },
  {
    slug: "centralized-mis",
    eyebrow: "Enterprise Platform",
    name: "Centralized MIS",
    tagline: "One system, built to serve every domain — not just one.",
    description:
      "A management information system designed to unify finance, operations, education and more under a single source of truth — without the usual integration pain.",
    hints: [
      "Multi-domain by design, not by workaround",
      "Modular — adopt one domain, or all of them",
      "Shaped by real enterprise deployments",
    ],
    currentStage: "Beta",
    badge: "Launching Soon",
  },
];
