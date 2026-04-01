"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "./config";
import { fallbackLng } from "./settings";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Detect saved language after hydration to avoid SSR mismatch
    const saved = localStorage.getItem("i18nextLng");
    if (saved && saved !== i18n.language) {
      i18n.changeLanguage(saved);
    } else if (!saved) {
      // Detect from browser and cache it
      const browserLang = navigator.language.split("-")[0];
      const supported = Object.keys(i18n.options.resources || {});
      if (supported.includes(browserLang)) {
        i18n.changeLanguage(browserLang);
        localStorage.setItem("i18nextLng", browserLang);
      }
    }
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
