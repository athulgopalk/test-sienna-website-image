"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import { useOfferings } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";

export default function OfferingsSection() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { data: offeringsData, isLoading } = useOfferings({ showOnHomePage: true });
  const offerings = offeringsData?.data?.slice(0, 6) ?? [];

  return (
    <section className="min-h-[100svh] flex flex-col justify-center py-10 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/40 via-transparent to-transparent pointer-events-none z-0"></div>

      <Container className="relative z-10">
        <div className="reveal">
          <SectionTitle preTitle={t("offerings.preTitle")} title={t("offerings.title")} subtitle={t("offerings.subtitle")} />
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="relative pt-8 pb-6 px-6 bg-gradient-to-b from-white to-[#fdfbf7] rounded-t-[3rem] rounded-b-xl border border-amber-50"
                >
                  <div className="absolute inset-1.5 border border-amber-100/40 rounded-t-[2.75rem] rounded-b-lg pointer-events-none"></div>
                  <Shimmer className="relative z-10 w-14 h-14 mx-auto rounded-full mb-5" />
                  <div className="relative z-10 space-y-3">
                    <Shimmer className="h-5 w-2/3 mx-auto rounded" />
                    <Shimmer className="h-3 w-full rounded" />
                    <Shimmer className="h-3 w-3/4 mx-auto rounded" />
                  </div>
                </div>
              ))
            : offerings.map((offering, idx) => (
                <div
                  key={offering.id}
                  className="reveal group relative pt-8 pb-6 px-6 bg-gradient-to-b from-white to-[#fdfbf7] rounded-t-[3rem] rounded-b-xl border border-amber-50 shadow-[0_4px_15px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_0_40px_-10px_rgba(217,160,81,0.4)] transition-shadow duration-[2000ms] ease-out"
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200/30 via-transparent to-transparent rounded-t-[3rem] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-[2000ms] ease-out pointer-events-none"></div>
                  <div className="absolute inset-1.5 border border-amber-100/40 rounded-t-[2.75rem] rounded-b-lg pointer-events-none group-hover:border-amber-300/60 transition-colors duration-[2000ms] ease-out"></div>
                  <div className="relative z-10 w-14 h-14 mx-auto bg-white rounded-full flex items-center justify-center mb-5 shadow-[0_0_15px_rgba(217,160,81,0.08)] border border-amber-50 group-hover:bg-amber-50/80 group-hover:shadow-[0_0_20px_rgba(217,160,81,0.2)] transition-all duration-[2000ms] ease-out overflow-hidden">
                    {offering.icon?.startsWith("http") ? (
                      <Image src={offering.icon} alt="" width={98} height={98} className="object-fit" unoptimized />
                    ) : (
                      <svg className="w-6 h-6 text-amber-600 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C12 2 7 7 7 12C7 15.3137 9.68629 18 13 18C16.3137 18 19 15.3137 19 12C19 8.5 15.5 5 15.5 5C15.5 5 17 8 17 11C17 12.6569 15.6569 14 14 14C12.3431 14 11 12.6569 11 11C11 8.5 12 2 12 2Z" />
                      </svg>
                    )}
                  </div>
                  <div className="relative z-10 text-center">
                    <h3 className="font-heading font-semibold text-gray-900 text-base mb-2 tracking-wide group-hover:text-amber-950 transition-colors duration-[2000ms] ease-out">
                      {offering.title[i18n.language] || offering.title.en}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {offering.description[i18n.language] || offering.description.en}
                    </p>
                  </div>
                </div>
              ))}
        </div>

        <div className="reveal mt-8 text-center transition-all duration-1000 ease-out delay-500">
          <Button href="/offering" size="lg">{t("offerings.cta")}</Button>
        </div>
      </Container>
    </section>
  );
}
