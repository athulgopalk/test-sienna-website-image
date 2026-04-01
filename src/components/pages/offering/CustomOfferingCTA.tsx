"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";

export default function CustomOfferingCTA() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="py-24 lg:py-32 bg-[#4a0404] relative overflow-hidden" ref={ref}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes offeringGlow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.05); }
        }
        .offering-glow {
          animation: offeringGlow 14s ease-in-out infinite;
        }
      `,
        }}
      />

      {/* Sacred pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23F5C300' stroke-width='0.5'%3E%3Ccircle cx='40' cy='40' r='25'/%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cline x1='40' y1='10' x2='40' y2='70'/%3E%3Cline x1='10' y1='40' x2='70' y2='40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-[-15%] right-[5%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none offering-glow" />
      <div
        className="absolute bottom-[-15%] left-[5%] w-[350px] h-[350px] bg-amber-400/4 rounded-full blur-[120px] pointer-events-none offering-glow"
        style={{ animationDelay: "-7s" }}
      />

      <Container className="relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Decorative divider */}
          <div className="reveal flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#F5C300]/40" />
            <svg className="w-5 h-5 text-[#F5C300]/60" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#F5C300]/40" />
          </div>

          <div className="reveal">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#F5C300] mb-3">
              {t("offeringPage.customPreTitle")}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              {t("offeringPage.customTitle")}
            </h2>
          </div>

          <p className="reveal mt-6 text-base sm:text-lg text-white/70 leading-relaxed font-light">
            {t("offeringPage.customDesc")}
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="tel:+919061649101"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/30 hover:border-white/60"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {t("offeringPage.customCall")}
            </Button>

            <Button
              href="https://wa.me/919061649101"
              variant="whatsapp"
              size="lg"
              external
              className="w-full sm:w-auto"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 00.917.918l4.458-1.495A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.395 0-4.612-.7-6.49-1.9l-.453-.29-2.65.889.889-2.65-.29-.453A9.957 9.957 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              {t("offeringPage.customWhatsapp")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
