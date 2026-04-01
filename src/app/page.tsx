"use client";

import Hero from "@/components/pages/home/Hero";
import AboutSection from "@/components/pages/home/AboutSection";
import DeitiesSection from "@/components/pages/home/DeitiesSection";
import OfferingsSection from "@/components/pages/home/OfferingsSection";
import CeremoniesSection from "@/components/pages/home/CeremoniesSection";
import VisitSection from "@/components/pages/home/VisitSection";
import EtiquetteSection from "@/components/pages/home/EtiquetteSection";
import GallerySection from "@/components/pages/home/GallerySection";
import FestivalsSection from "@/components/pages/home/FestivalsSection";
import BlessingsCTA from "@/components/pages/home/BlessingsCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <DeitiesSection />
      <OfferingsSection />
      <CeremoniesSection />
      <VisitSection />
      <EtiquetteSection />
      <GallerySection />
      <FestivalsSection />
      <BlessingsCTA />
    </>
  );
}
