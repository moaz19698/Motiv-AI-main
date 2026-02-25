import i18n, { type TOptions } from "i18next";
import { initReactI18next, I18nextProvider, useTranslation as useI18nextTranslation } from "react-i18next";
import { createElement, useCallback, useEffect, type ReactNode } from "react";

import enCommon from "@/locales/en/common.json";
import arCommon from "@/locales/ar/common.json";

export type Language = "en" | "ar";

export const LANGUAGES: Record<Language, { name: string; nativeName: string; dir: "ltr" | "rtl"; flag: string }> = {
  en: { name: "English", nativeName: "English", dir: "ltr", flag: "🇺🇸" },
  ar: { name: "Arabic", nativeName: "العربية", dir: "rtl", flag: "🇸🇦" },
};

export const STORAGE_KEY_LANGUAGE = "motivai_language";

export const getLanguageFromStorage = (): Language => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_LANGUAGE);
    if (stored === "en" || stored === "ar") return stored;
  } catch {
    // ignore
  }
  return "ar";
};

const applyDocumentDirection = (lang: Language) => {
  const dir = LANGUAGES[lang].dir;
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;

  if (dir === "rtl") {
    document.body.classList.add("rtl");
    document.body.classList.remove("ltr");
  } else {
    document.body.classList.add("ltr");
    document.body.classList.remove("rtl");
  }
};

const initialLanguage: Language = getLanguageFromStorage();

// Initialize i18next once
if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources: {
        en: { common: enCommon },
        ar: { common: arCommon },
      },
      lng: initialLanguage,
      fallbackLng: "en",
      defaultNS: "common",
      ns: ["common"],
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    })
    .catch(() => {
      // ignore init errors
    });

  // Apply initial direction ASAP
  if (typeof document !== "undefined") {
    applyDocumentDirection(initialLanguage);
  }
}

i18n.on("languageChanged", (lng) => {
  const lang = lng === "en" ? "en" : "ar";
  try {
    localStorage.setItem(STORAGE_KEY_LANGUAGE, lang);
  } catch {
    // ignore
  }
  if (typeof document !== "undefined") {
    applyDocumentDirection(lang);
  }
});

export const tFromStorage = (key: string, params?: Record<string, string | number>): string => {
  const lang = getLanguageFromStorage();
  const fixedT = i18n.getFixedT(lang, "common");
  return fixedT(key, params as unknown as TOptions) as string;
};

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export const LanguageProvider = ({ children, defaultLanguage = "ar" }: LanguageProviderProps) => {
  // Ensure a deterministic initial language when app mounts
  useEffect(() => {
    const stored = getLanguageFromStorage();
    const lang = stored ?? defaultLanguage;
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang).catch(() => undefined);
    } else {
      applyDocumentDirection(lang);
    }
  }, [defaultLanguage]);

  return createElement(I18nextProvider, { i18n }, children);
};

export const useLanguage = () => {
  const { t, i18n: i18nFromHook } = useI18nextTranslation();

  const language = (i18nFromHook.language === "en" ? "en" : "ar") as Language;
  const dir = LANGUAGES[language].dir;
  const isRTL = dir === "rtl";

  const setLanguage = useCallback((lang: Language) => {
    i18nFromHook.changeLanguage(lang).catch(() => undefined);
  }, [i18nFromHook]);

  return {
    language,
    setLanguage,
    t: (key: string, params?: Record<string, string | number>) => t(key, params as unknown as TOptions) as string,
    dir,
    isRTL,
    languages: LANGUAGES,
  };
};

export const useTranslation = () => {
  const { t, i18n: i18nFromHook } = useI18nextTranslation();
  const language = (i18nFromHook.language === "en" ? "en" : "ar") as Language;
  const dir = LANGUAGES[language].dir;
  const isRTL = dir === "rtl";
  return { t: (key: string, params?: Record<string, string | number>) => t(key, params as unknown as TOptions) as string, language, dir, isRTL };
};
