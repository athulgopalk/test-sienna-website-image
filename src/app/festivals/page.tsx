"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { useWebsiteImage } from "@/lib/hooks/useWebsiteImage";
import { useFestivals } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";
import { toSlug } from "@/lib/utils/slug";

export default function FestivalsPage() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { url: heroImage } = useWebsiteImage("festivals_hero", "/Hero-Banner.jpg");
  const { data: festivalsData, isLoading } = useFestivals();
  const festivals = festivalsData?.data ?? [];

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/Hero-Banner.jpg" alt="" fill className="object-cover blur-md scale-105" priority />
          {!heroImage && <div className="absolute inset-0 shimmer-hero" />}
          {heroImage && (
            <Image src={heroImage} alt="Festivals" fill className="object-cover" priority quality={90} unoptimized={heroImage.startsWith("http")} />
          )}
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <Container className="relative z-10 py-32 sm:py-40">
          <div className="max-w-3xl mx-auto text-center">
            <p className="animate-fade-in-up text-xs font-medium tracking-[0.25em] uppercase text-[#F5C300] mb-5">{t("festivals.preTitle")}</p>
            <h1 className="animate-fade-in-up-delay-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] drop-shadow-md">{t("festivals.title")}</h1>
          </div>
        </Container>
      </section>

      {/* List */}
      <section className="py-20 sm:py-24 bg-white" ref={ref}>
        <Container>
          <div className="reveal">
            <SectionTitle preTitle={t("festivals.listPreTitle")} title={t("festivals.listTitle")} />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                    <Shimmer className="aspect-[16/10]" />
                    <div className="p-6 space-y-3">
                      <Shimmer className="h-6 w-3/4 rounded" />
                      <Shimmer className="h-3 w-full rounded" />
                      <Shimmer className="h-3 w-full rounded" />
                      <Shimmer className="h-4 w-24 rounded mt-1" />
                    </div>
                  </div>
                ))
              : festivals.length === 0
              ? <p className="text-center text-gray-400 py-16 col-span-full">{t("festivals.noFestivals")}</p>
              : festivals.map((festival, idx) => (
                  <Link
                    key={festival.id}
                    href={`/festivals/${toSlug(festival.title.en)}`}
                    className="reveal group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-700"
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {festival.image && (
                        <Image src={festival.image} alt={festival.title.en} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" unoptimized />
                      )}
                      <div className="absolute top-3 left-3 bg-[#4a0404] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                        {formatDate(festival.startDate)}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2 group-hover:text-[#4a0404] transition-colors duration-500">
                        {festival.title[i18n.language] || festival.title.en}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                        {festival.description[i18n.language] || festival.description.en}
                      </p>
                      <span className="inline-block mt-3 text-sm font-medium text-[#4a0404]">{t("festivals.readMore")}</span>
                    </div>
                  </Link>
                ))}
          </div>
        </Container>
      </section>
    </>
  );
}
