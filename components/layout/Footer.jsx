'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaInstagram, FaEnvelope, FaSpa, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaFacebookMessenger, FaTelegramPlane, FaWeixin, FaLine, FaCog, FaChevronUp } from 'react-icons/fa';
import { serviceCategories } from '@/lib/services-data';

// Premium social links with hover colors
const socialLinks = [
  {
    Icon: FaWhatsapp,
    href: "https://wa.me/971502588047?text=Hi%20Sienna%20Leily!%20I'd%20like%20to%20enquire%20about%20your%20services%20and%20offers",
    label: "WhatsApp",
    hoverColor: "#25D366",
  },
  {
    Icon: FaInstagram,
    href: "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
    label: "Instagram",
    hoverColor: "#E1306C",
  },
  {
    Icon: FaFacebookMessenger,
    href: "https://m.me/sienna-leily",
    label: "Messenger",
    hoverColor: "#0084FF",
  },
  {
    Icon: FaTelegramPlane,
    href: "https://t.me/sienna-leily",
    label: "Telegram",
    hoverColor: "#2CA5E0",
  },
  {
    Icon: FaWeixin,
    href: "https://web.wechat.com/",
    label: "WeChat",
    hoverColor: "#07C160",
  },
  {
    Icon: FaLine,
    href: "https://line.me/ti/p/~@siennaleily",
    label: "LINE",
    hoverColor: "#00B900",
  },
  {
    Icon: FaEnvelope,
    href: "mailto:info@sienna-leilysalon.com",
    label: "Email",
    hoverColor: "#85456B",
  },
];

