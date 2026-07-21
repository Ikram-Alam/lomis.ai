import { ImageResponse } from "next/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogTemplate } from "@/lib/og";
import { getProjectBySlug } from "@/lib/portfolio-store";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-dynamic";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  return new ImageResponse(
    ogTemplate({
      eyebrow: project?.industry ?? "Portfolio",
      title: project?.title ?? "Portfolio",
    }),
    { ...size }
  );
}
