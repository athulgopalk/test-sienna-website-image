"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

const offers = [
  {
    badge: "NEW CLIENT",
    badgeAr: "عميلة جديدة",
    title: "First Session Welcome",
    titleAr: "ترحيب بالجلسة الأولى",
    desc: "Enjoy a complimentary upgrade on your very first booking with us. Because first impressions matter.",
    descAr: "استمتعي بترقية مجانية في حجزك الأول معنا. لأن الانطباع الأول يهم.",
    color: "#85456B",
    badgeTextColor: "#FFFFFF",
    image:
      "/images/salon-interior.jpg",
  },
  {
    badge: "BRIDAL",
    badgeAr: "عروس",
    title: "Bridal Glow Package",
    titleAr: "باقة إشراقة العروس",
    desc: "A complete head-to-toe beauty experience designed for brides-to-be. Hair, makeup, nails, and skin prep in one session.",
    descAr:
      "تجربة جمال كاملة من الرأس إلى القدمين مصممة للعرائس. شعر ومكياج وأظافر وتحضير بشرة في جلسة واحدة.",
    color: "#00677A",
    badgeTextColor: "#FFFFFF",
    image:
      "/images/bridal-beauty.jpg",
  },
  {
    badge: "REFER & EARN",
    badgeAr: "أحيلي واكسبي",
    title: "Share the Love",
    titleAr: "شاركي الحب",
    desc: "Refer a friend and you both enjoy exclusive benefits on your next booking. Beauty is better together.",
    descAr:
      "أحيلي صديقة واستمتعا معاً بمزايا حصرية في حجزكما القادم. الجمال أفضل معاً.",
    color: "#85456B",
    badgeTextColor: "#FFFFFF",
    image: "/refer-and-earn.jpeg",
  },
];

const WHATSAPP_URL =
  "https://wa.me/971502588047?text=Hi%20Sienna%20Leily!%20I'd%20like%20to%20enquire%20about%20your%20services%20and%20offers";

export default function SpecialOffers({ language }) {
  const isArabic = language === "ar";

  const t = {
    label: isArabic ? "عروض حصرية" : "EXCLUSIVE OFFERS",
    title: isArabic ? "باقات مميزة لك" : "Special Packages for You",
    subtitle: isArabic
      ? "دللي نفسك أو شخصاً عزيزاً مع باقاتنا المميزة لفترة محدودة"
      : "Treat yourself or someone special with our limited-time beauty packages",
    enquire: isArabic ? "استفسري الآن" : "Enquire Now",
  };

  return (
    <section className="py-14 md:py-18  bg-white overflow-hidden">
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

        {/* Offer Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-7"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
        >
          {offers.map((offer, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group h-full"
            >
              <div className="h-full rounded-2xl bg-white border border-[#B8789E]/40 shadow-sm overflow-hidden transition-all duration-500 ease-[0.22,1,0.36,1] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(133,69,107,0.18)] hover:border-[#85456B]/40 flex flex-col">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={isArabic ? `${offer.titleAr} - عرض خاص من سيينا ليلي` : `${offer.title} - Special offer by Sienna Leily`}
                    width={400}
                    height={208}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.22,1,0.36,1] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                  {/* Badge on image */}
                  <span
                    className="absolute top-4 left-4 inline-block text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md"
                    style={{
                      backgroundColor: offer.color,
                      color: offer.badgeTextColor,
                    }}
                  >
                    {isArabic ? offer.badgeAr : offer.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <h3 className="text-xl font-display text-[#1A1A2E] mb-3 group-hover:text-[#85456B] transition-colors duration-300">
                    {isArabic ? offer.titleAr : offer.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[15px] text-[#6B6B80] leading-relaxed mb-6 flex-1">
                    {isArabic ? offer.descAr : offer.desc}
                  </p>

                  {/* CTA Button */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 ease-out group/btn"
                    style={{ color: offer.color }}
                  >
                    <span>{t.enquire}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-500 ease-[0.22,1,0.36,1] ${isArabic ? "rotate-180 group-hover/btn:-translate-x-1.5" : "group-hover/btn:translate-x-1.5"}`}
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
