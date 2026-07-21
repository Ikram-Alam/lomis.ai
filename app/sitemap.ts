import type { MetadataRoute } from "next";
import { services } from "@/lib/data/services";
import { getAllPosts } from "@/lib/blog-store";
import { getActiveProjects } from "@/lib/portfolio-store";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/portfolio", priority: 0.9 },
  { path: "/contact", priority: 0.7 },
  { path: "/products", priority: 0.7 },
  { path: "/industries", priority: 0.6 },
  { path: "/research", priority: 0.6 },
  { path: "/engagement-models", priority: 0.6 },
  { path: "/blog", priority: 0.5 },
  { path: "/careers", priority: 0.4 },
  { path: "/partners", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projects = await getActiveProjects().catch(() => []);
  const caseStudyEntries = projects.map((project) => ({
    url: `${SITE_URL}/portfolio/${project.slug}`,
    lastModified: new Date(project.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const posts = await getAllPosts().catch(() => []);
  const blogEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...serviceEntries, ...caseStudyEntries, ...blogEntries];
}
