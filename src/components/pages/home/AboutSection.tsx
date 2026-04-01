"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { Shimmer } from "@/components/common/Shimmer";

export default function AboutSection() {
  const { t } = useTranslation();
  const ref = useReveal();
  const { url: aboutImage, isLoading } = useWebsiteImage("home_about", "/fallback.png");

  return (
    <section className="py-24 lg:py-32 bg-white relative" ref={ref}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <SectionTitle
              preTitle={t("about.preTitle")}
              title={t("about.title")}
              align="left"
            />
            <p className="reveal mt-8 text-gray-600 leading-loose text-base font-light tracking-wide transition-all duration-700 ease-out">
              {t("about.description")}
            </p>

            {/* Highlight Blocks */}
            <div className="reveal mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-700 ease-out delay-100">
              <div className="bg-[#faf5eb] p-8 rounded-sm">
                <div className="mb-6 flex">
                  <svg className="w-8 h-8 text-[#F5C300]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V9a8 8 0 0 1 16 0v12M8 21v-8a4 4 0 0 1 8 0v8M4 21h16" />
                  </svg>
                </div>
                <h3 className="font-heading font-medium text-gray-900 text-lg mb-3 tracking-wide">{t("about.heritage")}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{t("about.heritageDesc")}</p>
              </div>
              <div className="bg-[#faf5eb] p-8 rounded-sm">
                <div className="mb-6 flex">
                  <svg className="w-8 h-8 text-[#4a0404]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-3.5 2.5-4.5 2.5-7.5 0-1.5-2.5-2.5-2.5-2.5S9.5 2 9.5 3.5C9.5 6.5 12 7.5 12 11Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 13c0 3.5 3.5 7 8 7s8-3.5 8-7H4Z" />
                  </svg>
                </div>
                <h3 className="font-heading font-medium text-gray-900 text-lg mb-3 tracking-wide">{t("about.rituals")}</h3>
                <p className="text-gray-600 leading-relaxed font-light">{t("about.ritualsDesc")}</p>
              </div>
            </div>

            <div className="reveal mt-12 transition-all duration-700 ease-out delay-200">
              <Button href="/about-us" variant="secondary" size="md">{t("about.cta")}</Button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="lg:col-span-5 lg:col-start-8 reveal transition-all duration-700 ease-out delay-300">
            <div className="p-4 sm:p-6 bg-[#faf5eb] rounded-sm">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                {isLoading ? (
                  <Shimmer className="absolute inset-0" />
                ) : (
                  <Image src={aboutImage} alt="Sacred temple architecture" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" unoptimized={aboutImage.startsWith("http")} />
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
