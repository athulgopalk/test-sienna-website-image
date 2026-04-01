'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';
import SectionHeading from '@/components/ui/SectionHeading';
import { serviceCategories } from '@/lib/services-data';

// Reorder services to put massage last
const orderedServiceCategories = [...serviceCategories.filter(cat => cat.id !== 'massage'), ...serviceCategories.filter(cat => cat.id === 'massage')];

export default function ServicesPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const servicesGridRef = useRef(null);
  const isArabic = language === 'ar';
  const waNumber = '971502588047';

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    // Scroll to the services grid area so filtered results are visible
    setTimeout(() => {
      if (servicesGridRef.current) {
        const offset = 160; // account for sticky header + filter bar
        const top = servicesGridRef.current.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 50);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
    
    // Check for hash in URL
    if (typeof window !== 'undefined' && window.location.hash) {
      const categoryId = window.location.hash.replace('#', '');
      setActiveCategory(categoryId);
      setTimeout(() => {
        const element = document.getElementById(categoryId);
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 500);
    }

    // Listen for hash changes (e.g., from footer service links while on this page)
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveCategory(hash);
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (!mounted) return (
    <div className="min-h-screen bg-[#FBF7F0] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[#85456B] border-t-transparent rounded-full" />
    </div>
  );

  const filteredCategories = activeCategory === 'all' 
    ? orderedServiceCategories 
    : orderedServiceCategories.filter(cat => cat.id === activeCategory);

  const t = {
    pageTitle: isArabic ? 'علاجات فاخرة' : 'Luxury Treatments',
    pageSubtitle: isArabic ? 'مصممة لك' : 'Designed for You',
    pageDesc: isArabic 
      ? 'اكتشفي مجموعتنا الشاملة من خدمات التجميل والسبا الفاخرة التي تُقدم في راحة منزلك'
      : 'Discover our comprehensive range of premium beauty and spa services delivered to the comfort of your home',
    all: isArabic ? 'الكل' : 'All',
    book: isArabic ? 'احجزي' : 'Book',
    services: isArabic ? 'خدمات' : 'services',
    cantFind: isArabic ? 'لم تجدي ما تبحثين عنه؟' : "Can't Find What You Need?",
    contactUs: isArabic ? 'تواصلي معنا وسنساعدك في إيجاد العلاج المثالي لك' : "Contact us and we'll help you find the perfect treatment for your needs",
  };

  return (
    <div className={`min-h-screen ${isArabic ? 'font-arabic' : ''}`}>
      <Header language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#1A1A2E]" />
        <motion.div 
          className="absolute inset-0 opacity-10" 
          style={{ backgroundImage: 'url(/images/salon-interior.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} 
        />
        
        <div className="container-premium relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-xs font-accent tracking-[0.25em] uppercase text-[#85456B] mb-4">
              ✦ {isArabic ? 'خدماتنا' : 'OUR SERVICES'} ✦
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {t.pageTitle}
              <span className="block text-gradient italic mt-2">{t.pageSubtitle}</span>
            </h1>
            <p className="text-lg text-white/70">{t.pageDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter - Premium Elegant Design */}
      <section className={`sticky top-[72px] z-40 py-6 backdrop-blur-xl border-b border-[#85456B]/10 ${theme === 'dark' ? 'bg-[#1A1A2E]/98' : 'bg-white/98'}`}>
        <div className="container-premium">
          {/* Desktop View - Elegant Centered Tabs */}
          <div className="hidden lg:flex items-center justify-center">
            <div className={`inline-flex items-center p-1.5 rounded-2xl ${theme === 'dark' ? 'bg-[#22223A]' : 'bg-[#FAF7F2]/80'}`}>
              {/* All Button */}
              <motion.button
                onClick={() => handleCategoryChange('all')}
                className={`relative flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-400 ${
                  activeCategory === 'all'
                    ? 'text-white'
                    : theme === 'dark'
                      ? 'text-[#B8B8CC] hover:text-[#F5F0E8]'
                      : 'text-[#6B6B80] hover:text-[#1A1A2E]'
                }`}
                whileHover={{ scale: activeCategory === 'all' ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeCategory === 'all' && (
                  <motion.div
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-[#85456B] rounded-xl shadow-lg shadow-[#85456B]/25"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  {t.all}
                </span>
              </motion.button>

              {/* Separator */}
              <div className={`w-px h-6 mx-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-[#85456B]/15'}`} />

              {/* Category Buttons */}
              {orderedServiceCategories.map((cat, idx) => (
                <motion.button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-400 ${
                    activeCategory === cat.id 
                      ? 'text-white' 
                      : theme === 'dark' 
                        ? 'text-[#B8B8CC] hover:text-[#F5F0E8]' 
                        : 'text-[#6B6B80] hover:text-[#1A1A2E]'
                  }`}
                  whileHover={{ scale: activeCategory === cat.id ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 bg-[#85456B] rounded-xl shadow-lg shadow-[#85456B]/25"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="text-base">{cat.icon}</span>
                    <span className="whitespace-nowrap">{isArabic ? cat.nameAr : cat.name}</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet View - Elegant Horizontal Scroll */}
          <div className="lg:hidden">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
              {/* All Button - Mobile */}
              <motion.button
                onClick={() => handleCategoryChange('all')}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                  activeCategory === 'all'
                    ? 'bg-[#85456B] text-white shadow-md shadow-[#85456B]/25'
                    : theme === 'dark'
                      ? 'bg-[#22223A] text-[#B8B8CC] border border-[#85456B]/15'
                      : 'bg-white text-[#6B6B80] border border-[#85456B]/15 shadow-sm'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-4 h-4" />
                {t.all}
              </motion.button>

              {/* Category Buttons - Mobile */}
              {orderedServiceCategories.map(cat => (
                <motion.button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                    activeCategory === cat.id 
                      ? 'bg-[#85456B] text-white shadow-md shadow-[#85456B]/25' 
                      : theme === 'dark'
                        ? 'bg-[#22223A] text-[#B8B8CC] border border-[#85456B]/15'
                        : 'bg-white text-[#6B6B80] border border-[#85456B]/15 shadow-sm'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{cat.icon}</span>
                  {isArabic ? cat.nameAr : cat.name}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Selected Category Indicator - Below Filter */}
          {activeCategory !== 'all' && (
            <motion.div 
              className="flex items-center justify-center gap-2 mt-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className={`text-xs ${theme === 'dark' ? 'text-[#8A8AA0]' : 'text-[#9A9AB0]'}`}>
                {isArabic ? 'عرض:' : 'Showing:'}
              </span>
              <span className="text-xs font-medium text-[#85456B]">
                {orderedServiceCategories.find(c => c.id === activeCategory)?.services?.length || 0} {t.services}
              </span>
              <button 
                onClick={() => handleCategoryChange('all')}
                className={`ml-2 text-xs px-3 py-1 rounded-full transition-colors ${
                  theme === 'dark' 
                    ? 'bg-[#22223A] text-[#B8B8CC] hover:text-[#F5F0E8]' 
                    : 'bg-[#FAF7F2] text-[#6B6B80] hover:text-[#1A1A2E]'
                }`}
              >
                {isArabic ? 'إظهار الكل' : 'Show All'}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesGridRef} className="py-16 md:py-20 bg-[#FAF7F2]">
        <div className="container-premium">
          {filteredCategories.map((category, catIdx) => (
            <div key={category.id} id={category.id} className="mb-16 last:mb-0 scroll-mt-40">
              {/* Category Header */}
              <motion.div 
                className="mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-display text-[#1A1A2E]">
                      {isArabic ? category.nameAr : category.name}
                    </h2>
                    <p className="text-[#6B6B80] text-sm">{isArabic ? category.descriptionAr : category.description}</p>
                  </div>
                </div>
              </motion.div>

              {/* Services Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.services.map((service, idx) => (
                  <motion.div 
                    key={service.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="group"
                  >
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#85456B]/10 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                      <div className="p-6 flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-lg font-display text-[#1A1A2E] group-hover:text-[#85456B] transition-colors pr-4">
                            {isArabic ? service.nameAr : service.name}
                          </h3>
                          <motion.div 
                            className="w-8 h-8 rounded-full bg-[#85456B]/10 flex items-center justify-center flex-shrink-0"
                            whileHover={{ rotate: 45 }}
                          >
                            <ArrowRight className="w-4 h-4 text-[#85456B]" />
                          </motion.div>
                        </div>
                        
                        <p className="text-[15px] text-[#6B6B80] mb-4 leading-relaxed line-clamp-2">
                          {isArabic ? service.descriptionAr : service.description}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm text-[#9A9AB0]">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{service.duration}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6 pt-4 flex items-center justify-end border-t border-[#85456B]/10 mt-auto">
                        <motion.a
                          href={`https://wa.me/${waNumber}?text=Hi, I'm interested in booking ${service.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#85456B] text-white text-sm font-medium shadow-sm shadow-[#85456B]/20 hover:bg-[#6E3858] hover:shadow-md transition-all duration-300"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <FaWhatsapp className="w-4 h-4" />
                          {t.book}
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#1A1A2E]">
        <div className="container-premium text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-white mb-6">
              {t.cantFind}
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">
              {t.contactUs}
            </p>
            <Link 
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#00677A] text-white font-medium shadow-lg shadow-[#00677A]/25 hover:bg-[#005566] hover:shadow-xl hover:shadow-[#00677A]/40 transition-all duration-300"
            >
              <span>{isArabic ? 'تواصلي معنا' : 'Contact Us'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />
      <Chatbot language={language} />
    </div>
  );
}
