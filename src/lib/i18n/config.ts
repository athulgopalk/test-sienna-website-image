import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { fallbackLng, defaultNS } from "./settings";

import en from "./locales/en.json";
import hi from "./locales/hi.json";
import it from "./locales/it.json";
import kn from "./locales/kn.json";
import ml from "./locales/ml.json";
import ta from "./locales/ta.json";
import te from "./locales/te.json";

// Initialize with fallback language to avoid SSR hydration mismatch.
// Language detection is deferred to I18nProvider after mount.
i18n.use(initReactI18next).init({
  resources: {
    en: { [defaultNS]: en },
    hi: { [defaultNS]: hi },
    it: { [defaultNS]: it },
    kn: { [defaultNS]: kn },
    ml: { [defaultNS]: ml },
    ta: { [defaultNS]: ta },
    te: { [defaultNS]: te },
  },
  lng: fallbackLng,
  fallbackLng,
  defaultNS,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
