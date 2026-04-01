"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";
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

const popularServices = [
  {
    name: "HydraFacial",
    nameAr: "هيدرافيشل",
    duration: "60 min",
    durationAr: "60 دقيقة",
    category: "Facial",
    categoryAr: "العناية بالوجه",
    icon: "✨",
    description: "Multi-step hydration for dewy, glowing skin",
    descriptionAr: "ترطيب متعدد الخطوات لبشرة ندية ومتألقة",
    image:
      "/images/skincare-treatment.jpg",
  },
  {
    name: "Hot Stone Massage",
    nameAr: "تدليك بالأحجار الساخنة",
    duration: "75 min",
    durationAr: "75 دقيقة",
    category: "Massage",
    categoryAr: "التدليك",
    icon: "💆",
    description: "Warm basalt stones melt tension and restore balance",
    descriptionAr: "أحجار بازلت دافئة تذيب التوتر وتعيد التوازن",
    image:
      "/images/makeup-beauty.jpg",
  },
  {
    name: "Gel Manicure",
    nameAr: "مانيكير جل",
    duration: "60 min",
    durationAr: "60 دقيقة",
    category: "Nails",
    categoryAr: "الأظافر",
    icon: "💅",
    description: "Long-lasting color with mirror-shine finish",
    descriptionAr: "لون طويل الأمد بلمعان مرآوي",
    image:
      "/images/nail-art.jpg",
  },
  {
    name: "Bridal Makeup",
    nameAr: "مكياج عروس",
    duration: "120 min",
    durationAr: "120 دقيقة",
    category: "Makeup",
    categoryAr: "المكياج",
    icon: "💋",
    description: "Flawless bridal artistry for your unforgettable day",
    descriptionAr: "فن مكياج مثالي ليومك الذي لا يُنسى",
    image:
      "/images/bridal-beauty.jpg",
  },
  {
    name: "Keratin Treatment",
    nameAr: "علاج الكيراتين",
    duration: "120 min",
    durationAr: "120 دقيقة",
    category: "Hair",
    categoryAr: "الشعر",
    icon: "💇",
    description: "Silky-smooth, frizz-free hair that lasts for months",
    descriptionAr: "شعر ناعم كالحرير بدون تجعد يدوم لأشهر",
    image:
      "/images/team-styling.jpg",
  },
  {
    name: "Lash Lift & Tint",
    nameAr: "رفع وصبغ الرموش",
    duration: "60 min",
    durationAr: "60 دقيقة",
    category: "Lashes",
    categoryAr: "الرموش",
    icon: "👁️",
    description: "Natural curl and color for wide-awake, captivating eyes",
    descriptionAr: "تجعيد ولون طبيعي لعيون جذابة ومتألقة",
    image:
      "/images/henna-mehndi.jpg",
  },
];

const WHATSAPP_URL =
  "https://wa.me/971502588047?text=Hi%20Sienna%20Leily!%20%F0%9F%91%8B%20I'd%20like%20to%20book%20a%20service%20%E2%9C%A8";

export default function PopularServices({ language }) {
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

  const t = {
    label: isArabic ? "الأكثر طلباً" : "MOST LOVED",
    title: isArabic ? "العلاجات الأكثر شعبية" : "Popular Treatments",
    subtitle: isArabic
      ? "المفضلات التي تحجزها عميلاتنا مراراً وتكراراً"
      : "Handpicked favorites our clients book again and again",
    bookNow: isArabic ? "احجزي الآن" : "Book Now",
  };

  return (
    <section
      className={`py-14 md:py-20 overflow-hidden ${theme === "dark" ? "bg-[#151525]" : "bg-white"}`}
    >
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
            light={theme === "dark"}
          />
        </motion.div>

        {/* Services Grid - Horizontal scroll on mobile, 3-col grid on desktop */}
        <motion.div
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {popularServices.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="min-w-[280px] snap-center md:min-w-0 h-full"
            >
              <div
                className={`group h-full rounded-2xl overflow-hidden border border-transparent shadow-sm transition-all duration-500 ease-[0.22,1,0.36,1] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(133,69,107,0.15)] hover:border-[#85456B]/30 flex flex-col ${
                  theme === "dark" ? "bg-[#1E1E35]" : "bg-white"
                }`}
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={isArabic ? `${service.nameAr} - علاج منزلي فاخر` : `${service.name} - Premium home treatment in Dubai`}
                    width={400}
                    height={192}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.22,1,0.36,1] group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Category Badge */}
                  <span
                    className={`absolute top-3 ${isArabic ? "right-3" : "left-3"} inline-block text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/20`}
                  >
                    {isArabic ? service.categoryAr : service.category}
                  </span>

                  {/* Icon & Name on Image */}
                  <div className="absolute bottom-4 left-4 right-4 transform transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <span className="text-2xl mb-1 block drop-shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(133,69,107,0.5)] origin-left">
                      {service.icon}
                    </span>
                    <h3 className="text-white font-display text-lg leading-tight drop-shadow-lg">
                      {isArabic ? service.nameAr : service.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Duration */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <Clock
                      className={`w-3.5 h-3.5 ${theme === "dark" ? "text-[#85456B]" : "text-[#85456B]"}`}
                    />
                    <span
                      className={`text-xs font-medium ${theme === "dark" ? "text-[#85456B]" : "text-[#85456B]"}`}
                    >
                      {isArabic ? service.durationAr : service.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className={`text-[15px] leading-relaxed mb-4 line-clamp-2 flex-grow ${
                      theme === "dark" ? "text-[#B8B8CC]" : "text-[#6B6B80]"
                    }`}
                  >
                    {isArabic ? service.descriptionAr : service.description}
                  </p>

                  {/* Book Now Button */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-[#85456B] text-white text-sm font-medium transition-all duration-300 ease-out hover:bg-[#6E3858] hover:scale-[1.02] hover:shadow-lg hover:shadow-[#85456B]/20 mt-auto"
                  >
                    <span>{t.bookNow}</span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-500 ease-[0.22,1,0.36,1] ${isArabic ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
