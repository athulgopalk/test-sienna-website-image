"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const HERO_IMAGE =
  "/images/bridal-beauty.jpg";

// Premium Easing Curve
const premiumEasing = [0.22, 1, 0.36, 1];

// Animation Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEasing },
  },
};

const blurReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: premiumEasing },
  },
};

const softZoom = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: premiumEasing },
  },
};

export default function HomeHero({ language }) {
  const isArabic = language === "ar";

  const t = useMemo(
    () => ({
      label: isArabic
        ? "خدمات التجميل المنزلية الراقية في دبي"
        : "DUBAI'S PREMIER HOME BEAUTY",
      title1: isArabic ? "أناقة بلا عناء" : "Effortless Glamour",
      title2: isArabic ? "تصل إلى بابك" : "At Your Doorstep",
      subtitle: isArabic
        ? "انغمسي في علاجات تجميل خمس نجوم دون مغادرة منزلك. خبيراتنا المعتمدات والمُختارات بعناية يجلبن منتجات فاخرة وأيدٍ ماهرة وأجواء سبا هادئة مباشرة إليك — في أي مكان في الإمارات."
        : "Indulge in five-star beauty treatments without leaving home. Our vetted, certified professionals bring premium products, expert hands, and a serene spa atmosphere directly to you — anywhere in the UAE.",
      cta1: isArabic ? "احجزي جلستك" : "Book Your Session",
      cta2: isArabic ? "اكتشفي الخدمات" : "Discover Services",
    }),
    [isArabic],
  );

  const stats = useMemo(
    () => [
      {
        value: 500,
        suffix: "+",
        label: isArabic ? "عميلة تمت خدمتها" : "Clients Served",
      },
      {
        value: 50,
        suffix: "+",
        label: isArabic ? "خبيرة تجميل" : "Expert Beauticians",
      },
      {
        value: 4.9,
        suffix: "",
        label: isArabic ? "تقييم جوجل" : "Google Rating",
      },
    ],
    [isArabic],
  );

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#FAF7F2]">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-10 left-[5%] w-80 h-80 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(133,69,107,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "subtleFloat 15s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-10 right-[10%] w-96 h-96 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(184,120,158,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "subtleFloat 18s ease-in-out infinite reverse",
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(135deg, transparent 40%, rgba(133,69,107,0.03) 50%, transparent 60%)",
            animation: "shimmer 8s ease-in-out infinite",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-[#85456B]/20 animate-pulse" />
        <div
          className="absolute top-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-[#B8789E]/30 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 w-1 h-1 rounded-full bg-[#85456B]/15 animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="container-premium relative z-10 pt-40 md:pt-44 lg:pt-36 pb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isArabic ? "lg:flex-row-reverse" : ""}`}
        >
          {/* Left Side - Text Content */}
          <div className={`${isArabic ? "lg:order-2" : "lg:order-1"}`}>
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-4 md:py-0 rounded-full bg-[#85456B]/10 border border-[#85456B]/20 text-xs font-accent tracking-[0.2em] text-[#85456B] mb-6 invisible md:visible mt-6 md:mt-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.label}</span>  
            </motion.div>

            <motion.h1
              variants={blurReveal}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-display text-[#1A1A2E] leading-[1.1] mb-6"
            >
              <span className="block">{t.title1}</span>
              <span className="block text-gradient  mt-1">
                {t.title2}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-base md:text-lg text-[#6B6B80] max-w-xl mb-8 leading-relaxed"
            >
              {t.subtitle}
            </motion.p>   

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#85456B] text-white font-medium shadow-lg shadow-[#85456B]/25 hover:bg-[#6E3858] hover:shadow-xl hover:shadow-[#85456B]/40 transition-all duration-300"
                >
                  <span>{t.cta1}</span>
                  <motion.div
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent border-2 border-[#00677A]/40 text-[#00677A] font-medium hover:bg-[#00677A] hover:text-white hover:border-[#00677A] transition-all duration-300"
                >
                  <span>{t.cta2}</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-8 md:gap-10"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="text-center sm:text-left"
                >
                  <div className="text-3xl sm:text-4xl font-display text-gradient">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={2}
                    />
                  </div>
                  <div className="text-xs sm:text-sm text-[#6B6B80] uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Image */}
          <motion.div
            className={`relative ${isArabic ? "lg:order-1" : "lg:order-2"}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-gradient-to-br from-[#85456B]/20 to-[#B8789E]/30 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-3xl border-2 border-[#85456B]/20 -z-10" />

              <motion.div
                variants={softZoom}
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#1A1A2E]/10"
              >
                <img
                  src={HERO_IMAGE}
                  alt={isArabic ? "خدمات التجميل المنزلية الفاخرة في دبي - سيينا ليلي" : "Luxury home beauty and bridal makeup services in Dubai - Sienna Leily"}
                  className="w-full h-[400px] sm:h-[450px] lg:h-[550px] object-cover"
                  width={600}
                  height={550}
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/10 via-transparent to-transparent" />
              </motion.div>

              <motion.div
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: premiumEasing },
                }}
                className="absolute -top-10 -right-3 sm:-top-10 sm:-right-5 bg-white rounded-2xl px-5 py-4 shadow-xl shadow-[#1A1A2E]/10 cursor-default z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#85456B] to-[#B8956A] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-display text-lg text-[#1A1A2E]">
                      5-Star
                    </div>
                    <div className="text-xs text-[#6B6B80]">
                      {isArabic ? "خدمة فاخرة" : "Luxury Service"}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Interactive Premium Scroll Indicator */}
      {/* <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 cursor-pointer group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() =>
          window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })
        }
      >
        <span className="text-xs text-[#6B6B80] uppercase tracking-[0.2em] mb-3 transition-colors group-hover:text-[#85456B]">
          {isArabic ? "اسحبي للأسفل" : "Scroll"}
        </span>
        <div className="w-6 h-11 rounded-full border border-[#85456B]/40 flex justify-center pt-2 pb-2 bg-white/30 backdrop-blur-sm shadow-sm transition-colors group-hover:border-[#85456B]">
          <motion.div
            className="w-1 h-2 bg-[#85456B] rounded-full"
            animate={{
              y: [0, 16, 0],
              opacity: [1, 0.4, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div> */}

    </section>
  );
}
