import { ImageResponse } from "next/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogTemplate } from "@/lib/og";
import { caseStudies } from "@/lib/data/case-studies";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);

  return new ImageResponse(
    ogTemplate({
      eyebrow: project?.industry ?? "Portfolio",
      title: project?.title ?? "Portfolio",
    }),
    { ...size }
  );
}
