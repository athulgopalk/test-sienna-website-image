"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

export default function VisitSection() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section
      id="visit"
      className="min-h-[100svh] flex flex-col justify-center py-12 bg-white relative overflow-hidden"
      ref={ref}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes subtleBreathe {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        .animate-breathe {
          animation: subtleBreathe 10s ease-in-out infinite;
        }
        .visit-card {
          transition: all 1.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .visit-card:hover {
          box-shadow: 0 20px 50px -10px rgba(0,0,0,0.1);
        }
      `,
        }}
      />

      {/* Background Divine Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-100/30 blur-[120px] animate-breathe" />
        <div
          className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-50/20 blur-[120px] animate-breathe"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      <Container className="relative z-10">
        <div className="reveal">
          <SectionTitle
            preTitle={t("visit.preTitle")}
            title={t("visit.title")}
            subtitle={t("visit.subtitle")}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Sunday Card - Solar Theme */}
          <div className="reveal visit-card group relative bg-[#fffcf5] rounded-2xl p-8 border border-amber-100/50 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.08),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-[2000ms]" />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shadow-inner group-hover:bg-amber-200 transition-colors duration-[2000ms]">
                <svg
                  className="w-6 h-6 text-amber-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-heading font-bold text-gray-900 text-xl tracking-tight">
                  {t("visit.sunday")}
                </h3>
                <p className="text-xs text-amber-700 font-semibold uppercase tracking-widest">
                  {t("visit.sundayLabel")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-amber-50 group-hover:border-amber-200 transition-colors duration-[2000ms]">
                <p className="text-[10px] text-gray-400 uppercase tracking-tighter mb-1">
                  {t("visit.opening")}
                </p>
                <p className="font-heading font-bold text-gray-900 text-lg">
                  {t("visit.sundayOpen")}
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-amber-50 group-hover:border-amber-200 transition-colors duration-[2000ms]">
                <p className="text-[10px] text-gray-400 uppercase tracking-tighter mb-1">
                  {t("visit.closing")}
                </p>
                <p className="font-heading font-bold text-gray-900 text-lg">
                  {t("visit.sundayClose")}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed italic border-l-2 border-amber-200 pl-4">
              {t("visit.sundayRitual")}
            </p>
          </div>

          {/* Amavasi Card - Lunar Theme */}
          <div className="reveal visit-card group relative bg-[#0a0c10] rounded-2xl p-8 border border-white/5 overflow-hidden text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-[2000ms]" />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors duration-[2000ms]">
                <svg
                  className="w-6 h-6 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-xl tracking-tight">
                  {t("visit.amavasi")}
                </h3>
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-widest">
                  {t("visit.amavasiLabel")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10 group-hover:border-white/20 transition-colors duration-[2000ms]">
                <p className="text-[10px] text-gray-500 uppercase tracking-tighter mb-1">
                  {t("visit.opening")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.amavasiOpen")}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10 group-hover:border-white/20 transition-colors duration-[2000ms]">
                <p className="text-[10px] text-gray-500 uppercase tracking-tighter mb-1">
                  {t("visit.closing")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.amavasiClose")}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed italic border-l-2 border-white/10 pl-4">
              {t("visit.amavasiRitual")}
            </p>
          </div>
        </div>

        <p className="reveal mt-10 text-center text-[13px] text-gray-400 font-medium tracking-wide italic">
          — {t("visit.note")} —
        </p>
      </Container>
    </section>
  );
}
