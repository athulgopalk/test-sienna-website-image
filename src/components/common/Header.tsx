"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { languages } from "@/lib/i18n/settings";
import Container from "./Container";
import Button from "./Button";

const navLinks = [
  { href: "/", labelKey: "nav.home" },
  { href: "/about-us", labelKey: "nav.about" },
  { href: "/offering", labelKey: "nav.offerings" },
  { href: "/gallery", labelKey: "nav.gallery" },
  { href: "/contact", labelKey: "nav.contact" },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const currentLang = mounted
    ? languages.find((l) => l.code === i18n.language) || languages[0]
    : languages[0];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ease-out ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] py-1"
            : "bg-gradient-to-b from-black/50 via-black/10 to-transparent py-3"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between transition-all duration-1000 ease-out h-[72px] sm:h-20">
            <Link
              href="/"
              className="flex items-center gap-0 shrink-0 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-full transition-transform duration-1000 ease-out group-hover:scale-105">
                <Image
                  src="/LOGO-2.png"
                  alt="Paymoola Devasthanam"
                  width={48}
                  height={48}
                  className="h-16 w-16 sm:h-16 sm:w-16 object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:flex flex-col justify-center">
                <p
                  className={`font-heading text-base font-bold tracking-wide leading-tight transition-colors duration-700 ease-out ${
                    scrolled
                      ? "text-gray-900 group-hover:text-[#4a0404]"
                      : "text-white group-hover:text-[#F5C300]"
                  }`}
                >
                  Paymoola Devasthanam
                </p>
                <p
                  className={`text-xs tracking-wider uppercase mt-0.5 transition-colors duration-700 ease-out ${
                    scrolled ? "text-gray-500" : "text-white/80"
                  }`}
                >
                  Sacred Divine Sanctuary
                </p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2 py-2 text-sm font-medium tracking-wide transition-colors duration-500 ease-out ${
                    scrolled
                      ? "text-gray-600 hover:text-[#4a0404]"
                      : "text-white/80 hover:text-[#F5C300]"
                  }`}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium tracking-wide rounded-xl transition-all duration-700 ease-out cursor-pointer ${
                    scrolled
                      ? "text-gray-600 hover:bg-[#faf5eb] hover:text-[#4a0404]"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {currentLang.nativeName}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-700 ease-out ${
                      langOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`fixed inset-0 z-40 transition-opacity duration-500 ${
                    langOpen
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                  onClick={() => setLangOpen(false)}
                />

                <div
                  className={`absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-[#faf5eb] py-3 overflow-hidden origin-top-right transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    langOpen
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-90 pointer-events-none"
                  }`}
                >
                  {languages.map((lang, index) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        i18n.changeLanguage(lang.code);
                        localStorage.setItem("i18nextLng", lang.code);
                        setLangOpen(false);
                      }}
                      style={{
                        transitionDelay: langOpen
                          ? `${index * 100 + 100}ms`
                          : "0ms",
                      }}
                      className={`w-full text-left px-6 py-3 text-sm tracking-wide transition-all duration-700 ease-out cursor-pointer flex items-center ${
                        langOpen
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-4 opacity-0"
                      } ${
                        mounted && i18n.language === lang.code
                          ? "bg-[#faf5eb] text-[#4a0404] font-medium"
                          : "text-gray-600 hover:bg-[#faf5eb]/60 hover:text-[#4a0404] hover:pl-8"
                      }`}
                    >
                      {lang.nativeName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden lg:block">
                <Button href="/offering" size="sm">
                  {t("nav.bookOffering")}
                </Button>
              </div>

              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden p-2 rounded-xl transition-all duration-500 ease-out cursor-pointer ${
                  scrolled
                    ? "text-gray-700 hover:bg-[#faf5eb] hover:text-[#4a0404]"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Open menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-700 ease-out ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-1000 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        <div
          className={`absolute top-4 right-4 sm:top-6 sm:right-6 w-[calc(100%-2rem)] sm:w-[360px] bg-[#faf5eb] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] rounded-3xl flex flex-col p-8 origin-top-right transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          <div className="flex justify-between items-center mb-10">
            <p className="font-heading text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300]">
              Menu
            </p>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 -mr-2 rounded-full text-gray-400 hover:text-[#4a0404] hover:bg-white/50 transition-all duration-500 ease-out cursor-pointer"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col space-y-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: mobileOpen
                    ? `${index * 100 + 200}ms`
                    : "0ms",
                }}
                className={`text-2xl font-heading font-medium tracking-wide text-gray-800 transition-all duration-700 ease-out hover:text-[#4a0404] ${
                  mobileOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-6 opacity-0"
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>

          <div
            style={{ transitionDelay: mobileOpen ? "700ms" : "0ms" }}
            className={`w-full mt-10 transition-all duration-700 ease-out ${
              mobileOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <div className="w-12 h-[1px] bg-[#F5C300]/30 mb-8" />
            <Button href="/offering" size="lg" className="w-full shadow-md">
              {t("nav.bookOffering")}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
