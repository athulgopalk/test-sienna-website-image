'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/layout/Chatbot';

// Home Page Sections
import HomeHero from '@/components/home/HomeHero';
import OurServices from '@/components/home/OurServices';
import PopularServices from '@/components/home/PopularServices';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import SpecialOffers from '@/components/home/SpecialOffers';
import ServiceAreas from '@/components/home/ServiceAreas';
import HowItWorks from '@/components/home/HowItWorks';
import BlogPreview from '@/components/home/BlogPreview';
import Testimonials from '@/components/home/Testimonials';
import FAQSection from '@/components/home/FAQSection';
import CTASection from '@/components/home/CTASection';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

export default function HomePage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const savedLang = localStorage.getItem('sl-language') || 'en';
    const savedTheme = localStorage.getItem('sl-theme') || 'light';
    setLanguage(savedLang);
    setTheme(savedTheme);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', savedLang);
    document.documentElement.setAttribute('data-theme', savedTheme);
    setMounted(true);
    
    // Track visitor analytics
    trackVisitor();
  }, []);

  const trackVisitor = async () => {
    try {
      // Only track once per session
      if (sessionStorage.getItem('sl-visited')) return;
      
      await fetch('/api/backend/api/analytics/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      
      sessionStorage.setItem('sl-visited', 'true');
    } catch (error) {
      // Analytics tracking silently fails
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#FBF7F0] flex items-center justify-center">
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-16 h-16 rounded-full border-2 border-[#85456B] border-t-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <div className="text-center">
            <span className="font-display text-2xl block text-gradient">Sienna Leily</span>
            <span className="text-xs tracking-[0.25em] text-[#9A9AB0] uppercase">Loading...</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen overflow-x-hidden ${language === 'ar' ? 'font-arabic' : ''}`}>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#85456B] via-[#B8789E] to-[#85456B] z-[9999] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <Header 
        language={language} 
        setLanguage={setLanguage} 
        theme={theme} 
        setTheme={setTheme} 
      />

      <main>
        <HomeHero language={language} />
        <OurServices language={language} />
        <PopularServices language={language} />
        <WhyChooseUs language={language} />
        <SpecialOffers language={language} />
        <ServiceAreas language={language} />
        <HowItWorks language={language} />
        <BlogPreview language={language} />
        <Testimonials language={language} />
        <FAQSection language={language} />
        <CTASection language={language} />
      </main>
<PremiumContactFab/>
      <Footer language={language} />
      <Chatbot language={language} />
    </div>
  );
}
