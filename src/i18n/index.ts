export * from './types';
export { COMMON_MESSAGES } from './commonMessages';
export {
  normalizeLocale,
  detectInitialLocale,
  interpolateMessage,
  resolveMessage,
  appendLangToUrl,
  formatLocalizedDate,
} from './i18nCore';
export {
  MagranaI18nProvider,
  useMagranaI18n,
  type MagranaI18nContextValue,
  type MagranaI18nProviderProps,
} from './MagranaI18nProvider';
export { LanguageSelector, type LanguageSelectorProps } from './LanguageSelector';
export {
  CURRICULAR_GLOSSARY,
  getCurricularGlossary,
  checkLocaleDictionaries,
  type CurricularGlossary,
  type DictionaryCheckIssue,
} from './curricularGlossary';
