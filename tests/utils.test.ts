import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getErrorMessage, safeAsync } from '../src/utils/errorHandling.ts';
import { isYouTubeUrl, getYouTubeEmbedUrl } from '../src/utils/media.ts';
import { decodeJwtPayload } from '../src/utils/lti.ts';
import {
  normalizeOptions,
  evaluateMultipleChoice,
  calculateGamifiedScore,
  calculateWeightedScore,
  formatTimeMMSS,
} from '../src/utils/quiz.ts';

describe('@magrana/ui shared utils', () => {
  it('extracts error messages and wraps async operations safely', async () => {
    assert.equal(getErrorMessage(new Error('Fallo de red')), 'Fallo de red');
    assert.equal(getErrorMessage({ error_description: 'Token expirado' }), 'Token expirado');

    const ok = await safeAsync(async () => 42);
    assert.deepEqual(ok, { ok: true, data: 42 });

    let captured = '';
    const err = await safeAsync(
      async () => {
        throw new Error('Boom');
      },
      { onError: (m) => (captured = m) }
    );
    assert.equal(err.ok, false);
    assert.equal(captured, 'Boom');
  });

  it('normalizes YouTube URLs with start and end params', () => {
    assert.equal(isYouTubeUrl('https://youtu.be/dQw4w9WgXcQ'), true);
    assert.equal(isYouTubeUrl('https://vimeo.com/123'), false);
    assert.equal(
      getYouTubeEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10', 15, 60),
      'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&start=15&end=60'
    );
  });

  it('decodes JWT payloads safely', () => {
    const payload = Buffer.from(JSON.stringify({ email: 'profe@magrana.es', role: 'teacher' })).toString('base64url');
    const token = `eyJhbGciOiJIUzI1NiJ9.${payload}.sig`;
    assert.deepEqual(decodeJwtPayload(token), { email: 'profe@magrana.es', role: 'teacher' });
    assert.equal(decodeJwtPayload('not-a-jwt'), null);
  });

  it('normalizes quiz options, evaluates answers and computes scores', () => {
    assert.deepEqual(normalizeOptions('["A", "B", "C"]'), ['A', 'B', 'C']);
    assert.deepEqual(normalizeOptions('Uno, Dos, Tres'), ['Uno', 'Dos', 'Tres']);

    assert.equal(evaluateMultipleChoice('B', 1, ['A', 'B', 'C']), true);
    assert.equal(evaluateMultipleChoice(1, 'B', ['A', 'B', 'C']), true);
    assert.equal(evaluateMultipleChoice('A', 1, ['A', 'B', 'C']), false);

    assert.equal(calculateGamifiedScore(1, 100, 1), 100);
    assert.equal(calculateGamifiedScore(1, 100, 0), 70);
    assert.equal(
      calculateWeightedScore([
        { earned: 8, max: 10, weight: 50 },
        { earned: 10, max: 10, weight: 50 },
      ]),
      9
    );
    assert.equal(formatTimeMMSS(125), '02:05');
  });
});
