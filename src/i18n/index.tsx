import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { enDictionary } from './en';
import { frDictionary } from './fr';
import type { SupportedLocale, TranslationDictionary } from './types';

export const ENABLED_LOCALES: SupportedLocale[] = ['fr'];

interface I18nContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  t: TranslationDictionary;
  enabledLocales: SupportedLocale[];
}

const DICTIONARIES: Record<SupportedLocale, TranslationDictionary> = {
  fr: frDictionary,
  en: enDictionary,
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>('fr');

  const setLocale = (next: SupportedLocale) => {
    if (ENABLED_LOCALES.includes(next)) {
      setLocaleState(next);
    }
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      enabledLocales: ENABLED_LOCALES,
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside <I18nProvider>');
  }
  return ctx;
}
