"use client";

import AboutHero from "@/components/pages/about/AboutHero";
import HeritageSection from "@/components/pages/about/HeritageSection";
import DeitiesSection from "@/components/pages/about/DeitiesSection";
import TempleTimingsSection from "@/components/pages/about/TempleTimingsSection";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <HeritageSection />
      <DeitiesSection />
      <TempleTimingsSection />
    </>
  );
}
