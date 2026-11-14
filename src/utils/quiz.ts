/**
 * Normaliza opciones de pregunta tipo test desde array, JSON string o lista separada por comas.
 */
export function normalizeOptions(rawOptions: unknown): string[] {
  if (!rawOptions) return [];
  if (Array.isArray(rawOptions)) {
    return rawOptions.map((o) => String(o ?? '').trim()).filter((o) => o.length > 0);
  }
  if (typeof rawOptions === 'string') {
    const trimmed = rawOptions.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((o) => String(o ?? '').trim()).filter((o) => o.length > 0);
        }
      } catch {
        // Fallback a separación por comas
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }
  return [];
}

/**
 * Evalúa una respuesta de opción múltiple soportando comparación por índice numérico o por texto.
 */
export function evaluateMultipleChoice(
  studentAnswer: string | number | null | undefined,
  correctAnswer: string | number | null | undefined,
  options?: string[]
): boolean {
  if (
    studentAnswer === null ||
    studentAnswer === undefined ||
    correctAnswer === null ||
    correctAnswer === undefined
  ) {
    return false;
  }

  if (studentAnswer === correctAnswer) return true;
  if (String(studentAnswer).trim() === String(correctAnswer).trim()) return true;

  if (options && options.length > 0) {
    if (typeof correctAnswer === 'number' && options[correctAnswer] !== undefined) {
      if (String(options[correctAnswer]).trim() === String(studentAnswer).trim()) return true;
    }
    if (typeof studentAnswer === 'number' && options[studentAnswer] !== undefined) {
      if (String(options[studentAnswer]).trim() === String(correctAnswer).trim()) return true;
    }
    const numericCorrect = Number(correctAnswer);
    const numericStudent = Number(studentAnswer);
    if (!Number.isNaN(numericCorrect) && options[numericCorrect] === studentAnswer) return true;
    if (!Number.isNaN(numericStudent) && options[numericStudent] === correctAnswer) return true;
  }

  return false;
}

/**
 * Calcula puntos gamificados aplicando multiplicador temporal (70% base + 30% por rapidez).
 */
export function calculateGamifiedScore(
  accuracy: number,
  maxPoints: number,
  remainingRatio: number
): number {
  const clampedAccuracy = Math.max(0, Math.min(1, accuracy));
  const clampedRatio = Math.max(0, Math.min(1, remainingRatio));
  const timeMultiplier = 0.7 + 0.3 * clampedRatio;
  return Number((clampedAccuracy * maxPoints * timeMultiplier).toFixed(1));
}

/**
 * Calcula una nota provisional sobre 10 combinando parte automática y parte abierta con pesos configurables.
 */
export function calculateWeightedScore(
  parts: Array<{ earned: number; max: number; weight: number }>
): number {
  const validParts = parts.filter((p) => p.max > 0 && p.weight > 0);
  const totalWeight = validParts.reduce((acc, p) => acc + p.weight, 0);
  if (totalWeight <= 0) return 0;

  const weightedSum = validParts.reduce((acc, p) => {
    const ratio = Math.max(0, Math.min(1, p.earned / p.max));
    return acc + ratio * (p.weight / totalWeight);
  }, 0);

  return Number((weightedSum * 10).toFixed(2));
}

/**
 * Formatea segundos en formato MM:SS.
 */
export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
