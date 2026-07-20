// No posts yet — add real posts here once written. Structure is ready for when you do.
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
};

export const blogPosts: BlogPost[] = [];

export const blogCategories = [
  "AI Trends",
  "Case Studies & Lessons",
  "Enterprise Tech",
  "Product Updates",
  "Company News",
];
