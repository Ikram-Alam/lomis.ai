import type { Metadata } from "next";

export const SITE_NAME = "Bucky AI";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bucky.ai";
export const SITE_DESCRIPTION =
  "Bucky AI is an AI-first technology company building intelligent software, automation and data solutions for ambitious teams.";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
