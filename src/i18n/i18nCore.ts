import {
  LOCALE_META,
  MAGRANA_LOCALE_STORAGE_KEY,
  type LocaleDictionaries,
  type MagranaLocale,
} from './types';

export function normalizeLocale(raw?: string | null): MagranaLocale | null {
  if (!raw) return null;
  const clean = String(raw).trim().toLowerCase().replace(/_/g, '-');
  if (!clean) return null;
  if (clean === 'va' || clean === 'val' || clean.includes('valencia')) return 'va';
  if (clean === 'ca' || clean.startsWith('ca-')) return 'ca';
  if (clean === 'gl' || clean.startsWith('gl-')) return 'gl';
  if (clean === 'eu' || clean.startsWith('eu-')) return 'eu';
  if (clean === 'es' || clean.startsWith('es-')) return 'es';
  return null;
}

export function detectInitialLocale(options?: {
  urlSearch?: string;
  storage?: Pick<Storage, 'getItem'> | null;
  userLocale?: string | null;
  navigatorLang?: string | null;
}): MagranaLocale {
  // 1. Parámetro explícito ?lang= en la URL (propagación SSO entre apps)
  const search =
    options?.urlSearch !== undefined
      ? options.urlSearch
      : typeof window !== 'undefined'
      ? window.location.search
      : '';
  if (search) {
    try {
      const sp = new URLSearchParams(search);
      const fromUrl = normalizeLocale(sp.get('lang'));
      if (fromUrl) return fromUrl;
    } catch {
      // ignore malformed URLSearchParams
    }
  }

  // 2. Preferencia guardada en el navegador
  const storage =
    options?.storage !== undefined
      ? options.storage
      : typeof window !== 'undefined'
      ? window.localStorage
      : null;
  if (storage) {
    try {
      const fromStorage = normalizeLocale(storage.getItem(MAGRANA_LOCALE_STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // ignore storage errors
    }
  }

  // 3. Preferencia del perfil de usuario (user_metadata.locale de Supabase)
  const fromUser = normalizeLocale(options?.userLocale);
  if (fromUser) return fromUser;

  // 4. Idioma del navegador si es uno de los idiomas vehiculares de España
  const navLang =
    options?.navigatorLang !== undefined
      ? options.navigatorLang
      : typeof navigator !== 'undefined'
      ? navigator.language
      : null;
  const fromNav = normalizeLocale(navLang);
  if (fromNav) return fromNav;

  return 'es';
}

export function interpolateMessage(
  template: string,
  params?: Record<string, string | number>
): string {
  if (!params) return template;
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
    const val = params[key];
    return val !== undefined && val !== null ? String(val) : '';
  });
}

export function resolveMessage(
  locale: MagranaLocale,
  key: string,
  dicts: LocaleDictionaries[],
  params?: Record<string, string | number>,
  fallbackText?: string
): string {
  // Cadena de resolución: va -> ca -> es; resto: locale -> es
  const chain: MagranaLocale[] =
    locale === 'va' ? ['va', 'ca', 'es'] : locale === 'es' ? ['es'] : [locale, 'es'];

  for (const lang of chain) {
    // Buscar primero en los diccionarios específicos de la app (últimos en la lista) y luego en common
    for (let i = dicts.length - 1; i >= 0; i--) {
      const val = dicts[i]?.[lang]?.[key];
      if (val !== undefined) {
        return interpolateMessage(val, params);
      }
    }
  }

  return interpolateMessage(fallbackText ?? key, params);
}

export function appendLangToUrl(url: string, locale: MagranaLocale): string {
  if (!url || !url.trim()) return url;
  try {
    const isAbsolute = /^https?:\/\//i.test(url);
    const parsed = new URL(url, 'https://magranaedu.com');
    parsed.searchParams.set('lang', locale);
    if (isAbsolute) return parsed.toString();
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}lang=${encodeURIComponent(locale)}`;
  }
}

export function formatLocalizedDate(
  date: Date | string | number,
  locale: MagranaLocale,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return String(date);
  const bcp47 = LOCALE_META[locale]?.bcp47 || 'es-ES';
  try {
    return new Intl.DateTimeFormat(bcp47, options).format(d);
  } catch {
    return new Intl.DateTimeFormat(locale === 'va' ? 'ca-ES' : 'es-ES', options).format(d);
  }
}
