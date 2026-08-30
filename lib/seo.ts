import type { Metadata } from "next";

export const SITE_NAME = "Locus Cloud";
export const SITE_URL = "https://lomis.space";
export const SITE_DESCRIPTION =
  "Locus Cloud is an AI-first technology company that turns ideas into scalable, intelligent, future-ready solutions — combining human expertise with AI.";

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
