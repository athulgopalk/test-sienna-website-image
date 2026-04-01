'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, CheckCircle, Shield } from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaFacebookMessenger, FaTelegramPlane } from "react-icons/fa";
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import Chatbot from '@/components/layout/Chatbot';
import PremiumContactFab from '@/components/layout/PremiumContactFab';

// --- Sanitization utility ---
function sanitizeInput(str) {
  if (!str) return '';
  return str
    .replace(/[<>]/g, '')           // Strip angle brackets (HTML tags)
    .replace(/javascript:/gi, '')    // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '')      // Remove event handlers (onclick=, onerror=, etc.)
    .replace(/data:/gi, '')          // Remove data: protocol
    .replace(/&#/g, '')              // Remove HTML entities
    .replace(/\\/g, '')              // Remove backslashes
    .trim();
}

function sanitizeName(str) {
  if (!str) return '';
  // Allow letters (any script), spaces, hyphens, apostrophes, dots
  return str.replace(/[^a-zA-Z\u0600-\u06FF\u00C0-\u024F\s'\-\.]/g, '').slice(0, 60);
}

// --- Slide to Verify Component ---
function SlideToVerify({ onVerified, verified, theme, isArabic }) {
  const trackRef = useRef(null);
  const [, forceRender] = useState(0);
  const stateRef = useRef({ dragging: false, offset: 0, startX: 0, max: 0 });

  const PAD = 4;
  const THUMB = 44;
  const THRESHOLD = 0.85;

  // Reset when verified changes back to false
  useEffect(() => {
    if (!verified) {
      stateRef.current.offset = 0;
      stateRef.current.dragging = false;
      forceRender((n) => n + 1);
    }
  }, [verified]);

  const getMax = () => {
    if (trackRef.current) return trackRef.current.offsetWidth - THUMB - PAD * 2;
    return 200;
  };

  const handleStart = (clientX) => {
    if (verified) return;
    const s = stateRef.current;
    s.max = getMax();
    s.dragging = true;
    s.startX = clientX - s.offset;
  };

  useEffect(() => {
    const onMove = (e) => {
      const s = stateRef.current;
      if (!s.dragging) return;
      const clientX = e.type === 'touchmove' ? e.touches[0]?.clientX : e.clientX;
      if (clientX == null) return;
      s.offset = Math.min(Math.max(0, clientX - s.startX), s.max);
      forceRender((n) => n + 1);
    };

    const onEnd = () => {
      const s = stateRef.current;
      if (!s.dragging) return;
      s.dragging = false;
      if (s.max > 0 && s.offset >= s.max * THRESHOLD) {
        s.offset = s.max;
        forceRender((n) => n + 1);
        onVerified();
      } else {
        s.offset = 0;
        forceRender((n) => n + 1);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [onVerified, verified]);

  const { offset, dragging } = stateRef.current;
  const isDark = theme === "dark";
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div className="space-y-2.5">
      <div
        ref={trackRef}
        className={`relative rounded-2xl select-none border overflow-hidden ${
          verified
            ? isDark ? 'bg-green-500/10 border-green-500/20' : 'bg-green-50 border-green-200'
            : isDark ? 'bg-[#1A1A2E] border-white/10' : 'bg-[#FAF7F2] border-[#85456B]/15'
        }`}
        style={{ height: '52px', transition: `background-color 0.5s, border-color 0.5s` }}
      >
        {/* Progress fill */}
        <div
          className={`absolute inset-y-0 left-0 rounded-2xl ${
            verified
              ? isDark ? 'bg-green-500/15' : 'bg-green-100'
              : isDark ? 'bg-[#85456B]/10' : 'bg-[#85456B]/5'
          }`}
          style={{
            width: `${offset + THUMB + PAD}px`,
            transition: dragging ? 'none' : `width 0.4s ${easing}`,
          }}
        />

        {/* Center label */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: offset > 20 && !verified ? 0 : 1, transition: 'opacity 0.25s ease' }}
        >
          {verified ? (
            <span className={`text-sm font-semibold flex items-center gap-2 ${isDark ? 'text-green-400' : 'text-green-600'}`}>
              <CheckCircle className="w-4 h-4" />
              {isArabic ? 'تم التحقق بنجاح' : 'Verified successfully'}
            </span>
          ) : (
            <span className={`text-sm tracking-wide ${isDark ? 'text-[#8A8AA0]' : 'text-[#9A9AB0]'}`}>
              {isArabic ? 'اسحبي للتحقق ←' : 'Slide to verify →'}
            </span>
          )}
        </div>

        {/* Draggable thumb */}
        <div
          className={`absolute rounded-xl flex items-center justify-center ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${
            verified
              ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
              : isDark
                ? 'bg-gradient-to-br from-[#85456B] to-[#B8789E] text-white shadow-lg shadow-[#85456B]/25'
                : 'bg-gradient-to-br from-[#85456B] to-[#B8789E] text-white shadow-lg shadow-[#85456B]/30'
          }`}
          style={{
            left: `${offset + PAD}px`,
            top: `${PAD}px`,
            width: `${THUMB}px`,
            height: `${THUMB}px`,
            touchAction: 'none',
            transform: dragging ? 'scale(1.05)' : 'scale(1)',
            transition: dragging ? 'transform 0.15s, box-shadow 0.2s' : `all 0.4s ${easing}`,
          }}
          onMouseDown={(e) => { e.preventDefault(); handleStart(e.clientX); }}
          onTouchStart={(e) => { if (e.touches[0]) handleStart(e.touches[0].clientX); }}
        >
          {verified ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l5 5-5 5M6 5l5 5-5 5" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [honeypot, setHoneypot] = useState('');  // Bot trap - invisible field
  const [verified, setVerified] = useState(false);
  const [formErrors, setFormErrors] = useState({});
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

  const validateForm = () => {
    const errors = {};
    const name = sanitizeName(formData.name);
    if (!name || name.length < 2) {
      errors.name = isArabic ? 'الاسم مطلوب (حرفان على الأقل)' : 'Name is required (min 2 characters)';
    }
    if (!formData.email) {
      errors.email = isArabic ? 'البريد الإلكتروني مطلوب' : 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = isArabic ? 'بريد إلكتروني غير صالح' : 'Invalid email address';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Honeypot check - bots fill this hidden field
    if (honeypot) return;

    if (!verified) return;
    if (!validateForm()) return;

    // Sanitize all inputs before sending
    const safeName = sanitizeName(formData.name);
    const safeEmail = sanitizeInput(formData.email);
    const safePhone = sanitizeInput(formData.phone);
    const safeService = sanitizeInput(formData.service);
    const safeMessage = sanitizeInput(formData.message).slice(0, 300);

    const parts = [`Hi Sienna Leily! I'd like to enquire about your services.`];
    if (safeName) parts.push(`Name: ${safeName}`);
    if (safeEmail) parts.push(`Email: ${safeEmail}`);
    if (safePhone) parts.push(`Phone: ${safePhone}`);
    if (safeService) parts.push(`Service: ${safeService}`);
    if (safeMessage) parts.push(`Message: ${safeMessage}`);

    const whatsappText = encodeURIComponent(parts.join('\n'));
    window.open(`https://wa.me/${waNumber}?text=${whatsappText}`, '_blank');

    // Reset form to initial state
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    setVerified(false);
    setFormErrors({});
  };

  if (!mounted) return (
    <div className="min-h-screen bg-[#FBF7F0] flex items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-16 h-16 border-2 border-[#85456B] border-t-transparent rounded-full" />
    </div>
  );

  const contactMethods = [
    { icon: FaWhatsapp, label: 'WhatsApp', value: '+971 50 258 8047', href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Hi Sienna Leily! I'd like to enquire about your services and offers")}`, color: '#85456B', bg: '#85456B' },
    { icon: Phone, label: isArabic ? 'اتصلي بنا' : 'Call Us', value: '+971 50 258 8047', href: 'tel:+971502588047', color: '#85456B', bg: '#85456B' },
    { icon: Mail, label: isArabic ? 'البريد الإلكتروني' : 'Email', value: 'info@sienna-leilysalon.com', href: 'mailto:info@sienna-leilysalon.com', color: '#85456B', bg: '#85456B' },
  ];

  const locations = [
    { label: isArabic ? 'دبي 🇦🇪' : 'Dubai 🇦🇪', value: isArabic ? 'مبنى النهضة 2 - وحدة 406، دبي' : 'Al Nahda 2 Building - Unit 406, Dubai', href: 'https://maps.app.goo.gl/tBuiqFAH1hos5BJP6' },
    { label: isArabic ? 'الشارقة 🇦🇪' : 'Sharjah 🇦🇪', value: isArabic ? 'الشارقة، الإمارات' : 'Sharjah, UAE', href: 'https://maps.app.goo.gl/puDTLZAgUUcmSJC98' },
    { label: isArabic ? 'مانيلا 🇵🇭' : 'Manila, Philippines 🇵🇭', value: '112 Manuel L. Quezon, Cupang, Muntinlupa, Metro Manila', href: 'https://maps.app.goo.gl/pZoSTToNo5GNqrP56' },
    { label: isArabic ? 'بانكوك 🇹🇭' : 'Bangkok, Thailand 🇹🇭', value: isArabic ? 'بانكوك، تايلاند' : 'Bangkok, Thailand', href: 'https://maps.app.goo.gl/X5fRLRjeLfJCEwok7' },
  ];

  const t = {
    pageTitle: isArabic ? 'دعينا نتحدث' : "Let's Talk",
    pageSubtitle: isArabic ? 'نحن هنا لمساعدتك' : "We're Here to Help",
    pageDesc: isArabic 
      ? 'تواصلي معنا بأي طريقة تفضلينها. فريقنا جاهز للرد على استفساراتك.'
      : 'Reach out to us through your preferred channel. Our team is ready to assist you.',
    sendMessage: isArabic ? 'أرسلي رسالة' : 'Send a Message',
    name: isArabic ? 'الاسم' : 'Name',
    namePlaceholder: isArabic ? 'اسمك' : 'Your name',
    phone: isArabic ? 'الهاتف' : 'Phone',
    email: isArabic ? 'البريد الإلكتروني' : 'Email',
    emailPlaceholder: isArabic ? 'بريدك الإلكتروني' : 'your@email.com',
    service: isArabic ? 'الخدمة المطلوبة' : 'Service Interested In',
    selectService: isArabic ? 'اختاري خدمة' : 'Select a service',
    message: isArabic ? 'الرسالة' : 'Message',
    messagePlaceholder: isArabic ? 'كيف يمكننا مساعدتك؟' : 'How can we help you?',
    send: isArabic ? 'أرسلي عبر واتساب' : 'Send via WhatsApp',
    sending: isArabic ? 'جاري الإرسال...' : 'Sending...',
    sent: isArabic ? 'تم الإرسال بنجاح!' : 'Message Sent!',
    error: isArabic ? 'حدث خطأ. حاولي مرة أخرى.' : 'Something went wrong. Please try again.',
    quickContact: isArabic ? 'اتصال سريع' : 'Quick Contact',
    quickContactDesc: isArabic ? 'للحصول على أسرع رد، تواصلي معنا عبر واتساب' : 'For the quickest response, reach us on WhatsApp',
    messageWhatsApp: isArabic ? 'راسلينا على واتساب' : 'Message on WhatsApp',
    businessHours: isArabic ? 'ساعات العمل' : 'Business Hours',
    sunThu: isArabic ? 'الأحد - الخميس' : 'Sunday - Thursday',
    friSat: isArabic ? 'الجمعة - السبت' : 'Friday - Saturday',
    serviceAreas: isArabic ? 'مناطق الخدمة' : 'Service Areas',
    followUs: isArabic ? 'تابعينا' : 'Follow Us',
  };

  return (
    <div className={`min-h-screen ${isArabic ? "font-arabic" : ""}`}>
      <Header
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#2D1B4E] to-[#1A1A2E]" />

        <div className="container-premium relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-xs font-accent tracking-[0.25em] uppercase text-[#85456B] mb-4">
              ✦ {isArabic ? "تواصلي معنا" : "CONTACT US"} ✦
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              {t.pageTitle}
              <span className="block text-gradient italic mt-2">
                {t.pageSubtitle}
              </span>
            </h1>
            <p className="text-lg text-white/70">{t.pageDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods & Form Section - Premium Design */}
      <section
        className={`relative py-20 md:py-32 overflow-hidden transition-colors duration-700 ${theme === "dark" ? "bg-[#1A1A2E]" : "bg-[#FAF7F2]"}`}
      >
        {/* Premium Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 ${theme === "dark" ? "bg-[#85456B]" : "bg-[#85456B]/40"}`}
          />
          <div
            className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 ${theme === "dark" ? "bg-[#B8956A]" : "bg-[#B8956A]/40"}`}
          />
        </div>

        <div className="container-premium relative z-10">
          {/* Contact Cards - Smooth Staggered Entrance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6 md:mb-8">
            {contactMethods.map((method, idx) => (
              <motion.a
                key={idx}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.21, 0.45, 0.32, 0.9],
                }}
                className={`group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl transition-all duration-500 border ${
                  theme === "dark"
                    ? "bg-[#22223A]/40 border-white/5 backdrop-blur-md hover:bg-[#2A2A45]/60"
                    : "bg-white/80 border-[#85456B]/10 backdrop-blur-md hover:shadow-2xl hover:shadow-[#85456B]/15"
                }`}
              >
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-[#85456B]/0 group-hover:border-[#85456B]/20 transition-all duration-500" />
                <div className="flex items-center gap-4">
                  <motion.div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                      theme === "dark" ? "bg-[#85456B]/10" : "bg-[#FAF7F2]"
                    } group-hover:scale-110`}
                    whileHover={{ y: -3 }}
                  >
                    <method.icon className="w-5 h-5 text-[#85456B] transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(133,69,107,0.5)]" />
                  </motion.div>
                  <div className="min-w-0">
                    <h3
                      className={`font-display text-sm mb-0.5 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {method.label}
                    </h3>
                    <p
                      className={`text-sm font-medium tracking-tight truncate ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                    >
                      {method.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Unified Locations Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.45, 0.32, 0.9] }}
            className={`relative p-6 sm:p-8 rounded-2xl sm:rounded-3xl border mb-16 md:mb-10 ${
              theme === "dark"
                ? "bg-[#22223A]/40 border-white/5 backdrop-blur-md"
                : "bg-white/80 border-[#85456B]/10 backdrop-blur-md shadow-xl shadow-black/5"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${theme === "dark" ? "bg-[#85456B]/10" : "bg-[#FAF7F2]"}`}>
                <MapPin className="w-5 h-5 text-[#85456B]" />
              </div>
              <h3 className={`font-display text-lg ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}>
                {t.serviceAreas}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {locations.map((loc, idx) => (
                <a
                  key={idx}
                  href={loc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-start gap-3 p-4 rounded-xl transition-all duration-300 border ${
                    theme === "dark"
                      ? "bg-[#1A1A2E]/40 border-white/5 hover:border-[#85456B]/30 hover:bg-[#2A2A45]/40"
                      : "bg-[#FAF7F2]/80 border-transparent hover:border-[#85456B]/20 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    theme === "dark" ? "bg-[#85456B]/10 group-hover:bg-[#85456B]/20" : "bg-white group-hover:bg-[#85456B]/10"
                  }`}>
                    <MapPin className="w-4 h-4 text-[#85456B]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className={`text-sm font-semibold mb-0.5 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}>
                      {loc.label}
                    </h4>
                    <p className={`text-xs leading-relaxed ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}>
                      {loc.value}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs text-[#85456B] mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {isArabic ? 'عرض الخريطة' : 'View on Map'} →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Premium Form Design */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="lg:col-span-3"
            >
              <div
                className={`relative rounded-[2rem] p-8 md:p-12 border ${
                  theme === "dark"
                    ? "bg-[#22223A]/60 border-white/5"
                    : "bg-white border-[#85456B]/10 shadow-2xl shadow-black/5"
                } backdrop-blur-xl overflow-hidden`}
              >
                {/* Decorative radial gradient */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#85456B]/5 rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="mb-10">
                    <span className="inline-flex items-center gap-2 text-xs font-accent tracking-[0.3em] uppercase text-[#85456B] mb-4">
                      <span className="w-8 h-[1px] bg-[#85456B]/50" />
                      {isArabic ? "تواصلي معنا" : "GET IN TOUCH"}
                    </span>
                    <h2
                      className={`text-3xl md:text-4xl font-display leading-tight ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                    >
                      {t.sendMessage}
                    </h2>
                    <p className={`text-sm mt-2 flex items-center gap-2 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}>
                      <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                      {isArabic ? 'سيتم إرسال بياناتك عبر واتساب للرد الأسرع' : 'Your details will be sent via WhatsApp for the quickest response'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-7" autoComplete="off">
                    {/* Honeypot field - invisible to users, bots fill it */}
                    <div className="absolute" style={{ left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true" tabIndex={-1}>
                      <label htmlFor="website_url">Website</label>
                      <input
                        type="text"
                        id="website_url"
                        name="website_url"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        autoComplete="off"
                        tabIndex={-1}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                        >
                          {t.name} <span className="text-[#85456B]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            const val = sanitizeName(e.target.value);
                            setFormData({ ...formData, name: val });
                            if (formErrors.name && val.length >= 2) {
                              setFormErrors((prev) => { const n = { ...prev }; delete n.name; return n; });
                            }
                          }}
                          required
                          minLength={2}
                          maxLength={60}
                          className={`w-full px-6 py-4 rounded-2xl border transition-all duration-300 outline-none ${
                            formErrors.name
                              ? 'border-red-400 bg-red-50/50'
                              : theme === "dark"
                                ? "bg-[#1A1A2E]/50 border-white/10 text-white focus:border-[#85456B] focus:bg-[#1A1A2E]"
                                : "bg-[#FAF7F2] border-transparent text-[#1A1A2E] focus:border-[#85456B] focus:bg-white focus:shadow-xl focus:shadow-[#85456B]/5"
                          }`}
                          placeholder={t.namePlaceholder}
                        />
                        {formErrors.name && (
                          <p className="text-xs text-red-500 ml-1">{formErrors.name}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label
                          className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                        >
                          {t.phone}
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (/^[+\d\s()-]*$/.test(val) && val.length <= 13) {
                              setFormData({ ...formData, phone: val });
                            }
                          }}
                          maxLength={13}
                          className={`w-full px-6 py-4 rounded-2xl border transition-all duration-300 outline-none ${
                            theme === "dark"
                              ? "bg-[#1A1A2E]/50 border-white/10 text-white focus:border-[#85456B]"
                              : "bg-[#FAF7F2] border-transparent text-[#1A1A2E] focus:border-[#85456B] focus:bg-white"
                          }`}
                          placeholder="+971 50 XXX XXXX"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                      >
                        {t.email} <span className="text-[#85456B]">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) {
                            setFormErrors((prev) => { const n = { ...prev }; delete n.email; return n; });
                          }
                        }}
                        required
                        maxLength={100}
                        className={`w-full px-6 py-4 rounded-2xl border transition-all duration-300 outline-none ${
                          formErrors.email
                            ? 'border-red-400 bg-red-50/50'
                            : theme === "dark"
                              ? "bg-[#1A1A2E]/50 border-white/10 text-white focus:border-[#85456B]"
                              : "bg-[#FAF7F2] border-transparent text-[#1A1A2E] focus:border-[#85456B] focus:bg-white"
                        }`}
                        placeholder={t.emailPlaceholder}
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-500 ml-1">{formErrors.email}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                      >
                        {t.service}
                      </label>
                      <div className="relative">
                        <select
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                          className={`w-full px-6 py-4 rounded-2xl border transition-all duration-300 outline-none appearance-none cursor-pointer ${
                            theme === "dark"
                              ? "bg-[#1A1A2E]/50 border-white/10 text-[#F5F0E8] focus:border-[#85456B]"
                              : "bg-[#FAF7F2] border-transparent text-[#1A1A2E] focus:border-[#85456B] focus:bg-white"
                          }`}
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2385456B' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 1.5rem center",
                            backgroundSize: "1rem",
                          }}
                        >
                          <option value="">{t.selectService}</option>
                          <option value="facial">
                            {isArabic ? "العناية بالوجه" : "Facial & Skin Care"}
                          </option>
                          <option value="massage">
                            {isArabic ? "التدليك" : "Massage Therapy"}
                          </option>
                          <option value="nails">
                            {isArabic ? "الأظافر" : "Nail Services"}
                          </option>
                          <option value="hair">
                            {isArabic ? "الشعر" : "Hair Services"}
                          </option>
                          <option value="makeup">
                            {isArabic ? "المكياج" : "Makeup"}
                          </option>
                          <option value="bridal">
                            {isArabic ? "عروس" : "Bridal Services"}
                          </option>
                          <option value="other">
                            {isArabic ? "أخرى" : "Other"}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label
                          className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                        >
                          {t.message}
                        </label>
                        <span className={`text-xs mr-1 ${formData.message.length > 280 ? 'text-red-400' : theme === "dark" ? "text-[#8A8AA0]" : "text-[#9A9AB0]"}`}>
                          {formData.message.length}/300
                        </span>
                      </div>
                      <textarea
                        value={formData.message}
                        onChange={(e) => {
                          const val = e.target.value.slice(0, 300);
                          setFormData({ ...formData, message: val });
                        }}
                        rows={4}
                        maxLength={300}
                        className={`w-full px-6 py-4 rounded-2xl border transition-all duration-300 outline-none resize-none ${
                          theme === "dark"
                            ? "bg-[#1A1A2E]/50 border-white/10 text-white focus:border-[#85456B]"
                            : "bg-[#FAF7F2] border-transparent text-[#1A1A2E] focus:border-[#85456B] focus:bg-white"
                        }`}
                        placeholder={t.messagePlaceholder}
                      />
                    </div>

                    {/* Slide to Verify */}
                    <SlideToVerify
                      onVerified={() => setVerified(true)}
                      verified={verified}
                      theme={theme}
                      isArabic={isArabic}
                    />

                    <motion.button
                      type="submit"
                      disabled={formStatus === "sending" || !verified}
                      className={`w-full relative group overflow-hidden py-5 rounded-2xl font-bold tracking-[0.1em] text-white shadow-xl transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                        formStatus === "success"
                          ? "bg-green-600"
                          : verified
                            ? "bg-[#85456B] hover:bg-[#6E3858] shadow-[#85456B]/25"
                            : "bg-[#85456B]/60 shadow-none"
                      }`}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Shine effect on button */}
                      <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-[-25deg] -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out" />

                      <div className="relative z-10 flex items-center justify-center gap-3">
                        {formStatus === "sending" ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                        ) : formStatus === "success" ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <FaWhatsapp className="w-5 h-5" />
                        )}
                        <span className="uppercase">
                          {formStatus === "sending"
                            ? isArabic
                              ? "جاري الإرسال..."
                              : "Sending..."
                            : formStatus === "success"
                              ? t.sent
                              : t.send}
                        </span>
                      </div>
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Info Sidebar - Sleek Stacking */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="lg:col-span-2 space-y-6"
            >
              {/* WhatsApp Highlight */}
              <div
                className={`p-8 rounded-[2rem] border transition-all duration-500 ${
                  theme === "dark"
                    ? "bg-gradient-to-br from-[#85456B]/10 to-transparent border-[#85456B]/20"
                    : "bg-gradient-to-br from-[#85456B]/5 to-white border-[#85456B]/20"
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center shadow-lg shadow-green-500/20">
                    <FaWhatsapp className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className={`font-display text-xl ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                  >
                    {t.quickContact}
                  </h3>
                </div>
                <p
                  className={`text-sm leading-relaxed mb-6 ${theme === "dark" ? "text-[#B8B8CC]" : "text-[#6B6B80]"}`}
                >
                  {t.quickContactDesc}
                </p>
                <motion.a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hi Sienna Leily! I'd like to enquire about your services and offers")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#00677A] text-white font-bold shadow-xl shadow-[#00677A]/20 hover:bg-[#005566] hover:shadow-[#00677A]/30 transition-all"
                  whileHover={{ scale: 1.03 }}
                >
                  <span>{t.messageWhatsApp}</span>
                </motion.a>
              </div>

              {/* Business Hours Glass Card */}
              <div
                className={`p-8 rounded-[2rem] border ${
                  theme === "dark"
                    ? "bg-[#22223A]/40 border-white/5"
                    : "bg-white/80 border-[#85456B]/10"
                } backdrop-blur-md`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <Clock className="w-5 h-5 text-[#85456B]" />
                  <h3
                    className={`font-display text-lg ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                  >
                    {t.businessHours}
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    { days: t.sunThu, hours: isArabic ? "٨:٠٠ صباحاً - ١٠:٠٠ مساءً" : "8:00 AM - 10:00 PM" },
                    { days: t.friSat, hours: isArabic ? "٩:٠٠ صباحاً - ١١:٠٠ مساءً" : "9:00 AM - 11:00 PM" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex justify-between items-center pb-2 border-b last:border-0 ${theme === "dark" ? "border-white/5" : "border-[#85456B]/10"}`}
                    >
                      <span
                        className={`text-sm ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                      >
                        {item.days}
                      </span>
                      <span
                        className={`text-sm font-bold ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                      >
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Ecosystem */}
              <div
                className={`p-8 rounded-[2rem] border ${
                  theme === "dark"
                    ? "bg-[#22223A]/40 border-white/5"
                    : "bg-white/80 border-[#85456B]/10"
                } backdrop-blur-md`}
              >
                <h3
                  className={`font-display text-lg mb-6 ${theme === "dark" ? "text-[#F5F0E8]" : "text-[#1A1A2E]"}`}
                >
                  {t.followUs}
                </h3>
                <div className="flex gap-4">
                  {[
                    {
                      Icon: FaInstagram,
                      href: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
                    },
                    {
                      Icon: FaFacebookMessenger,
                      href: "https://m.me/sienna-leily",
                    },
                    { Icon: FaWhatsapp, href: `https://wa.me/${waNumber}?text=${encodeURIComponent("Hi Sienna Leily! I'd like to enquire about your services and offers")}` },
                    {
                      Icon: FaTelegramPlane,
                      href: "https://t.me/sienna-leily",
                    },
                  ].map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                        theme === "dark"
                          ? "bg-[#1A1A2E] text-[#B8B8CC] hover:text-[#85456B]"
                          : "bg-[#FAF7F2] text-[#6B6B80] hover:text-[#85456B]"
                      } border border-transparent hover:border-[#85456B]/30`}
                      whileHover={{ scale: 1.1, y: -5 }}
                    >
                      <social.Icon className="w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <PremiumContactFab />
      <Footer language={language} />

      <Chatbot language={language} />
    </div>
  );
}
