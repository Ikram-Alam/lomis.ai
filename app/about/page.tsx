import type { Metadata } from "next";
import FounderNote from "@/components/about/FounderNote";
import MissionVision from "@/components/about/MissionVision";
import Philosophy from "@/components/about/Philosophy";
import StoryTimeline from "@/components/about/StoryTimeline";
import Values from "@/components/about/Values";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Locus Cloud started as a one-person effort in 2023 and has grown into a delivery team building AI-first, human-centered technology.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Where human expertise meets artificial intelligence"
        description="We're an AI-first technology company that turns ideas into scalable, intelligent, future-ready solutions."
      />
      <StoryTimeline />
      <Philosophy />
      <MissionVision />
      <FounderNote />
      <Values />
      <CtaBand
        title="Work with us."
        description="Have a challenge that needs both human judgment and AI leverage? Let's talk."
        ctaLabel="Get in Touch"
      />
    </>
  );
}
