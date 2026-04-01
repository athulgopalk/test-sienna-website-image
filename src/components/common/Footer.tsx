"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import Container from "./Container";

const quickLinks = [
  { href: "/about-us", labelKey: "footer.about" },
  { href: "/about-us#deities", labelKey: "footer.deities" },
  { href: "/offering", labelKey: "footer.offerings" },
  // { href: "/about-us#rituals", labelKey: "footer.rituals" },
  { href: "/festivals", labelKey: "footer.festivals" },
  { href: "/gallery", labelKey: "footer.gallery" },
  { href: "/contact", labelKey: "footer.contact" },
  { href: "/offering", labelKey: "footer.bookNow" },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#4a0404] text-white/80 relative overflow-hidden">
      {/* Subtle sacred pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23F5C300' stroke-width='0.5'%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cline x1='40' y1='15' x2='40' y2='65'/%3E%3Cline x1='15' y1='40' x2='65' y2='40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Top decorative border */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#F5C300]/40 to-transparent" />

      <Container className="relative z-10">
        <div className="py-16 sm:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Col 1: About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <Image
                src="/LOGO-2.png"
                alt="Paymoola Devasthanam"
                width={56}
                height={56}
                className="h-14 w-14 object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <span className="font-heading text-base font-bold text-white tracking-wide">
                Paymoola Devasthanam
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60">
              {t("footer.description")}
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-semibold text-[#F5C300] uppercase tracking-[0.2em] mb-5">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.labelKey}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#F5C300] transition-colors duration-500"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="font-heading text-xs font-semibold text-[#F5C300] uppercase tracking-[0.2em] mb-5">
              {t("footer.contactTitle")}
            </h3>
            <ul className="space-y-3.5 text-sm text-white/60">
              <li>
                <a
                  href="tel:+919061649101"
                  className="hover:text-[#F5C300] transition-colors duration-500"
                >
                  +91 90616 49101
                </a>
              </li>
              <li>
                <a
                  href="mailto:enquiry@paymooladevasthanam.com"
                  className="hover:text-[#F5C300] transition-colors duration-500 break-all"
                >
                  enquiry@paymooladevasthanam.com
                </a>
              </li>
              <li className="leading-relaxed whitespace-pre-line text-white/50">
                {t("footer.address")}
              </li>
            </ul>
          </div>

          {/* Col 4: Timings */}
          <div>
            <h3 className="font-heading text-xs font-semibold text-[#F5C300] uppercase tracking-[0.2em] mb-5">
              {t("footer.templeTimings")}
            </h3>
            <div className="space-y-4 text-sm">
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <p className="font-medium text-white text-base">{t("footer.sunday")}</p>
                <p className="text-white/50 mt-1">{t("footer.sundayTime")}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <p className="font-medium text-white text-base">{t("footer.amavasi")}</p>
                <p className="text-white/50 mt-1">{t("footer.amavasiTime")}</p>
              </div>
              <p className="text-xs text-white/35 pt-1 italic">
                {t("footer.timingsNote")}
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <Container>
          <p className="py-5 text-center text-xs text-white/35">
            {t("footer.copyright")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
