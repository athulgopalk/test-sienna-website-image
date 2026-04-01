"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Heart, Star, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const premiumEasing = [0.22, 1, 0.36, 1];

const headingVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: premiumEasing },
  },
};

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

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: premiumEasing },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: premiumEasing, delay: 0.2 },
  },
};

const topics = [
  {
    icon: Sparkles,
    title: "Skincare Secrets",
    titleAr: "أسرار العناية بالبشرة",
    desc: "Expert routines for radiant, healthy skin in the UAE climate",
    descAr: "روتين خبير لبشرة مشرقة وصحية في مناخ الإمارات",
  },
  {
    icon: Heart,
    title: "Self-Care Rituals",
    titleAr: "طقوس العناية الذاتية",
    desc: "Transform your home into a personal sanctuary of wellness",
    descAr: "حولي منزلك إلى واحة شخصية للعافية والاسترخاء",
  },
  {
    icon: Star,
    title: "Beauty Trends",
    titleAr: "اتجاهات الجمال",
    desc: "Stay ahead with the latest techniques and treatments",
    descAr: "ابقي في المقدمة مع أحدث التقنيات والعلاجات",
  },
];

export default function BlogPreview({ language }) {
  const isArabic = language === "ar";

  const t = {
    label: isArabic ? "مجلة الجمال" : "BEAUTY JOURNAL",
    title: isArabic ? "نصائح الخبراء وإلهام" : "Expert Tips & Inspiration",
    subtitle: isArabic
      ? "استكشفي أسرار العناية بالبشرة واتجاهات الجمال ونصائح الخبراء من فريقنا المعتمد."
      : "Explore skincare secrets, beauty trends, and expert advice from our team of certified professionals.",
    cta: isArabic ? "اقرأي مدوناتنا" : "Read Our Blogs",
  };

  return (
    <section className="py-8 md:py-20 bg-[#FAF7F2] overflow-hidden">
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

        {/* Topic Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {topics.map((topic, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group p-8 rounded-2xl bg-white border border-transparent shadow-sm transition-all duration-500 ease-[0.22,1,0.36,1] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(133,69,107,0.15)] hover:border-[#85456B]/30 text-center"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00677A] to-[#004D5A] flex items-center justify-center mx-auto mb-5 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-400 ease-out">
                <topic.icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-display text-[#1A1A2E] mb-3">
                {isArabic ? topic.titleAr : topic.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#6B6B80] leading-relaxed">
                {isArabic ? topic.descAr : topic.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="flex justify-end mt-12 pr-2 sm:pr-0"
          variants={buttonVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#00677A] text-white font-medium transition-all duration-300 ease-out hover:bg-[#005464] hover:scale-[1.04] hover:shadow-lg hover:shadow-[#00677A]/20"
          >
            <span>{t.cta}</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-500 ease-[0.22,1,0.36,1] ${isArabic ? "rotate-180 group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"}`}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
