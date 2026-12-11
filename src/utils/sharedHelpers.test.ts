import { describe, it, expect } from 'vitest';
import {
  stripAccents,
  normalizeSearchText,
  generateJoinCode,
  formatShortEsDate,
  deterministicShuffle,
} from './sharedHelpers';

describe('sharedHelpers', () => {
  it('strips accents and normalizes search text', () => {
    expect(stripAccents('Evaluación 1º Trimestre')).toBe('Evaluacion 1º Trimestre');
    expect(normalizeSearchText('  Biología   Celular  ')).toBe('biologia celular');
    expect(normalizeSearchText(null)).toBe('');
  });

  it('generates unambiguous uppercase join codes of requested length', () => {
    const code = generateJoinCode(6);
    expect(code).toMatch(/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/);
    expect(generateJoinCode(8)).toHaveLength(8);
  });

  it('formats ISO dates to DD/MM/YYYY', () => {
    expect(formatShortEsDate('2026-12-11')).toBe('11/12/2026');
    expect(formatShortEsDate(null)).toBe('—');
  });

  it('performs deterministic shuffle consistently for the same seed', () => {
    const src = ['Uno', 'Dos', 'Tres', 'Cuatro'];
    expect(deterministicShuffle(src, 'seed-abc')).toEqual(deterministicShuffle(src, 'seed-abc'));
    expect([...deterministicShuffle(src, 'seed-abc')].sort()).toEqual([...src].sort());
  });
});
