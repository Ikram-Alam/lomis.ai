import CtaBand from "@/components/shared/CtaBand";
import Differentiators from "@/components/home/Differentiators";
import EngagementModels from "@/components/home/EngagementModels";
import FeaturedWork from "@/components/home/FeaturedWork";
import Hero from "@/components/home/Hero";
import ProductsTeaser from "@/components/home/ProductsTeaser";
import ServicesSnapshot from "@/components/home/ServicesSnapshot";
import StoryTeaser from "@/components/home/StoryTeaser";
import TrustBar from "@/components/home/TrustBar";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesSnapshot />
      <Differentiators />
      <FeaturedWork />
      <ProductsTeaser />
      <StoryTeaser />
      <EngagementModels />
      <CtaBand />
    </>
  );
}
