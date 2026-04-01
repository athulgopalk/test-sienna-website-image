"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useFestivals } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";
import { toSlug } from "@/lib/utils/slug";

export default function FestivalsSection() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { data: festivalsData, isLoading } = useFestivals({ showOnHomePage: true });
  const festivals = festivalsData?.data?.slice(0, 3) ?? [];

  // Hide section entirely only when loaded and confirmed empty
  if (!isLoading && festivals.length === 0) return null;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  return (
    <section className="py-20 sm:py-24 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      <Container className="relative z-10">
        <div className="reveal">
          <SectionTitle preTitle={t("festivals.preTitle")} title={t("festivals.title")} />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <Shimmer className="aspect-[16/10]" />
                  <div className="p-6 space-y-3">
                    <Shimmer className="h-6 w-3/4 rounded" />
                    <Shimmer className="h-3 w-full rounded" />
                    <Shimmer className="h-3 w-full rounded" />
                    <Shimmer className="h-3 w-1/2 rounded" />
                  </div>
                </div>
              ))
            : festivals.map((festival, idx) => (
                <Link
                  key={festival.id}
                  href={`/festivals/${toSlug(festival.title.en)}`}
                  className="reveal group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-700"
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {festival.image && (
                      <Image src={festival.image} alt={festival.title.en} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" unoptimized />
                    )}
                    {/* <div className="absolute top-3 left-3 bg-[#4a0404] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                      {formatDate(festival.startDate)}
                      {festival.endDate && ` - ${formatDate(festival.endDate)}`}
                    </div> */}
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2 group-hover:text-[#4a0404] transition-colors duration-500">
                      {festival.title[i18n.language] || festival.title.en}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                      {festival.description[i18n.language] || festival.description.en}
                    </p>
                    <span className="inline-block mt-4 text-sm font-medium text-[#4a0404] group-hover:underline">{t("festivals.readMore")}</span>
                  </div>
                </Link>
              ))}
        </div>

        <div className="reveal mt-12 text-center">
          <Button href="/festivals" variant="secondary" size="lg">{t("festivals.viewAll")}</Button>
        </div>
      </Container>
    </section>
  );
}
