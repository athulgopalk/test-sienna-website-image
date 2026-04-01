"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";

export default function ContactInfo() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="py-24 lg:py-32 bg-[#faf5eb] relative overflow-hidden" ref={ref}>
      {/* Subtle sacred pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%234a0404' stroke-width='0.3'%3E%3Ccircle cx='60' cy='60' r='40'/%3E%3Ccircle cx='60' cy='60' r='20'/%3E%3Cline x1='60' y1='10' x2='60' y2='110'/%3E%3Cline x1='10' y1='60' x2='110' y2='60'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <Container className="relative z-10">
        <div className="reveal text-center mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300] mb-3">
            {t("contactPage.infoPreTitle")}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            {t("contactPage.infoTitle")}
          </h2>
          <div className="temple-divider mt-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" />
          </div>
        </div>

        <div className="reveal max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="group bg-white rounded-2xl p-8 text-center transition-all duration-[2000ms] hover:shadow-[0_0_40px_-10px_rgba(245,195,0,0.15)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#4a0404]/5 flex items-center justify-center mb-5 group-hover:bg-[#4a0404]/8 transition-colors duration-[2000ms]">
              <svg className="w-6 h-6 text-[#4a0404]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2">
              {t("contactPage.phone")}
            </h3>
            <a
              href="tel:+919061649101"
              className="text-gray-600 text-sm hover:text-[#4a0404] transition-colors duration-500"
            >
              +91 90616 49101
            </a>
          </div>

          {/* Email */}
          <div className="group bg-white rounded-2xl p-8 text-center transition-all duration-[2000ms] hover:shadow-[0_0_40px_-10px_rgba(245,195,0,0.15)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#4a0404]/5 flex items-center justify-center mb-5 group-hover:bg-[#4a0404]/8 transition-colors duration-[2000ms]">
              <svg className="w-6 h-6 text-[#4a0404]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2">
              {t("contactPage.email")}
            </h3>
            <a
              href="mailto:enquiry@paymooladevasthanam.com"
              className="text-gray-600 text-sm hover:text-[#4a0404] transition-colors duration-500 break-all"
            >
              enquiry@paymooladevasthanam.com
            </a>
          </div>

          {/* Address */}
          <div className="group bg-white rounded-2xl p-8 text-center transition-all duration-[2000ms] hover:shadow-[0_0_40px_-10px_rgba(245,195,0,0.15)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#4a0404]/5 flex items-center justify-center mb-5 group-hover:bg-[#4a0404]/8 transition-colors duration-[2000ms]">
              <svg className="w-6 h-6 text-[#4a0404]/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2">
              {t("contactPage.address")}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Paymoola Sree Puliyambilli Vishnumaya Bhadrakaali Devasthanam, Bavali P.O, Karttikkulam, Mananthavadi, Wayanad, Kerala, India
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
