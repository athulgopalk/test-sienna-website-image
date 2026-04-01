"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";

export default function Hero() {
  const { t } = useTranslation();
  const { url: heroImage } = useWebsiteImage("home_hero", "/Hero-Banner.jpg");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/Hero-Banner.jpg" alt="" fill className="object-cover blur-md scale-105" priority />
        {!heroImage && <div className="absolute inset-0 shimmer-hero" />}
        {heroImage && (
          <Image src={heroImage} alt="Sacred temple in the forest" fill className="object-cover" priority quality={90} unoptimized={heroImage.startsWith("http")} />
        )}
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_60%)] pointer-events-none" />

      <Container className="relative z-10 py-32 sm:py-36">
        <div className="max-w-3xl">
          <p className="animate-fade-in-up text-sm font-medium tracking-widest uppercase text-[#F5C300] mb-6 drop-shadow-sm">
            {t("hero.preTitle")}
          </p>

          <h1 className="animate-fade-in-up-delay-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] whitespace-pre-line drop-shadow-md">
            {t("hero.title")}
          </h1>

          <p className="animate-fade-in-up-delay-2 mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl font-light">
            {t("hero.subtitle")}
          </p>

          <div className="animate-fade-in-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Button
              href="/offering"
              size="lg"
              className="shadow-[0_0_15px_rgba(74,4,4,0.3)] hover:shadow-[0_0_25px_rgba(74,4,4,0.5)] transition-shadow duration-700"
            >
              {t("hero.bookOffering")}
            </Button>

            <Button
              href="#visit"
              variant="outline"
              size="lg"
              className="bg-black/10 backdrop-blur-sm border-[#4a0404]/80 hover:bg-[#4a0404]/10 transition-colors duration-500"
            >
              {t("hero.planVisit")}
            </Button>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf5eb]/5 to-transparent z-10 pointer-events-none" />
    </section>
  );
}
