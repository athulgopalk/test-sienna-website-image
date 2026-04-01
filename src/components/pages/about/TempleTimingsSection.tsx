"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";

export default function TempleTimingsSection() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="py-24 lg:py-32 bg-[#4a0404] relative overflow-hidden" ref={ref}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes sacredFloat {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 0.6; transform: translateY(-8px); }
        }
        .sacred-float {
          animation: sacredFloat 15s ease-in-out infinite;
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
      <div className="absolute top-[-10%] right-[10%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none sacred-float" />
      <div
        className="absolute bottom-[-10%] left-[10%] w-[350px] h-[350px] bg-amber-400/4 rounded-full blur-[120px] pointer-events-none sacred-float"
        style={{ animationDelay: "-7.5s" }}
      />

      <Container className="relative z-10">
        <div className="reveal text-center">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#F5C300] mb-3">
            {t("aboutPage.timingsPreTitle")}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight">
            {t("aboutPage.timingsTitle")}
          </h2>
          <div className="temple-divider mt-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" />
          </div>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Sunday */}
          <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/8 hover:border-[#F5C300]/20 transition-all duration-[2000ms]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-400/10">
                <svg
                  className="w-6 h-6 text-[#F5C300]"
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
                <h3 className="font-heading font-bold text-white text-xl tracking-tight">
                  {t("visit.sunday")}
                </h3>
                <p className="text-xs text-[#F5C300] font-semibold uppercase tracking-widest">
                  {t("visit.sundayLabel")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                  {t("visit.opening")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.sundayOpen")}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                  {t("visit.closing")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.sundayClose")}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/50 leading-relaxed italic border-l-2 border-[#F5C300]/20 pl-4">
              {t("visit.sundayRitual")}
            </p>
          </div>

          {/* Amavasi */}
          <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/8 hover:border-[#F5C300]/20 transition-all duration-[2000ms]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-400/10">
                <svg
                  className="w-6 h-6 text-[#F5C300]"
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
                <p className="text-xs text-[#F5C300] font-semibold uppercase tracking-widest">
                  {t("visit.amavasiLabel")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                  {t("visit.opening")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.amavasiOpen")}
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                  {t("visit.closing")}
                </p>
                <p className="font-heading font-bold text-white text-lg">
                  {t("visit.amavasiClose")}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/50 leading-relaxed italic border-l-2 border-[#F5C300]/20 pl-4">
              {t("visit.amavasiRitual")}
            </p>
          </div>
        </div>

        <p className="reveal mt-10 text-center text-[13px] text-white/35 font-medium tracking-wide italic">
          — {t("aboutPage.timingsNote")} —
        </p>
      </Container>
    </section>
  );
}
