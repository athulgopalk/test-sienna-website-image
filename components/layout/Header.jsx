"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Moon, Sun, Sparkles } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", labelAr: "الرئيسية" },
  { href: "/about", label: "About", labelAr: "من نحن" },
  { href: "/services", label: "Services", labelAr: "الخدمات" },
  { href: "/contact", label: "Contact", labelAr: "تواصل" },
];

const premiumEase = [0.22, 1, 0.36, 1];

export default function Header({ language, setLanguage, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolledRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();
  const isArabic = language === "ar";

  const handleNavClick = (e, href) => {
    if (pathname === href || (href === "/" && pathname === "/")) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      if (scrolledRef.current !== isScrolled) {
        scrolledRef.current = isScrolled;
        setScrolled(isScrolled);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLanguage = () => {
    const next = language === "en" ? "ar" : "en";
    setLanguage(next);
    document.documentElement.setAttribute("dir", next === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", next);
    localStorage.setItem("sl-language", next);
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sl-theme", next);
  };

  // Determine if we're on a dark hero section page
  const isDarkHero =
    ["/", "/services", "/about", "/gallery", "/blog", "/contact"].includes(
      pathname,
    ) ||
    pathname?.startsWith("/areas") ||
    pathname?.startsWith("/blog/");

  // White logo: always in dark mode, or before scroll on dark hero pages (excluding home) in light mode
  const needsWhiteLogo =
    theme === "dark" ||
    (!scrolled && isDarkHero && pathname !== "/");

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 will-change-transform ${
          scrolled
            ? `py-2 backdrop-blur-xl shadow-lg shadow-black/5 border-b ${
                theme === "dark"
                  ? "bg-[#1A1A2E]/98 border-[#85456B]/15"
                  : "bg-[#FFFFFF]/70 border-[#85456B]/10"
              }`
            : "py-5 bg-transparent"
        }`}
        style={{
          transition:
            "padding 0.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: premiumEase }}
      >
        <div className="container-premium flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group" onClick={(e) => handleNavClick(e, "/")}>
            <motion.img
              src="/logo-sienna.png"
              alt="Sienna Leily - Luxury Home Beauty & Spa Services in Dubai"
              width={200}
              height={86}
              className={`h-[68px] sm:h-[86px] w-auto transition-[filter] duration-500 ease-out ${needsWhiteLogo ? "brightness-0 invert" : ""}`}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4, ease: premiumEase }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 relative lg:left-24   xl:left-52">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-5 py-2.5 text-[15px] font-medium transition-all duration-300 rounded-full group ${
                    scrolled
                      ? isActive
                        ? "text-[#85456B]"
                        : theme === "dark"
                          ? "text-[#B8B8CC] hover:text-[#F5F0E8]"
                          : "text-[#4A4A5A] hover:text-[#1A1A2E]"
                      : isDarkHero
                        ? theme === "dark"
                          ? isActive
                            ? "text-[#85456B]"
                            : "text-white/80 hover:text-white"
                          : isActive
                            ? "text-[#00677A]"
                            : "text-[#85456B] hover:text-[#6E3858]"
                        : isActive
                          ? "text-[#85456B]"
                          : "text-[#4A4A5A] hover:text-[#1A1A2E]"
                  }`}
                >
                  {isArabic ? link.labelAr : link.label}
                  {/* Hover glow effect */}
                  <span
                    className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      scrolled ? "bg-[#85456B]/5" : theme === "dark" ? "bg-white/5" : "bg-white/15"
                    }`}
                  />
                  {/* Active/Hover underline */}
                  {/* <motion.span
                    className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#85456B] to-[#B8789E] rounded-full ${isActive ? "w-6" : "w-0 group-hover:w-6"}`}
                    layoutId="nav-underline"
                    transition={{ duration: 0.4, ease: premiumEase }}
                  /> */}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className={`hidden md:flex w-10 h-10 items-center justify-center rounded-full transition-all duration-300 ${
                scrolled
                  ? "bg-[#FAF7F2] hover:bg-[#85456B]/10 text-[#4A4A5A]"
                  : isDarkHero
                    ? theme === "dark"
                      ? "bg-white/10 hover:bg-white/20 text-white/80"
                      : "bg-white/15 hover:bg-white/25 text-[#85456B]"
                    : "bg-[#FAF7F2] hover:bg-[#85456B]/10 text-[#4A4A5A]"
              }`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </motion.button>

            {/* Language Toggle */}
            <motion.button
              onClick={toggleLanguage}
              className={`hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                scrolled
                  ? "bg-[#FAF7F2] hover:bg-[#85456B]/10 text-[#4A4A5A]"
                  : isDarkHero
                    ? theme === "dark"
                      ? "bg-white/10 hover:bg-white/20 text-white/80"
                      : "bg-white/15 hover:bg-white/25 text-[#85456B]"
                    : "bg-[#FAF7F2] hover:bg-[#85456B]/10 text-[#4A4A5A]"
              }`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Globe className="w-4 h-4" />
              <span>{language === "en" ? "عربي" : "EN"}</span>
            </motion.button>

            {/* Book Now Button - Premium Gold */}
            <motion.a
              href="/contact"
              className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#85456B] text-white text-sm font-medium shadow-lg shadow-[#85456B]/25 hover:bg-[#6E3858] hover:shadow-xl hover:shadow-[#85456B]/40 transition-all duration-300"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: premiumEase }}
            >
              <span>{isArabic ? "احجزي الآن" : "Book Now"}</span>
            </motion.a>

            {/* Mobile Menu Button - Premium Animated */}
            <motion.button
              className={`lg:hidden relative w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                scrolled
                  ? theme === "dark"
                    ? "bg-[#2A2A45] text-[#F5F0E8]"
                    : "bg-white shadow-md shadow-black/5 text-[#1A1A2E]"
                  : isDarkHero
                    ? theme === "dark"
                      ? "bg-white/15 backdrop-blur-sm text-white"
                      : "bg-white/90 shadow-md shadow-black/10 text-[#85456B] backdrop-blur-sm"
                    : "bg-white shadow-md shadow-black/5 text-[#1A1A2E]"
              }`}
              onClick={() => setMenuOpen(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              aria-label="Open menu"
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <motion.span
                  className={`block w-5 h-0.5 rounded-full transition-colors ${
                    scrolled
                      ? "bg-[#85456B]"
                      : isDarkHero
                        ? theme === "dark"
                          ? "bg-white"
                          : "bg-[#85456B]"
                        : "bg-[#85456B]"
                  }`}
                />
                <motion.span
                  className={`block w-3.5 h-0.5 rounded-full transition-colors ${
                    scrolled
                      ? "bg-[#85456B]"
                      : isDarkHero
                        ? theme === "dark"
                          ? "bg-white"
                          : "bg-[#85456B]"
                        : "bg-[#85456B]"
                  }`}
                />
                <motion.span
                  className={`block w-5 h-0.5 rounded-full transition-colors ${
                    scrolled
                      ? "bg-[#85456B]"
                      : isDarkHero
                        ? theme === "dark"
                          ? "bg-white"
                          : "bg-[#85456B]"
                        : "bg-[#85456B]"
                  }`}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Premium Mobile Menu - Side Drawer with Blur Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Blur Overlay */}
            <motion.div
              className="fixed inset-0 z-[99] bg-black/40"
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: premiumEase }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Side Drawer */}
            <motion.div
              className={`fixed top-0 ${isArabic ? "left-0" : "right-0"} h-full w-[85%] max-w-[380px] z-[100] shadow-2xl overflow-y-auto flex flex-col ${
                theme === "dark"
                  ? "bg-gradient-to-b from-[#1A1A2E] to-[#151525]"
                  : "bg-gradient-to-b from-white to-[#FBF7F0]"
              }`}
              initial={{ x: isArabic ? "-100%" : "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isArabic ? "-100%" : "100%", opacity: 0 }}
              transition={{ duration: 0.7, ease: premiumEase }}
            >
              {/* Header */}
              <div
                className={`flex items-center justify-between px-6 py-5 border-b ${
                  theme === "dark" ? "border-white/10" : "border-[#85456B]/10"
                }`}
              >
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  <img
                    src="/logo-sienna.png"
                    alt="Sienna Leily - Luxury Home Beauty & Spa Services in Dubai"
                    width={160}
                    height={64}
                    className={`h-16 w-auto ${theme === "dark" ? "brightness-0 invert" : ""}`}
                  />
                </Link>
                <motion.button
                  onClick={() => setMenuOpen(false)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    theme === "dark"
                      ? "bg-white/5 hover:bg-white/10 text-[#F5F0E8]"
                      : "bg-[#1A1A2E]/5 hover:bg-[#1A1A2E]/10 text-[#1A1A2E]"
                  }`}
                  whileHover={{ scale: 1.04, rotate: 90 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.4, ease: premiumEase }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Navigation Links */}
              <nav className="px-6 py-8">
                <div className="space-y-2">
                  {navLinks.map((link, i) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.div
                        key={link.href}
                        initial={{
                          opacity: 0,
                          x: isArabic ? -20 : 20,
                          filter: "blur(8px)",
                        }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, filter: "blur(4px)" }}
                        transition={{
                          delay: i * 0.08 + 0.15,
                          duration: 0.5,
                          ease: premiumEase,
                        }}
                      >
                        <Link
                          href={link.href}
                          className={`flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group ${
                            isActive
                              ? "bg-gradient-to-r from-[#85456B]/15 to-[#85456B]/5 text-[#85456B]"
                              : theme === "dark"
                                ? "text-[#B8B8CC] hover:bg-white/5 hover:text-[#F5F0E8]"
                                : "text-[#4A4A5A] hover:bg-[#FAF7F2] hover:text-[#1A1A2E]"
                          }`}
                          onClick={(e) => {
                            setMenuOpen(false);
                            handleNavClick(e, link.href);
                          }}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#85456B]" />
                          )}
                          <span
                            className={`text-lg font-medium ${isActive ? "" : "group-hover:translate-x-1"} transition-transform duration-300`}
                          >
                            {isArabic ? link.labelAr : link.label}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Divider */}
              <div
                className={`mx-6 h-px ${theme === "dark" ? "bg-white/10" : "bg-[#85456B]/10"}`}
              />

              {/* Settings & Actions */}
              <div className="px-6 py-6 space-y-4">
                {/* Theme & Language Row */}
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: navLinks.length * 0.08 + 0.2,
                    duration: 0.5,
                    ease: premiumEase,
                  }}
                >
                  <button
                    onClick={toggleTheme}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      theme === "dark"
                        ? "bg-white/5 text-[#B8B8CC] hover:bg-white/10 hover:text-[#F5F0E8]"
                        : "bg-[#FAF7F2] text-[#4A4A5A] hover:bg-[#85456B]/10 hover:text-[#1A1A2E]"
                    }`}
                  >
                    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    <span>{theme === "dark" ? "Light" : "Dark"}</span>
                  </button>

                  <button
                    onClick={() => {
                      toggleLanguage();
                      setMenuOpen(false);
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      theme === "dark"
                        ? "bg-white/5 text-[#B8B8CC] hover:bg-white/10 hover:text-[#F5F0E8]"
                        : "bg-[#FAF7F2] text-[#4A4A5A] hover:bg-[#85456B]/10 hover:text-[#1A1A2E]"
                    }`}
                  >
                    <Globe size={16} />
                    <span>{language === "en" ? "عربي" : "EN"}</span>
                  </button>
                </motion.div>

                {/* Book Now Button */}
                <motion.div
                  initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: navLinks.length * 0.08 + 0.3,
                    duration: 0.5,
                    ease: premiumEase,
                  }}
                >
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-[#85456B] text-white font-medium shadow-lg shadow-[#85456B]/25 hover:bg-[#6E3858] hover:shadow-xl hover:shadow-[#85456B]/40 transition-all"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isArabic ? "احجزي الآن" : "Book Now"}</span>
                  </Link>
                </motion.div>
              </div>

              {/* Footer Info */}
              <motion.div
                className={`mt-auto px-6 py-5 border-t ${
                  theme === "dark"
                    ? "border-white/5 bg-[#151525]/50"
                    : "border-[#85456B]/5 bg-[#FAF7F2]/50"
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease: premiumEase }}
              >
                <p
                  className={`text-xs text-center ${theme === "dark" ? "text-[#6B6B80]" : "text-[#9A9AB0]"}`}
                >
                  {isArabic
                    ? "خدمات التجميل المنزلية الفاخرة"
                    : "Luxury Home Beauty Services"}
                </p>
                <p
                  className={`text-xs text-center mt-1 ${theme === "dark" ? "text-[#8A8AA0]" : "text-[#6B6B80]"}`}
                >
                  Dubai • Sharjah • UAE
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
