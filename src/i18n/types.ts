export type MagranaLocale = 'es' | 'ca' | 'va' | 'gl' | 'eu';

export interface MagranaLocaleMeta {
  code: MagranaLocale;
  label: string;
  shortLabel: string;
  bcp47: string;
}

export const SUPPORTED_LOCALES: MagranaLocale[] = ['es', 'ca', 'va', 'gl', 'eu'];

export const LOCALE_META: Record<MagranaLocale, MagranaLocaleMeta> = {
  es: { code: 'es', label: 'Castellano', shortLabel: 'ES', bcp47: 'es-ES' },
  ca: { code: 'ca', label: 'Català', shortLabel: 'CA', bcp47: 'ca-ES' },
  va: { code: 'va', label: 'Valencià', shortLabel: 'VA', bcp47: 'ca-ES-valencia' },
  gl: { code: 'gl', label: 'Galego', shortLabel: 'GL', bcp47: 'gl-ES' },
  eu: { code: 'eu', label: 'Euskara', shortLabel: 'EU', bcp47: 'eu-ES' },
};

export type TranslationDictionary = Record<string, string>;
export type LocaleDictionaries = Partial<Record<MagranaLocale, TranslationDictionary>>;

export const MAGRANA_LOCALE_STORAGE_KEY = 'magrana_locale';
