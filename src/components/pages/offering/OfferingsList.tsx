"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { useOfferings } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";

export default function OfferingsList() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { data: offeringsData, isLoading } = useOfferings();
  const offerings = offeringsData?.data ?? [];

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] bg-amber-50/40 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[350px] h-[350px] bg-orange-50/20 rounded-full blur-[130px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="reveal text-center mb-16">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300] mb-3">{t("offeringPage.listPreTitle")}</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{t("offeringPage.listTitle")}</h2>
          <div className="temple-divider mt-5"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" /></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {isLoading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="reveal">
                  <div className={`relative rounded-2xl p-8 sm:p-10 ${idx % 2 !== 0 ? "bg-[#faf5eb]" : "bg-white"}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
                      <div className="flex items-start gap-5 flex-1 min-w-0">
                        <Shimmer className="w-12 h-12 rounded-full shrink-0" />
                        <div className="min-w-0 flex-1 space-y-3">
                          <Shimmer className="h-6 w-3/4 rounded" />
                          <Shimmer className="h-3 w-full rounded" />
                          <Shimmer className="h-8 w-1/3 rounded" />
                        </div>
                      </div>
                      <Shimmer className="h-10 w-40 rounded-lg shrink-0" />
                    </div>
                  </div>
                  {idx < 3 && (
                    <div className="flex items-center justify-center py-2 px-10"><div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F5C300]/15 to-transparent" /></div>
                  )}
                </div>
              ))
            : offerings.length === 0
            ? <p className="text-center text-gray-400 py-16">{t("offerings.noOfferings")}</p>
            : offerings.map((offering, idx) => {
                const isAlt = idx % 2 !== 0;
                const name = offering.title[i18n.language] || offering.title.en;
                return (
                  <div key={offering.id} className="reveal">
                    <div className={`group relative rounded-2xl p-8 sm:p-10 transition-all duration-[2000ms] ${isAlt ? "bg-[#faf5eb]" : "bg-white"}`}>
                      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(245,195,0,0.06),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-[2000ms] pointer-events-none" />
                      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
                        <div className="flex items-start gap-5 flex-1 min-w-0">
                          <div className="w-12 h-12 rounded-full bg-[#4a0404]/5 flex items-center justify-center shrink-0 overflow-hidden">
                            {offering.icon?.startsWith("http") ? (
                              <Image src={offering.icon} alt="" width={24} height={24} className="object-contain" unoptimized />
                            ) : (
                              <svg className="w-5 h-5 text-[#4a0404]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C12 2 7 7 7 12C7 15.3137 9.68629 18 13 18C16.3137 18 19 15.3137 19 12C19 8.5 15.5 5 15.5 5" />
                              </svg>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-heading text-lg sm:text-xl font-semibold text-gray-900 tracking-wide leading-snug">{name}</h3>
                            <p className="mt-1 text-sm text-gray-500 line-clamp-2">{offering.description[i18n.language] || offering.description.en}</p>
                            <p className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#F5C300] tracking-tight">&#8377;{offering.price}</p>
                          </div>
                        </div>
                        <div className="shrink-0 sm:ml-auto">
                          <Button href={`https://wa.me/919061649101?text=${encodeURIComponent(`I would like to book: ${name}`)}`} size="md" external>
                            Book via WhatsApp
                          </Button>
                        </div>
                      </div>
                    </div>
                    {idx < offerings.length - 1 && (
                      <div className="flex items-center justify-center py-2 px-10"><div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F5C300]/15 to-transparent" /></div>
                    )}
                  </div>
                );
              })}
        </div>
      </Container>
    </section>
  );
}
