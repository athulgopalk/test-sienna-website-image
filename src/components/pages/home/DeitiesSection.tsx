"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { Shimmer } from "@/components/common/Shimmer";

const deityNames = [
  "vishnumaya",
  "bhadrakali",
  "yogishwara",
  "puliyambilli",
  "karimkuttySwami",
  "naagam",
  "vettaGulikan",
  "kaalabhairavanSwamy",
];

export default function DeitiesSection() {
  const { t } = useTranslation();
  const ref = useReveal();
  const { url: deitiesImage1, isLoading: loading1 } = useWebsiteImage("home_deities_1", "/fallback.png");
  const { url: deitiesImage2, isLoading: loading2 } = useWebsiteImage("home_deities_2", "/fallback.png");

  return (
    <section className="py-24 lg:py-32 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes sacredGlow { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.3; } }
        .sacred-glow { animation: sacredGlow 12s ease-in-out infinite; }
      `}} />
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] bg-amber-200/20 rounded-full blur-[100px] sacred-glow" />
        <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-orange-100/15 rounded-full blur-[100px] sacred-glow" style={{ animationDelay: "-6s" }} />
      </div>
      <Container className="relative z-10">
        <div className="reveal"><SectionTitle preTitle={t("deities.preTitle")} title={t("deities.title")} subtitle={t("deities.subtitle")} /></div>
        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">
          <div className="reveal lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                {loading1 ? (
                  <Shimmer className="absolute inset-0" />
                ) : (
                  <Image src={deitiesImage1} alt="Sacred temple deity space" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" unoptimized={deitiesImage1.startsWith("http")} />
                )}
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-right-8 w-[45%] aspect-[3/4] rounded-sm overflow-hidden border-4 border-[#faf5eb] shadow-xl">
                {loading2 ? (
                  <Shimmer className="absolute inset-0" />
                ) : (
                  <Image src={deitiesImage2} alt="Temple sacred space" fill className="object-cover" sizes="(max-width: 1024px) 40vw, 20vw" unoptimized={deitiesImage2.startsWith("http")} />
                )}
              </div>
            </div>
          </div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            <p className="text-sm font-medium tracking-widest uppercase text-[#F5C300] mb-6">Seek Blessings From</p>
            <div className="space-y-0">
              {deityNames.map((key, idx) => (
                <div key={key} className="group flex items-center gap-5 py-5 border-b border-gray-900/8 last:border-b-0 transition-all duration-700">
                  <div className="w-2 h-2 rounded-full bg-[#F5C300]/50 shrink-0 group-hover:bg-[#F5C300] transition-colors duration-700" />
                  <h3 className="font-heading text-xl sm:text-2xl font-medium text-gray-900 tracking-wide group-hover:text-[#4a0404] transition-colors duration-700">{t(`deities.${key}`)}</h3>
                </div>
              ))}
            </div>
            <div className="mt-10"><Button href="/about-us#deities" variant="secondary">{t("deities.cta")}</Button></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
