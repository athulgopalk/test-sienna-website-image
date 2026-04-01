"use client";

import { useTranslation } from "react-i18next";
import { useReveal } from "@/lib/hooks/useReveal";
import Container from "@/components/common/Container";

export default function ContactMap() {
  const { t } = useTranslation();
  const ref = useReveal();

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden" ref={ref}>
      <Container className="relative z-10">
        <div className="reveal text-center mb-12">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#F5C300] mb-3">
            {t("contactPage.mapPreTitle")}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            {t("contactPage.mapTitle")}
          </h2>
          <div className="temple-divider mt-5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5C300]" />
          </div>
        </div>

        <div className="reveal max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
            {/* Decorative top accent */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-[#F5C300]/40 to-transparent" />

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3706.5224916278707!2d76.108764!3d11.8483024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5e73391e9637f%3A0x4b7184a496f9f451!2sPaymoola%20Devasthanam!5e1!3m2!1sen!2sin!4v1773688036965!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Paymoola Devasthanam Location"
              className="w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
