import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { dictionaries, locales } from '@/lib/i18n-dictionaries';

const I18nContext = createContext(null);

function interpolate(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    if (params[key] === undefined || params[key] === null) {
      return `{${key}}`;
    }
    return String(params[key]);
  });
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState('pl');

  const setLocale = useCallback((nextLocale) => {
    if (!locales.includes(nextLocale)) {
      return;
    }
    setLocaleState(nextLocale);
  }, []);

  const t = useCallback(
    (key, params) => {
      const current = dictionaries[locale] || {};
      const fallback = dictionaries.pl || {};
      const template = current[key] || fallback[key] || key;
      return interpolate(template, params);
    },
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t
    }),
    [locale, setLocale, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}
