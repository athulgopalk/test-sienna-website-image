'use client';

import { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, MapPin, Clock, Star, Check, ChevronRight, Phone, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import Chatbot from '@/components/layout/Chatbot';
import { serviceAreas, getAreaBySlug } from '@/lib/areas-data';
import { serviceCategories } from '@/lib/services-data';

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } };

const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeInUp} transition={{ delay }} className={className}>
      {children}
    </motion.div>
  );
};

export default function AreaPage({ params }) {
  const resolvedParams = use(params);
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const isArabic = language === 'ar';
  const waNumber = '971502588047';

  const area = getAreaBySlug(resolvedParams.slug);

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
  }, []);

  if (!area) {
    notFound();
  }

  if (!mounted) return (
    <div className="min-h-screen bg-[var(--color-bg-light)] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[var(--color-secondary)] border-t-transparent rounded-full" />
    </div>
  );

  const otherAreas = serviceAreas.filter(a => a.id !== area.id).slice(0, 4);

  return (
    <div className={`min-h-screen ${isArabic ? 'font-arabic' : ''}`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={area.image} alt={isArabic ? `خدمات التجميل المنزلية في ${area.nameAr}` : `Home beauty services in ${area.name}, Dubai`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/90 via-[var(--color-primary)]/80 to-[var(--color-primary)]/95" />
        </div>
        
        <div className="container relative z-10">
          {/* Breadcrumb */}
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors">{isArabic ? 'الرئيسية' : 'Home'}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{isArabic ? area.nameAr : area.name}</span>
          </motion.nav>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-6 h-6 text-[var(--color-secondary)]" />
              <span className="label-text">{isArabic ? 'منطقة الخدمة' : 'SERVICE AREA'}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {isArabic ? 'خدمات التجميل المنزلية' : 'Home Beauty Services'}
              <span className="block text-gradient italic mt-2">{isArabic ? area.nameAr : area.name}</span>
            </h1>
            <p className="text-lg text-white/70 mb-8">
              {isArabic ? area.descriptionAr : area.description}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a href={`https://wa.me/${waNumber}?text=Hi, I'm interested in booking a service in ${area.name}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <FaWhatsapp className="w-5 h-5" />
                <span>{isArabic ? 'احجزي الآن' : 'Book Now'}</span>
              </motion.a>
              <a href="tel:+971502588047" className="btn btn-glass">
                <Phone className="w-5 h-5" />
                <span>{isArabic ? 'اتصلي بنا' : 'Call Us'}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Area Features */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {area.features.map((feature, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div className="glass-card-light rounded-2xl p-6 text-center h-full" whileHover={{ y: -8 }}>
                  <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-5 h-5 text-[var(--color-secondary)]" />
                  </div>
                  <h3 className="font-semibold">{feature}</h3>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="label-text mb-4 block">✦ {isArabic ? 'مناطق التغطية' : 'COVERAGE'} ✦</span>
              <h2 className="text-3xl sm:text-4xl font-display mb-6">
                {isArabic ? 'نخدم جميع أنحاء' : 'We Serve All Areas of'} {isArabic ? area.nameAr : area.name}
              </h2>
              <p className="text-[var(--text-secondary)] mb-6">
                {isArabic 
                  ? 'فريقنا من المحترفات المعتمدات جاهز لتقديم خدمات التجميل والسبا الفاخرة إلى بابك.'
                  : 'Our team of certified professionals is ready to deliver luxury beauty and spa services right to your doorstep.'}
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-3">{isArabic ? 'المعالم القريبة' : 'Nearby Landmarks'}</h4>
                <div className="flex flex-wrap gap-2">
                  {area.landmarks.map((landmark, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-full bg-[var(--color-secondary)]/10 text-sm">{landmark}</span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span>{isArabic ? 'وقت التوصيل:' : 'Delivery Time:'} {area.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-[var(--color-secondary)] text-[var(--color-secondary)]" />
                  <span>4.9 {isArabic ? 'تقييم' : 'Rating'}</span>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="relative">
                <motion.div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl" whileHover={{ scale: 1.02 }}>
                  <img src={area.image} alt={isArabic ? `خدمات التجميل المنزلية في ${area.nameAr}` : `Home beauty services in ${area.name}, Dubai`} className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="label-text mb-4 block">✦ {isArabic ? 'الخدمات المتاحة' : 'AVAILABLE SERVICES'} ✦</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-4">
              {isArabic ? 'علاجاتنا في' : 'Our Treatments in'} {isArabic ? area.nameAr : area.name}
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              {isArabic 
                ? 'جميع خدماتنا الفاخرة متاحة في هذه المنطقة'
                : 'All our luxury services are available in this area'}
            </p>
          </AnimatedSection>

          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {serviceCategories.slice(0, 8).map((cat, idx) => (
              <motion.div key={cat.id} variants={scaleIn}>
                <Link href={`/services#${cat.id}`} className="block glass-card-light rounded-2xl overflow-hidden group h-full">
                  <div className="relative h-40 overflow-hidden">
                    <motion.img src={cat.image} alt={isArabic ? cat.nameAr : cat.name} className="w-full h-full object-cover" whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-2xl mb-1 block">{cat.icon}</span>
                      <h3 className="text-white font-display text-lg">{isArabic ? cat.nameAr : cat.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-[var(--text-secondary)] line-clamp-2">{isArabic ? cat.descriptionAr : cat.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-[var(--color-secondary)]">{cat.services.length} {isArabic ? 'خدمات' : 'services'}</span>
                      <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--color-secondary)] transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Other Areas */}
      <section className="section section-dark">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="label-text mb-4 block">✦ {isArabic ? 'مناطق أخرى' : 'OTHER AREAS'} ✦</span>
            <h2 className="text-3xl sm:text-4xl font-display text-white">
              {isArabic ? 'نخدم أيضاً' : 'We Also Serve'}
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherAreas.map((otherArea, idx) => (
              <AnimatedSection key={otherArea.id} delay={idx * 0.1}>
                <Link href={`/areas/${otherArea.slug}`} className="block glass rounded-2xl overflow-hidden group">
                  <div className="relative h-32 overflow-hidden">
                    <img src={otherArea.image} alt={isArabic ? `خدمات تجميل في ${otherArea.nameAr}` : `Beauty services in ${otherArea.name}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[var(--color-secondary)]" />
                        <h3 className="text-white font-display">{isArabic ? otherArea.nameAr : otherArea.name}</h3>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cream">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-6">
              {isArabic ? 'جاهزة للحجز في' : 'Ready to Book in'} {isArabic ? area.nameAr : area.name}?
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
              {isArabic 
                ? 'تواصلي معنا عبر واتساب لحجز موعدك الآن'
                : 'Contact us via WhatsApp to book your appointment now'}
            </p>
            <motion.a href={`https://wa.me/${waNumber}?text=Hi, I'm interested in booking a service in ${area.name}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <FaWhatsapp className="w-5 h-5" />
              <span>{isArabic ? 'احجزي عبر واتساب' : 'Book via WhatsApp'}</span>
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      <Footer language={language} />
      
      <Chatbot language={language} />
    </div>
  );
}
