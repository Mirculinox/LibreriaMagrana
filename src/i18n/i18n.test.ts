import { describe, it, expect } from 'vitest';
import {
  COMMON_MESSAGES,
  CURRICULAR_GLOSSARY,
  SUPPORTED_LOCALES,
  appendLangToUrl,
  checkLocaleDictionaries,
  detectInitialLocale,
  getCurricularGlossary,
  normalizeLocale,
  resolveMessage,
} from './index';

describe('@magrana/ui i18n', () => {
  it('normalizes regional language codes to supported Magrana locales', () => {
    expect(normalizeLocale('es-ES')).toBe('es');
    expect(normalizeLocale('ca-ES')).toBe('ca');
    expect(normalizeLocale('ca-ES-valencia')).toBe('va');
    expect(normalizeLocale('va')).toBe('va');
    expect(normalizeLocale('gl_ES')).toBe('gl');
    expect(normalizeLocale('eu-ES')).toBe('eu');
    expect(normalizeLocale('fr-FR')).toBeNull();
  });

  it('detects locale by priority: URL > storage > userLocale > navigator > es', () => {
    const fakeStorage = {
      getItem: () => 'gl',
    };
    expect(
      detectInitialLocale({ urlSearch: '?lang=ca', storage: fakeStorage, userLocale: 'eu', navigatorLang: 'es-ES' })
    ).toBe('ca');
    expect(
      detectInitialLocale({ urlSearch: '', storage: fakeStorage, userLocale: 'eu', navigatorLang: 'es-ES' })
    ).toBe('gl');
    expect(
      detectInitialLocale({ urlSearch: '', storage: { getItem: () => null }, userLocale: 'eu', navigatorLang: 'es-ES' })
    ).toBe('eu');
    expect(
      detectInitialLocale({ urlSearch: '', storage: { getItem: () => null }, userLocale: null, navigatorLang: 'ca-ES' })
    ).toBe('ca');
  });

  it('resolves va -> ca -> es inheritance and interpolates parameters', () => {
    const appDict = {
      es: { 'demo.hi': 'Hola {{name}}', 'demo.onlyEs': 'Solo ES' },
      ca: { 'demo.hi': 'Hola {{name}} (CA)', 'demo.onlyCa': 'Només CA' },
      va: { 'demo.hi': 'Hola {{name}} (VA)' },
    };
    // va override
    expect(resolveMessage('va', 'demo.hi', [COMMON_MESSAGES, appDict], { name: 'Lucía' })).toBe('Hola Lucía (VA)');
    // va inherits from ca when not overridden in va
    expect(resolveMessage('va', 'demo.onlyCa', [COMMON_MESSAGES, appDict])).toBe('Només CA');
    expect(resolveMessage('va', 'common.logout', [COMMON_MESSAGES, appDict])).toBe('Tancar sessió');
    // fallback to es
    expect(resolveMessage('eu', 'demo.onlyEs', [COMMON_MESSAGES, appDict])).toBe('Solo ES');
  });

  it('has complete common translations for es, ca, gl, and eu', () => {
    const esKeys = Object.keys(COMMON_MESSAGES.es || {});
    expect(esKeys.length).toBeGreaterThan(60);
    for (const loc of ['ca', 'gl', 'eu'] as const) {
      const missing = esKeys.filter((k) => !COMMON_MESSAGES[loc]?.[k]);
      expect(missing).toEqual([]);
    }
    expect(SUPPORTED_LOCALES).toEqual(['es', 'ca', 'va', 'gl', 'eu']);
  });

  it('appends ?lang= cleanly to relative and absolute URLs', () => {
    expect(appendLangToUrl('https://magrana-control.vercel.app', 'ca')).toBe(
      'https://magrana-control.vercel.app/?lang=ca'
    );
    expect(appendLangToUrl('https://magrana-colab.vercel.app/join?pin=123456', 'eu')).toBe(
      'https://magrana-colab.vercel.app/join?pin=123456&lang=eu'
    );
    expect(appendLangToUrl('/login', 'va')).toBe('/login?lang=va');
  });

  it('exposes complete official curricular glossary in all 5 languages', () => {
    const esKeys = Object.keys(CURRICULAR_GLOSSARY.es) as Array<keyof typeof CURRICULAR_GLOSSARY.es>;
    for (const loc of SUPPORTED_LOCALES) {
      const g = getCurricularGlossary(loc);
      for (const k of esKeys) {
        expect(g[k].trim().length).toBeGreaterThan(0);
      }
    }
    expect(getCurricularGlossary('ca').learningOutcome).toBe("Resultat d'Aprenentatge");
    expect(getCurricularGlossary('va').failed).toBe('Suspés');
    expect(getCurricularGlossary('gl').evaluationCriterion).toBe('Criterio de Avaliación');
    expect(getCurricularGlossary('eu').learningOutcome).toBe('Ikaskuntza-emaitza');
  });

  it('checkLocaleDictionaries validates COMMON_MESSAGES cleanly and flags missing keys', () => {
    expect(checkLocaleDictionaries(COMMON_MESSAGES)).toEqual([]);
    const issues = checkLocaleDictionaries({
      es: { hello: 'Hola', bye: 'Adiós' },
      ca: { hello: 'Hola' },
      va: { unknownKey: 'X' },
      gl: { hello: 'Ola', bye: '' },
      eu: { hello: 'Kaixo', bye: 'Agur' },
    });
    expect(issues).toEqual([
      { locale: 'ca', key: 'bye', reason: 'missing' },
      { locale: 'gl', key: 'bye', reason: 'empty' },
      { locale: 'va', key: 'unknownKey', reason: 'unknown_override' },
    ]);
  });
});
