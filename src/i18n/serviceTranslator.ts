import { en, ar, fr } from './translations';

export type Language = 'en' | 'ar' | 'fr';

const STORAGE_KEY = 'motivai_language';

const translations: Record<Language, any> = {
  en,
  ar,
  fr,
};

const getNestedValue = (obj: any, path: string): string => {
  const keys = path.split('.');
  let result = obj;

  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key];
    } else {
      return path;
    }
  }

  return typeof result === 'string' ? result : path;
};

export const getLanguageFromStorage = (): Language => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ar' || stored === 'fr') {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  return 'ar';
};

export const tFromStorage = (key: string, params?: Record<string, string | number>): string => {
  const language = getLanguageFromStorage();
  let translation = getNestedValue(translations[language], key);

  if (translation === key && language !== 'en') {
    translation = getNestedValue(translations.en, key);
  }

  if (params && typeof translation === 'string') {
    Object.entries(params).forEach(([param, value]) => {
      translation = translation.replace(new RegExp(`{{${param}}}`, 'g'), String(value));
    });
  }

  return translation;
};
