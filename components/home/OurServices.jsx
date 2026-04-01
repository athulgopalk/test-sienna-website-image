"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { serviceCategories } from "@/lib/services-data";

// Reorder services to put massage last
const orderedServices = [
  ...serviceCategories.filter((cat) => cat.id !== "massage"),
  ...serviceCategories.filter((cat) => cat.id === "massage"),
];

// Premium easing curve (Linear/Apple style) for calm, sophisticated motion
const premiumEasing = [0.22, 1, 0.36, 1];

// Blur Reveal for headings
const headingVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: premiumEasing,
    },
  },
};

// Stagger system for cards
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// Fade Up + Scale Reveal for individual cards
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: premiumEasing,
    },
  },
};

// Soft fade and scale for the CTA button
const buttonVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: premiumEasing,
      delay: 0.2,
    },
  },
};

export default function OurServices({ language }) {
  const isArabic = language === "ar";

  const t = {
    label: isArabic ? "ما نقدمه" : "WHAT WE OFFER",
    title: isArabic ? "خدماتنا المميزة" : "Our Signature Services",
    subtitle: isArabic
      ? "من الفيشل المنعش إلى الأظافر المثالية، والتدليك المريح إلى إطلالات العروس المذهلة — اكتشفي مجموعتنا الكاملة من العلاجات الفاخرة، جميعها تصل إلى بابك."
      : "From rejuvenating facials to flawless nails, relaxing massages to stunning bridal looks — discover our complete range of luxury treatments, all delivered to your door.",
    viewAll: isArabic ? "استكشفي جميع الخدمات" : "Explore All Services",
    services: isArabic ? "خدمات" : "services",
    view: isArabic ? "عرض" : "View",
  };

  return (
    <section className="py-14 md:py-28 bg-[#FAF7F2] overflow-hidden">
      <div className="container-premium">
        {/* Animated Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          <SectionHeading
            label={t.label}
            title={t.title}
            subtitle={t.subtitle}
            align="center"
          />
        </motion.div>

        {/* Services Grid - Consistent sizing with Staggered Reveal */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {orderedServices.slice(0, 8).map((cat) => (
            <motion.div key={cat.id} variants={cardVariants} className="h-full">
              <Link
                href={`/services#${cat.id}`}
                className="group block h-full bg-white rounded-2xl overflow-hidden border border-transparent shadow-sm transition-all duration-500 ease-[0.22,1,0.36,1] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(133,69,107,0.15)] hover:border-[#85456B]/30"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={isArabic ? `${cat.nameAr} - خدمات منزلية من سيينا ليلي` : `${cat.name} - Home service by Sienna Leily Dubai`}
                    width={400}
                    height={192}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.22,1,0.36,1] group-hover:scale-[1.08]"
                  />
                  {/* ENHANCED:*/}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                  <div className="absolute bottom-4 left-4 right-4 transform transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    {/* ENHANCED: Icon gets a subtle gold glow and scales up smoothly */}
                    <span className="text-2xl mb-1 block drop-shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(133,69,107,0.5)] origin-left">
                      {cat.icon}
                    </span>
                    <h3 className="text-white font-display text-lg leading-tight drop-shadow-lg transition-colors duration-500">
                      {isArabic ? cat.nameAr : cat.name}
                    </h3>
                  </div>
                </div>

                {/* Content - Fixed height with flex */}
                <div className="p-5 flex flex-col h-[130px] relative">
                  {/* ENHANCED: Description text darkens slightly to draw attention */}
                  <p className="text-[15px] text-[#6B6B80] mb-auto line-clamp-2 leading-relaxed transition-colors duration-500 group-hover:text-gray-800">
                    {isArabic ? cat.descriptionAr : cat.description}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-[#85456B] font-medium transition-transform duration-500">
                      {cat.services.length} {t.services}
                    </span>

                    {/* ENHANCED: View container and arrow get a much smoother, deliberate slide and color shift */}
                    <span className="text-xs font-medium text-[#9A9AB0] flex items-center gap-1 group-hover:text-[#85456B] transition-colors duration-500">
                      {t.view}
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform duration-500 ease-[0.22,1,0.36,1] ${isArabic ? "group-hover:-translate-x-2" : "group-hover:translate-x-2"}`}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button - Fade up & hover scale */}
        <motion.div
          className="flex justify-end mt-12 pr-2 sm:pr-0"
          variants={buttonVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[#00677A] text-[#00677A] font-medium transition-all duration-300 ease-out hover:bg-[#00677A] hover:text-white hover:scale-[1.04] hover:shadow-lg hover:shadow-[#00677A]/20"
          >
            <span>{t.viewAll}</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-500 ease-[0.22,1,0.36,1] ${isArabic ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"}`}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
