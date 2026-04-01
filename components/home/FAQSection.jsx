"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/faq-data";

// Smooth spring animation config for butter-smooth interactions
const smoothTransition = {
  type: "spring",
  stiffness: 200,
  damping: 24,
  mass: 0.8,
};

// Premium Envelope Card Component
function EnvelopeCard({ question, answer, isOpen, onToggle, index }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      <button
        onClick={onToggle}
        className="w-full text-left relative group outline-none"
      >
        {/* Envelope/Card Container */}
        <motion.div
          layout
          className={`
            relative bg-white rounded-xl overflow-hidden
            border border-[#B8789E]/40
            shadow-sm transition-all duration-500 ease-out
            ${isOpen ? "shadow-lg shadow-[#85456B]/10 border-[#85456B]/40" : "hover:shadow-md hover:shadow-[#85456B]/8"}
          `}
        >
          {/* --- NEW: Sophisticated Background Hover Effect --- */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#B8789E]/0 via-[#B8789E]/[0.03] to-[#85456B]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out pointer-events-none" />

          {/* Decorative seal/ribbon at top - Expands gently on hover */}
          <div
            className={`
            absolute top-0 left-1/2 -translate-x-1/2 h-1 
            bg-gradient-to-r from-transparent via-[#85456B]/40 to-transparent
            transition-all duration-500 ease-out
            ${isOpen ? "w-full opacity-100 via-[#85456B]/60" : "w-12 opacity-60 group-hover:w-1/2 group-hover:opacity-100"}
          `}
          />

          {/* Question (Envelope Front) */}
          <div className="relative z-10 px-6 py-5">
            <div className="flex items-start justify-between gap-4">
              {/* Question number badge */}
              <motion.div
                layout
                className={`
                  flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                  transition-colors duration-500
                  ${isOpen ? "bg-[#85456B] shadow-sm shadow-[#85456B]/20" : "bg-gradient-to-br from-[#85456B]/15 to-[#B8789E]/20 group-hover:from-[#85456B]/20 group-hover:to-[#B8789E]/30"}
                `}
              >
                <span
                  className={`text-xs font-medium transition-colors duration-500 ${isOpen ? "text-white" : "text-[#85456B]"}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </motion.div>

              {/* Question text */}
              <p
                className={`
                flex-1 text-[15px] md:text-base font-medium leading-relaxed pr-2
                transition-colors duration-300
                ${isOpen ? "text-[#85456B]" : "text-[#1A1A2E] group-hover:text-[#2A2A3E]"}
              `}
              >
                {question}
              </p>

              {/* Elegant open/close indicator */}
              <motion.div
                className={`
                  flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center
                  transition-colors duration-500
                  ${isOpen ? "bg-[#85456B] border-[#85456B]" : "bg-[#FAF7F2] border-[#B8789E]/50 group-hover:border-[#85456B]/40 group-hover:bg-white"}
                `}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={smoothTransition}
              >
                <motion.svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`transition-colors duration-300 ${isOpen ? "text-white" : "text-[#85456B]"}`}
                >
                  <path
                    d="M2 4.5L6 8.5L10 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.div>
            </div>
          </div>

          {/* Answer (Envelope Interior) - Butter Smooth Unfold */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  height: smoothTransition,
                  opacity: { duration: 0.3, delay: isOpen ? 0.1 : 0 },
                }}
                className="overflow-hidden"
              >
                {/* Divider line */}
                <div className="mx-6 h-px bg-gradient-to-r from-transparent via-[#B8789E]/60 to-transparent" />

                {/* Answer content with subtle background */}
                <motion.div
                  className="px-6 py-5 bg-gradient-to-b from-[#FAF7F2]/50 to-transparent"
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -5, opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                >
                  <p className="text-sm md:text-[15px] text-[#4A4A5A] leading-[1.7] pl-11">
                    {answer}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </button>
    </motion.div>
  );
}

export default function FAQSection({ language }) {
  const [openIndex, setOpenIndex] = useState(null);
  const isArabic = language === "ar";

  const t = {
    label: isArabic ? "أسئلة؟" : "QUESTIONS?",
    title: isArabic ? "لدينا الإجابات" : "We've Got Answers",
    subtitle: isArabic
      ? "كل ما تحتاجين معرفته عن خدماتنا"
      : "Everything you need to know about our services",
  };

  // Transform FAQ data
  const faqItems = faqs.slice(0, 6).map((faq) => ({
    question: isArabic ? faq.qAr : faq.q,
    answer: isArabic ? faq.aAr : faq.a,
  }));

  return (
    <section className="py-14 md:py-20 bg-[#FAF7F2]">
      <div className="container-premium">
        {/* Compact centered container */}
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-accent tracking-[0.2em] text-[#85456B] mb-4">
              <span className="w-6 h-px bg-[#85456B]/40" />
              {t.label}
              <span className="w-6 h-px bg-[#85456B]/40" />
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-display text-[#1A1A2E]">
              {t.title}
            </h2>
          </motion.div>

          {/* FAQ Cards - Envelope Style */}
          <motion.div layout className="space-y-3">
            {faqItems.map((item, index) => (
              <EnvelopeCard
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