export default function Footer({ language }) {
  const isArabic = language === 'ar';
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const router = useRouter();

  // Handle footer link clicks - scroll to top if same page
  const handleLinkClick = (e, href) => {
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle service category link clicks - force full navigation with hash
  const handleServiceClick = (e, catId) => {
    e.preventDefault();
    const targetUrl = `/services#${catId}`;
    if (pathname === '/services') {
      // Already on services page - dispatch hashchange and scroll
      window.location.hash = catId;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      // Also scroll up to show the filter area
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to services page with hash - use window.location for full page load
      // so the useEffect in services page picks up the hash
      window.location.href = targetUrl;
    }
  };

  return (
    <footer className="bg-[#1A1A2E] pt-20 pb-8">
      <div className="container-premium">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <img 
                src="/logo-sienna.png"
                alt="Sienna Leily - Home Salon & Spa Dubai"
                width={200}
                height={80}
                className="h-20 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/60 mb-6 leading-relaxed max-w-xs">
              {isArabic 
                ? 'خدمات تجميل وسبا فاخرة تصل إلى باب منزلك في جميع أنحاء الإمارات.' 
                : 'Premium beauty & spa services delivered to your doorstep across the UAE.'}
            </p>
            
            {/* Social Links - Premium Inline Design */}
            <div className="flex items-center gap-2">
              {socialLinks.map(({ Icon, href, label, hoverColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/50 transition-all duration-300 hover:bg-white/10 hover:text-white overflow-hidden"
                  aria-label={label}
                  style={{ '--hover-color': hoverColor }}
                >
                  {/* Hover background glow */}
                  <span 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `radial-gradient(circle, ${hoverColor}20 0%, transparent 70%)` }}
                  />
                  <Icon className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.2em] uppercase text-[#85456B] mb-6">
              {isArabic ? 'الخدمات' : 'Services'}
            </h4>
            <ul className="space-y-3">
              {serviceCategories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <a
                    href={`/services#${cat.id}`}
                    onClick={(e) => handleServiceClick(e, cat.id)}
                    className="text-sm text-white/60 hover:text-[#85456B] transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#85456B]/50 group-hover:bg-[#85456B] transition-colors" />
                    {isArabic ? cat.nameAr : cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.2em] uppercase text-[#85456B] mb-6">
              {isArabic ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    if (pathname === '/services') {
                      window.location.hash = 'all';
                      window.dispatchEvent(new HashChangeEvent('hashchange'));
                      window.history.replaceState(null, '', '/services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      window.location.href = '/services';
                    }
                  }}
                  className="text-sm text-white/60 hover:text-[#85456B] transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
                >
                  <span className="w-1 h-1 rounded-full bg-[#85456B]/50 group-hover:bg-[#85456B] transition-colors" />
                  {isArabic ? 'جميع الخدمات' : 'All Services'}
                </a>
              </li>
              {[
                { href: '/about', label: isArabic ? 'من نحن' : 'About Us' },
                { href: '/gallery', label: isArabic ? 'المعرض' : 'Gallery' },
                { href: '/blog', label: isArabic ? 'المدونات' : 'Blogs' },
                { href: '/contact', label: isArabic ? 'تواصل معنا' : 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-white/60 hover:text-[#85456B] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#85456B]/50 group-hover:bg-[#85456B] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-accent text-xs tracking-[0.2em] uppercase text-[#85456B]">
                {isArabic ? 'تواصل معنا' : 'Get in Touch'}
              </h4>
              {/* Scroll to Top Button */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group w-14 h-14 rounded-full bg-[#85456B]/20 flex items-center justify-center text-[#85456B] hover:bg-[#85456B] hover:text-white transition-all duration-300 border border-[#85456B]/30 hover:border-[#85456B]"
                aria-label={isArabic ? 'العودة للأعلى' : 'Scroll to top'}
              >
                <FaChevronUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </div>
            <div className="space-y-4">
              <a 
                href="tel:+971502588047" 
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#85456B]/20 transition-colors">
                  <FaPhone className="w-3.5 h-3.5 text-[#85456B]" />
                </div>
                <span>+971 50 258 8047</span>
              </a>
              <a 
                href="mailto:info@sienna-leilysalon.com"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#85456B]/20 transition-colors">
                  <FaEnvelope className="w-3.5 h-3.5 text-[#85456B]" />
                </div>
                <span>info@sienna-leilysalon.com</span>
              </a>
            </div>
            
            {/* Locations */}
            <div className="flex items-start gap-3 mt-4 text-sm text-white/60">
              <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#85456B]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[auto_auto_auto] gap-y-2 gap-x-0 items-center">
                {[
                  [
                    { href: 'https://maps.app.goo.gl/tBuiqFAH1hos5BJP6', en: 'Dubai', ar: 'دبي' },
                    { href: 'https://maps.app.goo.gl/puDTLZAgUUcmSJC98', en: 'Sharjah', ar: 'الشارقة' },
                  ],
                  [
                    { href: 'https://maps.app.goo.gl/pZoSTToNo5GNqrP56', en: 'Manila, Philippines', ar: 'مانيلا، الفلبين' },
                    { href: 'https://maps.app.goo.gl/X5fRLRjeLfJCEwok7', en: 'Bangkok, Thailand', ar: 'بانكوك، تايلاند' },
                  ],
                ].map((row, rIdx) => (
                  <div key={rIdx} className="flex items-center col-span-full">
                    <a
                      href={row[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-[#85456B] transition-colors whitespace-nowrap"
                    >
                      {isArabic ? row[0].ar : row[0].en}
                    </a>
                    <span className="text-white/30 mx-2.5">|</span>
                    <a
                      href={row[1].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-[#85456B] transition-colors whitespace-nowrap"
                    >
                      {isArabic ? row[1].ar : row[1].en}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-2">
                {isArabic ? 'ساعات العمل' : 'Working Hours'}
              </p>
              <p className="text-sm text-white/60">
                {isArabic ? 'يومياً ٨ صباحاً - ١٠ مساءً' : 'Daily 8AM - 10PM'}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#85456B]/30 to-transparent mb-8" />

        {/* Bottom Section - Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-white/40 text-center md:text-left">
            © {currentYear} Sienna Leily Spa And Beauty Salon L.L.C-FZ. {isArabic ? 'جميع الحقوق محفوظة.' : 'All Rights Reserved.'}
          </p>

          {/* Legal Links & Tagline */}
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link
              href="/privacy-policy"
              onClick={(e) => handleLinkClick(e, '/privacy-policy')}
              className="text-xs text-white/40 hover:text-[#85456B] transition-colors"
            >
              {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className="text-xs text-white/40 hover:text-[#85456B] transition-colors"
            >
              {isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </Link>
            <Link
              href="/admin"
              className="hidden text-white/20 hover:text-white/40 transition-colors"
              title="Admin Panel"
            >
              <FaCog className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
