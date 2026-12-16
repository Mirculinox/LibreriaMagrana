'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { COMMON_MESSAGES } from './commonMessages';
import { appendLangToUrl, detectInitialLocale, formatLocalizedDate, normalizeLocale, resolveMessage } from './i18nCore';
import {
  LOCALE_META,
  MAGRANA_LOCALE_STORAGE_KEY,
  type LocaleDictionaries,
  type MagranaLocale,
} from './types';

export interface MagranaI18nContextValue {
  locale: MagranaLocale;
  setLocale: (next: MagranaLocale) => void;
  t: (key: string, params?: Record<string, string | number>, fallbackText?: string) => string;
  formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions) => string;
  withLang: (url: string) => string;
}

const defaultT = (key: string, params?: Record<string, string | number>, fallbackText?: string) =>
  resolveMessage('es', key, [COMMON_MESSAGES], params, fallbackText);

const MagranaI18nContext = createContext<MagranaI18nContextValue>({
  locale: 'es',
  setLocale: () => {},
  t: defaultT,
  formatDate: (date, options) => formatLocalizedDate(date, 'es', options),
  withLang: (url) => appendLangToUrl(url, 'es'),
});

export interface MagranaI18nProviderProps {
  children: React.ReactNode;
  /** Diccionario específico de la aplicación (se combina con el diccionario común) */
  appMessages?: LocaleDictionaries;
  /** Idioma guardado en el perfil del usuario (p. ej. user.user_metadata.locale) */
  userLocale?: string | null;
  /** Idioma inicial forzado (útil en SSR o tests) */
  initialLocale?: MagranaLocale;
  /** Callback al cambiar el idioma (p. ej. para persistir en Supabase Auth) */
  onLocaleChange?: (locale: MagranaLocale) => void;
}

export const MagranaI18nProvider: React.FC<MagranaI18nProviderProps> = ({
  children,
  appMessages,
  userLocale,
  initialLocale,
  onLocaleChange,
}) => {
  const [locale, setLocaleState] = useState<MagranaLocale>(() => initialLocale || 'es');
  const localeRef = useRef<MagranaLocale>(locale);
  localeRef.current = locale;

  // Hidratar idioma en cliente sin causar mismatch SSR en Next.js
  useEffect(() => {
    if (initialLocale) return;
    const detected = detectInitialLocale({ userLocale });
    localeRef.current = detected;
    setLocaleState(detected);
    try {
      window.localStorage.setItem(MAGRANA_LOCALE_STORAGE_KEY, detected);
    } catch {
      // ignore storage errors
    }
  }, [initialLocale, userLocale]);

  // Actualizar atributo lang del documento HTML
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = LOCALE_META[locale]?.bcp47 || 'es-ES';
    }
  }, [locale]);

  // Sincronizar cambios entre pestañas abiertas
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (e: StorageEvent) => {
      if (e.key !== MAGRANA_LOCALE_STORAGE_KEY) return;
      const next = normalizeLocale(e.newValue);
      if (next && next !== localeRef.current) {
        localeRef.current = next;
        setLocaleState(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLocale = useCallback(
    (next: MagranaLocale) => {
      // Evitar re-emisiones y bucles infinitos de postMessage cuando el idioma ya coincide
      if (next === localeRef.current) return;
      localeRef.current = next;
      setLocaleState(next);
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(MAGRANA_LOCALE_STORAGE_KEY, next);
        }
      } catch {
        // ignore storage errors
      }
      onLocaleChange?.(next);
    },
    [onLocaleChange]
  );

  const dicts = useMemo<LocaleDictionaries[]>(
    () => (appMessages ? [COMMON_MESSAGES, appMessages] : [COMMON_MESSAGES]),
    [appMessages]
  );

  const t = useCallback(
    (key: string, params?: Record<string, string | number>, fallbackText?: string) =>
      resolveMessage(locale, key, dicts, params, fallbackText),
    [locale, dicts]
  );

  const formatDate = useCallback(
    (date: Date | string | number, options?: Intl.DateTimeFormatOptions) =>
      formatLocalizedDate(date, locale, options),
    [locale]
  );

  const withLang = useCallback((url: string) => appendLangToUrl(url, locale), [locale]);

  const value = useMemo<MagranaI18nContextValue>(
    () => ({ locale, setLocale, t, formatDate, withLang }),
    [locale, setLocale, t, formatDate, withLang]
  );

  return <MagranaI18nContext.Provider value={value}>{children}</MagranaI18nContext.Provider>;
};

export function useMagranaI18n(): MagranaI18nContextValue {
  return useContext(MagranaI18nContext);
}
