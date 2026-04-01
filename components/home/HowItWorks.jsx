"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HowItWorks({ language }) {
  const isArabic = language === "ar";

  const steps = [
    {
      num: "01",
      title: isArabic ? "اختاري علاجك" : "Pick Your Treatment",
      desc: isArabic
        ? "تصفحي قائمتنا المختارة من خدمات التجميل الفاخرة — من الفيشل والتدليك إلى الأظافر والشعر — واختاري العلاج الذي يناسب مزاجك."
        : "Browse our curated menu of luxury beauty services — from facials and massages to nails and hair — and select the treatment that suits your mood.",
    },
    {
      num: "02",
      title: isArabic ? "حددي الموعد" : "Schedule & Confirm",
      desc: isArabic
        ? "اختاري التاريخ والوقت والموقع المفضل لديك. احجزي فوراً عبر واتساب أو موقعنا — ستتلقين التأكيد خلال دقائق."
        : "Choose your preferred date, time, and location. Book instantly via WhatsApp or our website — you'll receive confirmation within minutes.",
    },
    {
      num: "03",
      title: isArabic ? "استرخي وتألقي" : "Sit Back & Glow",
      desc: isArabic
        ? "تصل خبيرة التجميل المعتمدة مجهزة بالكامل بمنتجات فاخرة وكل ما تحتاجينه. كل ما عليك هو الاسترخاء والاستمتاع بالتحول."
        : "Your certified beautician arrives fully equipped with premium products and everything needed. All you do is relax and enjoy the transformation.",
    },
  ];

  const t = {
    label: isArabic ? "حجز سهل وسريع" : "SEAMLESS BOOKING",
    title: isArabic ? "ثلاث خطوات لإشراقتك" : "Three Steps to Your Glow",
  };

  // Premium Custom Easing (Apple/Linear style) - buttery smooth
  const premiumEasing = [0.22, 1, 0.36, 1];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.15,
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    show: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: premiumEasing,
        delay: 0.4,
      },
    },
  };

  const stepVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.98,
      filter: "blur(12px)",
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: premiumEasing,
      },
    },
  };

  return (
    <section className="py-14 md:py-20 bg-[#FAF7F2] overflow-hidden relative">
      {/* Subtle background glow for added depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#85456B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-premium relative z-10">
        {/* Heading Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: premiumEasing }}
        >
          <SectionHeading label={t.label} title={t.title} align="center" />
        </motion.div>

        {/* Steps Container */}
        <motion.div
          className="grid sm:grid-cols-3 gap-8 md:gap-12 relative mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Connecting Golden Line removed - was overlapping step numbers */}

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={stepVariants}
              className="text-center relative group flex flex-col items-center h-full"
            >
              {/* Floating Number */}
              <motion.div
                className="text-8xl sm:text-8xl lg:text-9xl font-display text-gradient opacity-25 mb-8 md:mb-6 group-hover:opacity-40 transition-all duration-700 ease-out"
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  transition: { duration: 0.6, ease: premiumEasing },
                }}
              >
                {step.num}
              </motion.div>

              {/* Glassmorphic Premium Card */}
              <motion.div
                className="w-full flex-1 bg-white/90 backdrop-blur-md border border-white/60 rounded-3xl p-8 md:p-10 -mt-10 relative z-10 shadow-[0_8px_30px_rgb(0,0,0,0.03)]"
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 40px rgba(133,69,107,0.12)",
                  borderColor: "rgba(133,69,107,0.2)",
                  transition: { duration: 0.5, ease: premiumEasing },
                }}
              >
                <h3 className="text-xl md:text-2xl font-display text-[#1A1A2E] mb-4 transition-colors duration-500 group-hover:text-[#85456B]">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-[#6B6B80] leading-relaxed">
                  {step.desc}   
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
