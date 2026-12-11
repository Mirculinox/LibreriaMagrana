import { describe, it, expect } from 'vitest';
import {
  normalizeOptions,
  evaluateMultipleChoice,
  calculateGamifiedScore,
  calculateWeightedScore,
  formatTimeMMSS,
} from './quiz';

describe('quiz utilities', () => {
  it('normalizes options from array, JSON string, or comma-separated list', () => {
    expect(normalizeOptions([' A ', '', 'B'])).toEqual(['A', 'B']);
    expect(normalizeOptions('["Uno", "Dos"]')).toEqual(['Uno', 'Dos']);
    expect(normalizeOptions('Rojo, Verde, Azul')).toEqual(['Rojo', 'Verde', 'Azul']);
    expect(normalizeOptions(null)).toEqual([]);
  });

  it('evaluates multiple choice by index or by option text', () => {
    const opts = ['Mitocondria', 'Ribosoma', 'Núcleo'];
    expect(evaluateMultipleChoice(0, 0, opts)).toBe(true);
    expect(evaluateMultipleChoice('Mitocondria', 0, opts)).toBe(true);
    expect(evaluateMultipleChoice(0, 'Mitocondria', opts)).toBe(true);
    expect(evaluateMultipleChoice('Ribosoma', 0, opts)).toBe(false);
    expect(evaluateMultipleChoice(null, 0, opts)).toBe(false);
  });

  it('computes gamified score with 70% base + 30% speed bonus', () => {
    expect(calculateGamifiedScore(1, 100, 1)).toBe(100);
    expect(calculateGamifiedScore(1, 100, 0)).toBe(70);
    expect(calculateGamifiedScore(0.5, 100, 0.5)).toBe(42.5);
  });

  it('computes weighted score over 10 across valid parts', () => {
    expect(
      calculateWeightedScore([
        { earned: 8, max: 10, weight: 70 },
        { earned: 10, max: 10, weight: 30 },
      ])
    ).toBe(8.6);
    expect(calculateWeightedScore([{ earned: 5, max: 0, weight: 100 }])).toBe(0);
  });

  it('formats seconds as MM:SS safely', () => {
    expect(formatTimeMMSS(0)).toBe('00:00');
    expect(formatTimeMMSS(65)).toBe('01:05');
    expect(formatTimeMMSS(-10)).toBe('00:00');
  });
});
