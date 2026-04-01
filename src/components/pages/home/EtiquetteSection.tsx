"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { useGuidelines } from "@/lib/query/hooks";
import { Shimmer } from "@/components/common/Shimmer";
import { Guideline } from "@/lib/api/endpoints";

export default function EtiquetteSection() {
  const { t, i18n } = useTranslation();
  const ref = useReveal();
  const { data: guidelinesData, isLoading } = useGuidelines();
  const guidelines = guidelinesData?.data ?? [];
  const [selected, setSelected] = useState<Guideline | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-white" ref={ref}>
      <Container>
        {/* Decorative top element */}
        <div className="reveal flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#F5C300]/40" />
          <svg className="w-5 h-5 text-[#F5C300]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#F5C300]/40" />
        </div>

        <div className="reveal">
          <SectionTitle preTitle={t("etiquette.preTitle")} title={t("etiquette.title")} />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="bg-[#faf5eb] rounded-xl p-6 border border-amber-50">
                  <Shimmer className="w-8 h-8 rounded-full mb-3" />
                  <Shimmer className="h-4 w-3/4 rounded mb-2" />
                  <Shimmer className="h-3 w-full rounded mb-1" />
                  <Shimmer className="h-3 w-2/3 rounded" />
                </div>
              ))
            : guidelines.map((g, idx) => (
                <div
                  key={g.id}
                  className="reveal bg-[#faf5eb] rounded-xl p-6 border border-amber-50 transition-all duration-700 hover:shadow-md cursor-pointer group"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  onClick={() => setSelected(g)}
                >
                  <div className="w-8 h-8 rounded-full bg-[#4a0404]/10 flex items-center justify-center mb-3">
                    <span className="text-sm font-bold text-[#4a0404]">{idx + 1}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-gray-900 text-sm mb-2">
                    {g.title[i18n.language] || g.title.en}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {g.description[i18n.language] || g.description.en}
                  </p>
                  <span className="inline-block mt-3 text-xs font-medium text-[#4a0404] group-hover:underline transition-all duration-500">
                    Read more
                  </span>
                </div>
              ))}
        </div>

        {/* Decorative bottom element */}
        <div className="reveal mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#F5C300]/30" />
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]/50" />
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#F5C300]/30" />
        </div>
      </Container>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Modal Content */}
          <div
            className="relative bg-[#faf5eb] rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden border border-amber-100/50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-8 pt-8 pb-5 border-b border-amber-100/60">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#4a0404]/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#4a0404]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    {selected.title[i18n.language] || selected.title.en}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 p-1.5 rounded-full text-gray-400 hover:text-[#4a0404] hover:bg-white/60 transition-all duration-300 cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body – scrollable */}
            <div className="px-8 py-6 overflow-y-auto">
              <p className="text-gray-600 text-sm sm:text-base leading-loose whitespace-pre-line">
                {selected.description[i18n.language] || selected.description.en}
              </p>
            </div>

            {/* Footer */}
            <div className="px-8 py-5 border-t border-amber-100/60">
              <button
                onClick={() => setSelected(null)}
                className="w-full py-2.5 bg-[#4a0404] text-white text-sm font-medium rounded-xl hover:bg-[#360303] transition-colors duration-500 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
