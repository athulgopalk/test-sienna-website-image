"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { getPopularAreas } from "@/lib/areas-data";

// Premium Custom Easing (Apple/Linear style) - buttery smooth
const premiumEasing = [0.22, 1, 0.36, 1];

const blurReveal = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)", scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: { duration: 1.2, ease: premiumEasing },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 50, scale: 0.96, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: premiumEasing },
  },
};

export default function ServiceAreas({ language }) {
  const isArabic = language === "ar";
  const popularAreas = getPopularAreas();

  const t = {
    label: isArabic ? "مناطق الخدمة" : "SERVICE AREAS",
    title: isArabic ? "أين نخدمك" : "Where We Serve",
    subtitle: isArabic
      ? "خدمات تجميل منزلية فاخرة في جميع أنحاء دبي"
      : "Luxury home beauty services across Dubai",
    viewAll: isArabic ? "عرض جميع المناطق" : "View All Areas",
  };

  return (
    <section className="py-14 md:py-20 bg-gradient-to-br from-[#1A1A2E] via-[#22223B] to-[#1A1A2E] relative overflow-hidden z-0">
      {/* Background Pattern with Subtle Infinite Motion */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10">
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #85456B 1.5px, transparent 0)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Ambient Deep Glow for 3D Depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[60%] bg-[#85456B]/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="container-premium relative z-10">
        {/* Heading Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={blurReveal}
        >
          <SectionHeading
            label={t.label}
            title={t.title}
            subtitle={t.subtitle}
            align="center"
            light={true}
          />
        </motion.div>

        {/* Areas Grid with Staggered Animations */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16 max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {popularAreas.map((area) => (
            <motion.div
              key={area.id}
              variants={cardReveal}
              whileHover={{
                y: -10,
                transition: { duration: 0.5, ease: premiumEasing },
              }}
              className="h-full"
            >
              <div
                className="group block bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-[#85456B]/40 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[#85456B]/5 h-full flex flex-col cursor-default"
              >
                {/* Image Section */}
                <div className="relative h-48 sm:h-40 overflow-hidden">
                  <img
                    src={area.image}
                    alt={isArabic ? `خدمات تجميل منزلية في ${area.nameAr}` : `Home beauty services in ${area.name}`}
                    width={400}
                    height={192}
                    loading="lazy"
                    className="block w-full h-full object-cover transition-transform duration-[1200ms]  "
                  />
                  {/* Smoother Dual Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-80" />

                  <div className="absolute bottom-4 left-5 right-5 z-10">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <MapPin className="w-4 h-4 text-[#85456B] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                      <h3 className="text-white font-display text-xl transition-colors duration-300">
                        {isArabic ? area.nameAr : area.name}
                      </h3>
                    </div>
                    <p className="text-sm text-white/70 font-light tracking-wide pl-6">
                      {area.deliveryTime}
                    </p>
                  </div>
                </div>

                {/* Landmarks Section */}
                <div className="px-5 pb-5 pt-3 flex-grow flex flex-col justify-end bg-gradient-to-b from-transparent to-white/[0.02]">
                  <div className="flex flex-wrap gap-1.5">
                    {(isArabic ? (area.landmarksAr || area.landmarks) : area.landmarks).slice(0, 3).map((landmark, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2.5 py-1.5 rounded-full bg-white/8 text-white/70 border border-white/10 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#85456B]/20 group-hover:text-white group-hover:border-[#85456B]/30 whitespace-nowrap"
                      >
                        {landmark}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button - Hidden */}
      </div>
    </section>
  );
}
