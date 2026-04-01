"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Award, Sparkles, Shield, Heart } from "lucide-react";

const ABOUT_IMAGE =
  "/images/facial-skincare.jpg";
const ABOUT_IMAGE_2 =
  "/images/spa-relaxation.jpg";

// Softer, more luxurious easing curves
const easePremium = [0.23, 1, 0.32, 1]; // ≈ "power4.out" feel – very smooth finish
const easeOutSoft = [0.4, 0, 0.2, 1]; // for hovers / subtle lifts

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // slightly longer stagger → silkier cascade
      delayChildren: 0.15,
    },
  },
};

const fadeUpBlur = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: easePremium },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easePremium },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.85, ease: easePremium },
  },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.95, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.4, ease: easePremium },
  },
};

export default function WhyChooseUs({ language }) {
  const isArabic = language === "ar";
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("sl-theme") || "light";
    setTheme(savedTheme);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          setTheme(
            document.documentElement.getAttribute("data-theme") || "light",
          );
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: MapPin,
      title: isArabic ? "على بابك" : "At Your Doorstep",
      desc: isArabic
        ? "نجلب تجربة السبا الكاملة — المنتجات والمعدات والخبرة — مباشرة إلى منزلك أو فيلتك أو فندقك أو مكتبك."
        : "We bring the full spa experience — products, equipment, and expertise — directly to your home, villa, hotel, or office.",
    },
    {
      icon: Clock,
      title: isArabic ? "7 أيام أسبوعياً" : "7 Days a Week",
      desc: isArabic
        ? "صباحاً أو بعد الظهر أو مساءً — جدولنا المرن يتكيف مع نمط حياتك، كل يوم في الأسبوع."
        : "Morning, afternoon, or evening — our flexible scheduling adapts to your lifestyle, every single day of the week.",
    },
    {
      icon: Award,
      title: isArabic ? "خبراء معتمدون" : "Certified Experts",
      desc: isArabic
        ? "كل خبيرة تجميل مدربة مهنياً ومعتمدة من هيئة الصحة بدبي ومُتحقق من خلفيتها شخصياً."
        : "Every beautician is professionally trained, DHA-certified, and personally vetted through background verification.",
    },
    {
      icon: Sparkles,
      title: isArabic ? "منتجات فاخرة" : "Premium Products",
      desc: isArabic
        ? "فقط المنتجات الفاخرة المعتمدة من أطباء الجلدية من علامات تجارية دولية موثوقة تلمس بشرتك."
        : "Only luxury-grade, dermatologist-approved products from trusted international brands touch your skin.",
    },
    {
      icon: Shield,
      title: isArabic ? "الخصوصية أولاً" : "Privacy First",
      desc: isArabic
        ? "استمتعي بخصوصية تامة في راحة مساحتك الخاصة — بدون ازدحام الصالونات، بدون انتظار."
        : "Enjoy complete discretion in the comfort of your own space — no salon crowds, no waiting.",
    },
    {
      icon: Heart,
      title: isArabic ? "عناية شخصية" : "Personalized Care",
      desc: isArabic
        ? "لا يوجد علاجان متشابهان. خبيرة التجميل تخصص كل جلسة حسب نوع بشرتك وتفضيلاتك وأهدافك."
        : "No two treatments are the same. Your beautician customizes every session to your skin type, preferences, and goals.",
    },
  ];

  const t = {
    label: isArabic ? "تميز سيينا ليلي" : "THE SIENNA LEILY DIFFERENCE",
    title: isArabic ? "لماذا تثق بنا الآلاف" : "Why Thousands Trust Us",
  };

  return (
    <section
      className={`py-5 pb-14 md:py-15 overflow-hidden ${theme === "dark" ? "bg-[#151525]" : "bg-white"}`}
    >
      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-8%" }} // gentler trigger
            className={isArabic ? "lg:order-2" : ""}
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-accent tracking-[0.25em] uppercase text-[#85456B] mb-4"
            >
              ✦ {t.label} ✦
            </motion.span>

            <motion.h2
              variants={fadeUpBlur}
              className={`text-3xl sm:text-4xl md:text-5xl font-display mb-10 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
            >
              {t.title}
            </motion.h2>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feat, idx) => (
                <motion.div
                  key={idx}
                  variants={cardReveal}
                  whileHover={{
                    y: -8, // slightly bigger lift
                    scale: 1.025,
                    transition: { duration: 0.5, ease: easeOutSoft },
                  }}
                  className={`flex gap-4 p-5 rounded-2xl transition-all duration-400 group hover:shadow-xl ${
                    theme === "dark"
                      ? "hover:bg-[#222236]"
                      : "hover:bg-[#FDFAF5]"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-400 ease-out">
                    <feat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4
                      className={`font-semibold mb-1.5 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {feat.title}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed ${theme === "dark" ? "text-[#B8B8CC]" : "text-[#6B6B80]"}`}
                    >
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-8%" }}
            variants={staggerContainer}
            className={`relative ${isArabic ? "lg:order-1" : ""}`}
          >
            {/* Main Image */}
            <motion.div
              variants={imageReveal}
              whileHover={{
                scale: 1.035,
                transition: { duration: 0.9, ease: easePremium },
              }}
              className="aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 dark:ring-white/5"
            >
              <motion.img
                whileHover={{
                  scale: 1.08,
                  transition: { duration: 1.2, ease: easePremium },
                }}
                src={ABOUT_IMAGE}
                alt={isArabic ? "خبيرة عناية بالبشرة معتمدة من سيينا ليلي" : "Certified skincare specialist performing facial treatment at home in Dubai"}
                width={500}
                height={500}
                className="w-full h-full object-cover origin-center"
              />
            </motion.div>

            {/* Secondary Image – smoother float */}
            <motion.div
              variants={fadeUp}
              className="absolute -bottom-12 sm:-bottom-10 -left-3 sm:-left-10 w-28 sm:w-48 aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white/90 dark:border-white/10"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{
                  duration: 6.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-full"
              >
                <img
                  src={ABOUT_IMAGE_2}
                  alt={isArabic ? "علاج سبا واسترخاء منزلي فاخر" : "Relaxing home spa treatment by Sienna Leily"}
                  width={192}
                  height={192}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Floating Badge – smoother & softer motion */}
            <motion.div
              variants={fadeUpBlur}
              className={`absolute -top-4 right-2 sm:-top-6 sm:-right-6 rounded-2xl p-3 sm:p-4 shadow-xl flex items-center gap-3 sm:gap-4 ${
                theme === "dark"
                  ? "bg-[#1E1E35]/90 backdrop-blur-sm"
                  : "bg-white/90 backdrop-blur-sm"
              } border border-white/10 z-10`}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center text-white shadow-lg">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <div>
                  <div
                    className={`font-semibold text-base ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                  >
                    {isArabic ? "+50 خبيرة" : "50+ Experts"}
                  </div>
                  <div
                    className={`text-xs ${theme === "dark" ? "text-[#A0A0C0]" : "text-[#8A8AA0]"}`}
                  >
                    {isArabic ? "معتمدات" : "Certified"}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
