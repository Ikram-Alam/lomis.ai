import { ImageResponse } from "next/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogTemplate } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return new ImageResponse(
    ogTemplate({
      eyebrow: "AI-First Technology Company",
      title: "Engineering the Next Orbit of Intelligence",
    }),
    { ...size }
  );
}
