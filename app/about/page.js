'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Star, Award, Shield, Heart, Users, Target, Eye, Sparkles, CheckCircle } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
const slideInLeft = { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };
const slideInRight = { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } };

const AnimatedSection = ({ children, className = '', delay = 0, variants = fadeInUp }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={variants} transition={{ delay }} className={className}>
      {children}
    </motion.div>
  );
};

const IMAGES = {
  hero: '/images/about-hero.jpg',
  founder: '/images/founder-portrait.jpg',
  team1: '/images/team-styling.jpg',
  team2: '/images/facial-skincare.jpg',
  story: '/images/salon-interior.jpg',
};

export default function AboutPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const isArabic = language === 'ar';
  const waNumber = '971502588047';

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full" />
    </div>
  );

  const values = [
    { icon: Heart, title: isArabic ? 'الشغف' : 'Passion', desc: isArabic ? 'نحب ما نفعله وهذا ينعكس في كل علاج' : 'We love what we do and it shows in every treatment' },
    { icon: Award, title: isArabic ? 'التميز' : 'Excellence', desc: isArabic ? 'نسعى للكمال في كل تفصيل' : 'We strive for perfection in every detail' },
    { icon: Shield, title: isArabic ? 'الثقة' : 'Trust', desc: isArabic ? 'نبني علاقات طويلة الأمد مع عملائنا' : 'We build lasting relationships with our clients' },
    { icon: Sparkles, title: isArabic ? 'الابتكار' : 'Innovation', desc: isArabic ? 'نواكب أحدث التقنيات والاتجاهات' : 'We stay current with the latest techniques and trends' },
  ];

  const stats = [
    { value: '500+', label: isArabic ? 'عميلة سعيدة' : 'Happy Clients' },
    { value: '50+', label: isArabic ? 'خبيرة معتمدة' : 'Certified Experts' },
    { value: '4.9', label: isArabic ? 'تقييم متوسط' : 'Average Rating' },
    { value: '8+', label: isArabic ? 'فئات الخدمات' : 'Service Categories' },
  ];

  return (
    <div className={`min-h-screen overflow-x-hidden ${isArabic ? "font-arabic" : ""}`}>
      <Header
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] via-[#2D1B4E] to-[var(--color-primary)]" />
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${IMAGES.hero})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "من نحن" : "ABOUT US"} ✦
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? "قصتنا" : "Our Story"}
              <span className="block text-gradient italic mt-2">
                {isArabic ? "شغفنا" : "Our Passion"}
              </span>
            </h1>
            <p className="text-lg text-white/70">
              {isArabic
                ? "نجلب تجربة السبا الفاخرة إلى منزلك في جميع أنحاء الإمارات"
                : "Bringing the luxury spa experience to your doorstep across the UAE"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection
              variants={slideInLeft}
              className={isArabic ? "lg:order-2" : ""}
            >
              <span className="label-text mb-4 block">
                ✦ {isArabic ? "رحلتنا" : "OUR JOURNEY"} ✦
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-6">
                {isArabic ? "من فكرة إلى حقيقة" : "From Vision to Reality"}
              </h2>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>
                  {isArabic
                    ? "بدأت سيينا ليلي برؤية بسيطة: جعل خدمات التجميل والسبا الفاخرة متاحة للجميع في راحة منازلهم."
                    : "Sienna Leily began with a simple vision: to make luxury beauty and spa services accessible to everyone in the comfort of their homes."}
                </p>
                <p>
                  {isArabic
                    ? "نحن ندرك أن الحياة العصرية مشغولة، ولكن العناية الذاتية لا يجب أن تكون معقدة. لهذا السبب نجلب الصالون إليك."
                    : "We understand that modern life is busy, but self-care shouldn't have to be complicated. That's why we bring the salon to you."}
                </p>
                <p>
                  {isArabic
                    ? "فريقنا من المحترفات المعتمدات مكرس لتقديم نفس الجودة التي تجدينها في أفضل الصالونات، مباشرة إلى بابك."
                    : "Our team of certified professionals is dedicated to delivering the same quality you'd find in the finest salons, right to your doorstep."}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  "Licensed Professionals",
                  "Premium Products",
                  "Hygiene First",
                  "Customer Focused",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-secondary)]/10 text-sm"
                  >
                    <CheckCircle className="w-4 h-4 text-[var(--color-secondary)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection
              variants={slideInRight}
              className={isArabic ? "lg:order-1" : ""}
            >
              <div className="relative">
                <motion.div
                  className="aspect-[4/4] max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                >
                  <img
                    src={IMAGES.story}
                    alt={isArabic ? "قصة سيينا ليلي - صالون تجميل منزلي فاخر في دبي" : "Sienna Leily story - Premium home beauty salon in Dubai"}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 glass-card-light p-4 sm:p-6 rounded-2xl shadow-xl block z-10"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center text-white">
                      <Heart className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">
                        {isArabic ? "بدأنا بالشغف" : "Founded with Passion"}
                      </div>
                      <div className="text-sm text-[var(--text-muted)]">
                        {isArabic ? "في دبي، الإمارات" : "Dubai, UAE"}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Beauty Philosophy Section */}
      <section
        className={`section ${theme === "dark" ? "bg-[#1A1A2E]" : "bg-white"}`}
      >
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "فلسفتنا" : "OUR PHILOSOPHY"} ✦
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-6">
              {isArabic ? "الجمال عنوان الراحة" : "Beauty on Your Terms"}
            </h2>
            <p
              className={`text-lg max-w-3xl mx-auto leading-relaxed ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
            >
              {isArabic
                ? "نؤمن بأن الجمال الحقيقي يبدأ عندما تشعرين بالراحة. لهذا السبب أزلنا الحاجة للذهاب إلى الصالون وأحضرنا الصالون إليك. كل علاج مصمم ليكون تجربة شخصية — بدون انتظار، بدون ازدحام، فقط أنتِ وخبيرتك في مساحتك الخاصة."
                : "We believe true beauty begins when you feel at ease. That's why we removed the need to travel to a salon and brought the salon to you. Every treatment is designed as a personal experience — no waiting, no crowds, just you and your beautician in your own space."}
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: isArabic ? "راحة بلا حدود" : "Unmatched Comfort",
                desc: isArabic
                  ? "استرخي في مساحتك الخاصة بينما نتولى كل شيء — المعدات والمنتجات والخبرة."
                  : "Relax in your own space while we handle everything — equipment, products, and expertise.",
              },
              {
                icon: Shield,
                title: isArabic ? "معايير صارمة" : "Rigorous Standards",
                desc: isArabic
                  ? "كل خبيرة معتمدة ومدربة ومتحقق من خلفيتها. نستخدم فقط منتجات فاخرة ومعقمة."
                  : "Every beautician is certified, trained, and background-verified. We use only premium, sanitized products.",
              },
              {
                icon: Heart,
                title: isArabic ? "عناية من القلب" : "Care from the Heart",
                desc: isArabic
                  ? "نحن لا نقدم خدمات فحسب — نبني علاقات. كل عميلة تستحق أن تشعر بأنها مميزة."
                  : "We don't just deliver services — we build relationships. Every client deserves to feel special.",
              },
            ].map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  className={`text-center p-8 rounded-2xl transition-all duration-300 ${theme === "dark" ? "bg-[#22223A] hover:bg-[#2A2A45]" : "bg-[#FAF7F2] hover:shadow-xl"}`}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center mx-auto mb-5">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className={`text-lg font-display mb-3 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section section-dark">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <AnimatedSection
                key={idx}
                delay={idx * 0.1}
                className="text-center"
              >
                <motion.div
                  className="text-5xl sm:text-6xl lg:text-7xl font-display text-gradient mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-[var(--text-muted)] uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section section-cream">
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "قيمنا" : "OUR VALUES"} ✦
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display">
              {isArabic ? "ما نؤمن به" : "What We Believe In"}
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  className="glass-card-light rounded-2xl p-8 text-center h-full"
                  whileHover={{
                    y: -8,
                    boxShadow: "0 25px 50px rgba(133, 69, 107, 0.15)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-display mb-3">{value.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {value.desc}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Team Section */}
      <section
        className={`section ${theme === "dark" ? "bg-[#151525]" : "bg-[#FAF7F2]"}`}
      >
        <div className="container">
          <AnimatedSection className="text-center mb-16">
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "فريقنا" : "OUR TEAM"} ✦
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-6">
              {isArabic
                ? "خبيرات يُحدثن الفرق"
                : "Experts Who Make the Difference"}
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
            >
              {isArabic
                ? "فريقنا من الخبيرات المعتمدات يجلبن سنوات من الخبرة والشغف بالجمال إلى كل جلسة."
                : "Our team of certified professionals brings years of expertise and a passion for beauty to every session."}
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                img: "/img-1.jpg",
                name: isArabic ? "سارة الحسيني" : "Sara Al Husseini",
                role: isArabic ? "خبيرة عناية بالبشرة" : "Skincare Specialist",
                exp: isArabic ? "+8 سنوات خبرة" : "8+ Years Experience",
              },
              {
                img: "/img-2.jpg",
                name: isArabic ? "نور أحمد" : "Noor Ahmed",
                role: isArabic
                  ? "معالجة تدليك معتمدة"
                  : "Certified Massage Therapist",
                exp: isArabic ? "+6 سنوات خبرة" : "6+ Years Experience",
              },
              {
                img: "/img-3.jpg",
                name: isArabic ? "ليلى خان" : "Layla Khan",
                role: isArabic ? "فنانة مكياج" : "Makeup Artist",
                exp: isArabic ? "+10 سنوات خبرة" : "10+ Years Experience",
              },
              {
                img: "/img-4.jpg",
                name: isArabic ? "مريم سعيد" : "Mariam Saeed",
                role: isArabic ? "متخصصة أظافر وشعر" : "Hair & Nail Specialist",
                exp: isArabic ? "+5 سنوات خبرة" : "5+ Years Experience",
              },
            ].map((member, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  className={`rounded-2xl overflow-hidden transition-all duration-300 ${theme === "dark" ? "bg-[#22223A]" : "bg-white shadow-sm"}`}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 20px 40px rgba(133, 69, 107, 0.15)",
                  }}
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={member.img}
                      alt={`${member.name} - ${member.role}, Sienna Leily`}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3
                      className={`font-display text-lg mb-1 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#85456B] font-medium mb-1">
                      {member.role}
                    </p>
                    <p
                      className={`text-xs ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#9A9AB0]"}`}
                    >
                      {member.exp}
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className={`section ${theme === "dark" ? "bg-[#1A1A2E]" : "bg-white"}`}
      >
        <div className="container">
          <AnimatedSection className="text-center mb-14">
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "رؤيتنا ومهمتنا" : "VISION & MISSION"} ✦
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display">
              {isArabic ? "ما نسعى لتحقيقه" : "What Drives Us Forward"}
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection>
              <motion.div
                className={`relative rounded-2xl p-10 h-full border transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-gradient-to-br from-[#22223A] to-[#2A2A45] border-[#85456B]/15 hover:border-[#85456B]/30"
                    : "bg-gradient-to-br from-[#FAF7F2] to-white border-[#85456B]/20 hover:border-[#85456B]/40 hover:shadow-xl hover:shadow-[#85456B]/8"
                }`}
                whileHover={{ y: -4 }}
              >
                {/* Decorative corner accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 opacity-[0.06]"
                  style={{
                    background:
                      "radial-gradient(circle at top right, #85456B, transparent 70%)",
                  }}
                />

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center shadow-md shadow-[#85456B]/20">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span
                      className={`text-xs font-accent tracking-widest uppercase ${theme === "dark" ? "text-[#85456B]" : "text-[#85456B]"}`}
                    >
                      {isArabic ? "مهمتنا" : "Our Mission"}
                    </span>
                    <h3
                      className={`text-2xl font-display ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {isArabic
                        ? "لماذا نفعل ما نفعله"
                        : "Why We Do What We Do"}
                    </h3>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-12 h-[2px] bg-gradient-to-r from-[#85456B] to-transparent mb-6 rounded-full" />

                <p
                  className={`leading-relaxed text-[15px] ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
                >
                  {isArabic
                    ? "تقديم خدمات تجميل وسبا استثنائية في راحة منزلك، مع الحفاظ على أعلى معايير الجودة والنظافة ورضا العملاء."
                    : "To deliver exceptional beauty and spa services in the comfort of your home, while maintaining the highest standards of quality, hygiene, and customer satisfaction."}
                </p>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <motion.div
                className={`relative rounded-2xl p-10 h-full border transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-gradient-to-br from-[#22223A] to-[#2A2A45] border-[#85456B]/15 hover:border-[#85456B]/30"
                    : "bg-gradient-to-br from-[#FAF7F2] to-white border-[#85456B]/20 hover:border-[#85456B]/40 hover:shadow-xl hover:shadow-[#85456B]/8"
                }`}
                whileHover={{ y: -4 }}
              >
                {/* Decorative corner accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 opacity-[0.06]"
                  style={{
                    background:
                      "radial-gradient(circle at top right, #85456B, transparent 70%)",
                  }}
                />

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#85456B] to-[#6E3858] flex items-center justify-center shadow-md shadow-[#85456B]/20">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span
                      className={`text-xs font-accent tracking-widest uppercase ${theme === "dark" ? "text-[#85456B]" : "text-[#85456B]"}`}
                    >
                      {isArabic ? "رؤيتنا" : "Our Vision"}
                    </span>
                    <h3
                      className={`text-2xl font-display ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {isArabic ? "إلى أين نتجه" : "Where We're Headed"}
                    </h3>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-12 h-[2px] bg-gradient-to-r from-[#85456B] to-transparent mb-6 rounded-full" />

                <p
                  className={`leading-relaxed text-[15px] ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
                >
                  {isArabic
                    ? "أن نكون الوجهة الأولى لخدمات التجميل المنزلية في الإمارات، معروفين بالتميز والثقة وخدمة العملاء الاستثنائية."
                    : "To become the leading home beauty service provider in the UAE, recognized for excellence, trust, and exceptional customer experience."}
                </p>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Customer Promise Section */}
      <section
        className={`section ${theme === "dark" ? "bg-[#151525]" : "bg-[#FAF7F2]"}`}
      >
        <div className="container">
          <AnimatedSection className="text-center mb-14">
            <span className="label-text mb-4 block">
              ✦ {isArabic ? "وعدنا" : "OUR PROMISE"} ✦
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-4">
              {isArabic ? "التزامنا تجاهك" : "Our Commitment to You"}
            </h2>
            <p
              className={`text-base max-w-2xl mx-auto ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
            >
              {isArabic
                ? "معايير لا نساوم عليها أبداً — لأنك تستحقين الأفضل"
                : "Standards we never compromise on — because you deserve the best"}
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                num: "01",
                title: isArabic ? "ضمان الرضا" : "Satisfaction Guaranteed",
                desc: isArabic
                  ? "إذا لم تكوني راضية تماماً، سنصحح الأمر — هذا وعدنا."
                  : "If you're not completely happy, we'll make it right — that's our promise.",
              },
              {
                icon: Shield,
                num: "02",
                title: isArabic ? "نظافة معتمدة" : "Hygiene Certified",
                desc: isArabic
                  ? "معدات معقمة ومنتجات مختومة ومعايير صحية صارمة في كل زيارة."
                  : "Sterilized equipment, sealed products, and strict health protocols at every visit.",
              },
              {
                icon: Award,
                num: "03",
                title: isArabic ? "محترفات مرخصات" : "Licensed Professionals",
                desc: isArabic
                  ? "كل خبيرة حاصلة على ترخيص مهني وشهادات معتمدة وتدريب مستمر."
                  : "Every beautician holds professional licenses, verified certifications, and ongoing training.",
              },
              {
                icon: Star,
                num: "04",
                title: isArabic ? "منتجات فاخرة فقط" : "Premium Products Only",
                desc: isArabic
                  ? "نستخدم حصرياً علامات تجارية فاخرة ومعتمدة من أطباء الجلدية لكل علاج."
                  : "We exclusively use luxury, dermatologist-approved brands for every treatment.",
              },
            ].map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.08}>
                <motion.div
                  className={`relative p-7 rounded-2xl h-full flex flex-col transition-all duration-300 ${
                    theme === "dark"
                      ? "bg-[#22223A] hover:bg-[#2A2A45]"
                      : "bg-white shadow-sm hover:shadow-xl hover:shadow-[#85456B]/8"
                  }`}
                  whileHover={{ y: -5 }}
                >
                  {/* Step number */}
                  <span
                    className={`absolute top-5 ${isArabic ? "left-5" : "right-5"} text-4xl font-display font-bold ${theme === "dark" ? "text-white/[0.04]" : "text-[#85456B]/[0.08]"}`}
                  >
                    {item.num}
                  </span>

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#85456B]/15 to-[#85456B]/5 flex items-center justify-center mb-5">
                    <item.icon className="w-5 h-5 text-[#85456B]" />
                  </div>

                  <h3
                    className={`font-display text-lg mb-3 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mt-auto ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
                  >
                    {item.desc}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className={`section ${theme === "dark" ? "bg-[#1A1A2E]" : "bg-white"}`}
      >
        <div className="container text-center">
          <AnimatedSection>
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-display mb-6 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
            >
              {isArabic
                ? "هل أنتِ مستعدة لتجربتك؟"
                : "Ready for Your Experience?"}
            </h2>
            <p
              className={`text-lg mb-10 max-w-xl mx-auto ${theme === "dark" ? "text-[#B8B8CC]" : "text-[var(--text-secondary)]"}`}
            >
              {isArabic
                ? "تواصلي معنا اليوم واحجزي علاجك الفاخر"
                : "Get in touch today and book your luxury treatment"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hi Sienna Leily! I'd like to enquire about your services and offers")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#85456B] text-white font-medium shadow-lg shadow-[#85456B]/20 hover:bg-[#6E3858] hover:shadow-xl hover:shadow-[#85456B]/40 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>
                  {isArabic ? "احجزي عبر واتساب" : "Book via WhatsApp"}
                </span>
              </motion.a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#00677A] text-[#00677A] font-medium hover:bg-[#00677A] hover:text-white transition-all duration-300"
              >
                <span>{isArabic ? "استكشفي الخدمات" : "Explore Services"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />
      <Chatbot language={language} />
    </div>
  );
}
