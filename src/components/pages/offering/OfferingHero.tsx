"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import Container from "@/components/common/Container";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";

export default function OfferingHero() {
  const { t } = useTranslation();
  const { url: heroImage } = useWebsiteImage("offering_hero", "/Hero-Banner.jpg");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/Hero-Banner.jpg" alt="" fill className="object-cover blur-md scale-105" priority />
        {!heroImage && <div className="absolute inset-0 shimmer-hero" />}
        {heroImage && (
          <Image src={heroImage} alt="Sacred temple offerings and rituals" fill className="object-cover" priority quality={90} unoptimized={heroImage.startsWith("http")} />
        )}
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-32 sm:py-40">
        <div className="max-w-3xl mx-auto text-center">
          <p className="animate-fade-in-up text-xs font-medium tracking-[0.25em] uppercase text-[#F5C300] mb-5">{t("offeringPage.heroPreTitle")}</p>
          <h1 className="animate-fade-in-up-delay-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] drop-shadow-md">{t("offeringPage.heroTitle")}</h1>
          <p className="animate-fade-in-up-delay-2 mt-6 text-base sm:text-lg text-white/75 leading-relaxed font-light max-w-xl mx-auto">{t("offeringPage.heroSubtitle")}</p>
        </div>
      </Container>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/5 to-transparent z-10 pointer-events-none" />
    </section>
  );
}
