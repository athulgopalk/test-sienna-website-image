"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function BlessingsCTA() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="py-20 sm:py-24 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      {/* Subtle sacred pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%234a0404' stroke-width='0.4'%3E%3Ccircle cx='50' cy='50' r='30'/%3E%3Ccircle cx='50' cy='50' r='15'/%3E%3Cline x1='50' y1='15' x2='50' y2='85'/%3E%3Cline x1='15' y1='50' x2='85' y2='50'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-amber-100/30 rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Decorative top divider */}
        <div className="reveal flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#F5C300]/50" />
          <svg className="w-5 h-5 text-[#F5C300]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#F5C300]/50" />
        </div>

        <div className="reveal text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-gray-900 leading-tight">
            {t("blessingsCta.title")}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed font-light">
            {t("blessingsCta.subtitle")}
          </p>
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/offering" size="lg">
            {t("blessingsCta.bookOffering")}
          </Button>
          <Button
            href="https://wa.me/919061649101"
            variant="whatsapp"
            size="lg"
            external
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 00.917.918l4.458-1.495A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.395 0-4.612-.7-6.49-1.9l-.453-.29-2.65.889.889-2.65-.29-.453A9.957 9.957 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            {t("blessingsCta.whatsapp")}
          </Button>
          <Button href="tel:+919061649101" variant="secondary" size="lg">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {t("blessingsCta.call")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
