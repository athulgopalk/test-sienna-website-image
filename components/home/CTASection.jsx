"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Phone } from "lucide-react";
import { FaInstagram, FaFacebook, FaTelegram } from "react-icons/fa";

const CTA_BG =
  "/images/spa-massage.jpg";

export default function CTASection({ language }) {
  const isArabic = language === "ar";

  const t = {
    label: isArabic ? "جمالك بانتظارك" : "YOUR BEAUTY AWAITS",
    title: isArabic
      ? "مستعدة لتشعري بأفضل حالاتك؟"
      : "Ready to Feel Your Best?",
    subtitle: isArabic
      ? "انضمي إلى مئات النساء في جميع أنحاء الإمارات اللواتي يثقن بسيينا ليلي لطقوس جمالهن. احجزي جلستك الأولى اليوم واشعري بالفرق."
      : "Join hundreds of women across the UAE who trust Sienna Leily for their beauty rituals. Book your first session today and feel the difference.",
    button: isArabic ? "احجزي الآن" : "Book Now",
    call: isArabic ? "تحدثي معنا" : "Speak to Us",
  };

  // Staggered animation variants for butter-smooth loading
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden group">
      {/* Background */}
      <div className="absolute inset-0 transition-transform duration-1000 ease-out group-hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#1A1A2E]" />
        <motion.div
          className="absolute inset-0 opacity-10 transition-opacity duration-700 group-hover:opacity-20"
          style={{
            backgroundImage: `url(${CTA_BG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Animated gradient overlay with hover enhancement */}
        <motion.div
          className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          style={{
            background:
              "radial-gradient(circle at center, rgba(133, 69, 107, 0.15) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="container-premium relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs font-accent tracking-[0.2em] text-[#85456B] transition-colors duration-500 hover:bg-white/10 hover:border-[#85456B]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.label}</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6 drop-shadow-lg"
          >
            {t.title}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-white/70 mb-10 max-w-2xl mx-auto font-light"
          >
            {t.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link
              href="/contact"
              className="group/btn relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#85456B] text-white font-medium shadow-lg shadow-[#85456B]/20 hover:bg-[#6E3858] hover:shadow-2xl hover:shadow-[#85456B]/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              {/* Shine effect on hover */}
              <div className="absolute inset-0 -translate-x-[150%] group-hover/btn:translate-x-[150%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
              <span className="relative z-10">{t.button}</span>
            </Link>

            <a
              href="tel:+971502588047"
              className="group/call relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#00677A] text-white font-medium shadow-lg shadow-[#00677A]/20 hover:bg-[#005566] hover:shadow-2xl hover:shadow-[#00677A]/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              <Phone className="w-5 h-5 transition-transform duration-300 group-hover/call:scale-110 group-hover/call:text-[#85456B]" />
              <span className="relative z-10 transition-colors duration-300 group-hover/call:text-[#85456B]">
                {t.call}
              </span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4"
          >
            {[
              {
                Icon: FaInstagram,
                href: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
                label: "Follow Sienna Leily on Instagram",
              },
              {
                Icon: FaFacebook,
                href: "https://www.facebook.com/share/19LZpWjzK5/",
                label: "Follow Sienna Leily on Facebook",
              },
              { Icon: FaTelegram, href: "https://t.me/siennaleily", label: "Contact Sienna Leily on Telegram" },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="relative w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-[#85456B] hover:border-[#85456B]/50 transition-colors duration-500 overflow-hidden group/social"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Social background glow on hover */}
                <div className="absolute inset-0 bg-[#85456B]/10 opacity-0 group-hover/social:opacity-100 transition-opacity duration-300" />
                <social.Icon className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover/social:scale-110" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
