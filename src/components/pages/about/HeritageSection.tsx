"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { Shimmer } from "@/components/common/Shimmer";

export default function HeritageSection() {
  const { t } = useTranslation();
  const ref = useReveal();
  const { url: heritageImage, isLoading } = useWebsiteImage("about_heritage", "/fallback.png");

  return (
    <section className="py-24 lg:py-32 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%234a0404' stroke-width='0.3'%3E%3Ccircle cx='60' cy='60' r='40'/%3E%3Ccircle cx='60' cy='60' r='20'/%3E%3Cline x1='60' y1='10' x2='60' y2='110'/%3E%3Cline x1='10' y1='60' x2='110' y2='60'/%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-amber-100/20 rounded-full blur-[150px] pointer-events-none" />
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0 items-center">
          <div className="lg:col-span-6">
            <div className="reveal">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300] mb-3">{t("aboutPage.heritagePreTitle")}</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{t("aboutPage.heritageTitle")}</h2>
              <div className="temple-divider mt-5 justify-start"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" /></div>
            </div>
            <div className="reveal mt-8 space-y-5">
              <p className="text-gray-600 leading-loose text-base font-light tracking-wide">{t("aboutPage.heritageText1")}</p>
              <p className="text-gray-600 leading-loose text-base font-light tracking-wide">{t("aboutPage.heritageText2")}</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 reveal">
            <div className="p-4 sm:p-6 bg-white/60 rounded-sm">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                {isLoading ? (
                  <Shimmer className="absolute inset-0" />
                ) : (
                  <Image src={heritageImage} alt="Temple heritage" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" unoptimized={heritageImage.startsWith("http")} />
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
