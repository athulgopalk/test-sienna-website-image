"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useCeremonies } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";
import { toSlug } from "@/lib/utils/slug";

export default function CeremoniesSection() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { data: ceremoniesData, isLoading } = useCeremonies({ showOnHomePage: true });
  const ceremonies = ceremoniesData?.data?.slice(0, 3) ?? [];

  return (
    <section className="py-20 sm:py-24 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes divinePulse { 0%, 100% { opacity: 0.15; transform: scale(1); } 50% { opacity: 0.35; transform: scale(1.1); } }
        .animate-divine { animation: divinePulse 8s ease-in-out infinite; }
        .ceremony-card-glow { transition: all 1.2s cubic-bezier(0.22, 1, 0.36, 1); }
        .ceremony-card-glow:hover { box-shadow: 0 0 30px rgba(217, 176, 82, 0.25); border-color: rgba(217, 176, 82, 0.4); }
      `}} />

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-amber-200/20 blur-[120px] animate-divine" />
        <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-orange-100/20 blur-[120px] animate-divine" style={{ animationDelay: "-4s" }} />
      </div>

      <Container className="relative z-10">
        <div className="reveal"><SectionTitle preTitle={t("ceremonies.preTitle")} title={t("ceremonies.title")} subtitle={t("ceremonies.subtitle")} /></div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <Shimmer className="aspect-[16/11]" />
                  <div className="p-7 space-y-3">
                    <Shimmer className="h-6 w-3/4 rounded" />
                    <Shimmer className="h-3 w-full rounded" />
                    <Shimmer className="h-3 w-2/3 rounded" />
                  </div>
                </div>
              ))
            : ceremonies.map((ceremony, idx) => (
                <Link key={ceremony.id} href={`/ceremonies/${toSlug(ceremony.title.en)}`} className="reveal ceremony-card-glow group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm" style={{ transitionDelay: `${idx * 200}ms` }}>
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image src={ceremony.image} alt={ceremony.title[i18n.language] || ceremony.title.en} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" unoptimized />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  </div>
                  <div className="p-7 relative bg-white">
                    <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2 transition-colors duration-700 group-hover:text-amber-700">{ceremony.title[i18n.language] || ceremony.title.en}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{ceremony.description[i18n.language] || ceremony.description.en}</p>
                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500/0 group-hover:bg-amber-500/40 transition-all duration-1000 transform scale-x-0 group-hover:scale-x-100" />
                  </div>
                </Link>
              ))}
        </div>

        <div className="reveal mt-12 text-center transition-all duration-1000 delay-500">
          <Button href="/ceremonies" variant="secondary" size="lg">{t("ceremonies.cta")}</Button>
        </div>
      </Container>
    </section>
  );
}
