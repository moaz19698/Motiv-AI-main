import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { en, ar, fr, TranslationKeys } from './translations';

// Supported languages
export type Language = 'en' | 'ar' | 'fr';

// Language metadata
export const LANGUAGES: Record<Language, { name: string; nativeName: string; dir: 'ltr' | 'rtl'; flag: string }> = {
  en: { name: 'English', nativeName: 'English', dir: 'ltr', flag: '🇺🇸' },
  ar: { name: 'Arabic', nativeName: 'العربية', dir: 'rtl', flag: '🇸🇦' },
  fr: { name: 'French', nativeName: 'Français', dir: 'ltr', flag: '🇫🇷' },
};

// Translation maps
const translations: Record<Language, TranslationKeys> = {
  en,
  ar,
  fr,
};

// Storage key
const STORAGE_KEY = 'motivai_language';

// Get nested value from object using dot notation
const getNestedValue = (obj: any, path: string): string => {
  const keys = path.split('.');
  let result = obj;
  
  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key];
    } else {
      return path; // Return the path if not found (fallback)
    }
  }
  
  return typeof result === 'string' ? result : path;
};

// Context type
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  languages: typeof LANGUAGES;
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Provider component
interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ 
  children, 
  defaultLanguage = 'ar' 
}) => {
  // Initialize language from storage or default
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && stored in LANGUAGES) {
        return stored as Language;
      }
    } catch {
      // Ignore localStorage errors
    }
    return defaultLanguage;
  });

  // Get current direction
  const dir = LANGUAGES[language].dir;
  const isRTL = dir === 'rtl';

  // Update document direction and language
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    
    // Update body classes for RTL styling
    if (isRTL) {
      document.body.classList.add('rtl');
      document.body.classList.remove('ltr');
    } else {
      document.body.classList.add('ltr');
      document.body.classList.remove('rtl');
    }
  }, [language, dir, isRTL]);

  // Set language with persistence
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  // Translation function
  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    let translation = getNestedValue(translations[language], key);
    
    // Fallback to English if translation not found
    if (translation === key && language !== 'en') {
      translation = getNestedValue(translations.en, key);
    }
    
    // Replace parameters
    if (params && typeof translation === 'string') {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(new RegExp(`{{${param}}}`, 'g'), String(value));
      });
    }
    
    return translation;
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    dir,
    isRTL,
    languages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Shorthand hook for translations only
export const useTranslation = () => {
  const { t, language, dir, isRTL } = useLanguage();
  return { t, language, dir, isRTL };
};

export default LanguageProvider;
