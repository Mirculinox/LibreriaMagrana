/**
 * Tipos y lógica pura compartida de preguntas interactivas y visuales
 * (Relacionar, Rellenar huecos, Mapa de calor, Arrastrar sobre imagen, Pin y escribe, Dibujar sobre imagen).
 * Fuente única de verdad para Actimagen y Magrana Exámenes.
 */

export interface MatchingPair {
  left: string;
  right: string;
}

export interface HeatmapZone {
  x: number; // 0..100 %
  y: number; // 0..100 %
  radius: number; // 3..35 %
}

export interface DragDropPin {
  id: string;
  x: number; // 0..100 %
  y: number; // 0..100 %
  label: string;
  definition?: string;
}

export interface DrawingStroke {
  color: string;
  width: number;
  points: [number, number][]; // [[xPct, yPct], ...] in 0..100
}

export function normalizeCompareText(val: string): string {
  return String(val || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export function parseFillBlanksTemplate(template: string): {
  parts: string[];
  answers: string[];
} {
  const text = String(template || '');
  const regex = /\{\{([^}]+)\}\}/g;
  const parts: string[] = [];
  const answers: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    parts.push(text.slice(lastIndex, match.index));
    answers.push(match[1].trim());
    lastIndex = regex.lastIndex;
  }
  parts.push(text.slice(lastIndex));

  return { parts, answers };
}

export function isBlankAnswerCorrect(studentVal: string, expectedSpec: string): boolean {
  const cleanStudent = normalizeCompareText(studentVal);
  if (!cleanStudent) return false;
  const accepted = String(expectedSpec || '')
    .split('|')
    .map(normalizeCompareText)
    .filter(Boolean);
  return accepted.includes(cleanStudent);
}

export function formatFillBlanksForDisplay(template: string): string {
  return String(template || '').replace(/\{\{([^}]+)\}\}/g, ' ________ ');
}

export function isPointInHeatmapZones(
  x: number,
  y: number,
  zones: HeatmapZone[]
): boolean {
  if (!Array.isArray(zones) || zones.length === 0) return false;
  if (Number.isNaN(x) || Number.isNaN(y)) return false;
  return zones.some(
    (z) => Math.hypot(x - Number(z.x), y - Number(z.y)) <= Number(z.radius || 10)
  );
}

export function evaluateMatchingAnswer(
  pairs: MatchingPair[],
  studentAnswer: Record<string, string> | null | undefined
): { earned: number; max: number; ratio: number; isCorrect: boolean } {
  if (!Array.isArray(pairs) || pairs.length === 0) {
    return { earned: 0, max: 1, ratio: 0, isCorrect: false };
  }
  const map = studentAnswer && typeof studentAnswer === 'object' ? studentAnswer : {};
  let correct = 0;
  pairs.forEach((pair, idx) => {
    const chosen = map[String(idx)] ?? (map as Record<number, string>)[idx];
    if (
      typeof chosen === 'string' &&
      normalizeCompareText(chosen) === normalizeCompareText(pair.right)
    ) {
      correct++;
    }
  });
  return {
    earned: correct,
    max: pairs.length,
    ratio: correct / pairs.length,
    isCorrect: correct === pairs.length,
  };
}

export function evaluateFillBlanksAnswer(
  expectedList: string[],
  studentAnswer: unknown
): { earned: number; max: number; ratio: number; isCorrect: boolean } {
  if (!Array.isArray(expectedList) || expectedList.length === 0) {
    return { earned: 0, max: 1, ratio: 0, isCorrect: false };
  }
  const arr: string[] = Array.isArray(studentAnswer)
    ? studentAnswer.map((v) => String(v || ''))
    : studentAnswer && typeof studentAnswer === 'object'
    ? expectedList.map((_, i) =>
        String(
          (studentAnswer as Record<string, unknown>)[i] ??
            (studentAnswer as Record<string, unknown>)[String(i)] ??
            ''
        )
      )
    : [];

  let correct = 0;
  expectedList.forEach((exp, idx) => {
    if (isBlankAnswerCorrect(arr[idx] || '', exp)) {
      correct++;
    }
  });
  return {
    earned: correct,
    max: expectedList.length,
    ratio: correct / expectedList.length,
    isCorrect: correct === expectedList.length,
  };
}

export function evaluateDragDropPinsAnswer(
  pins: DragDropPin[],
  studentAnswer: {
    placements?: Record<string, string>;
    definitions?: Record<string, string>;
  } | null | undefined
): { earned: number; max: number; ratio: number; isCorrect: boolean } {
  if (!Array.isArray(pins) || pins.length === 0) {
    return { earned: 0, max: 1, ratio: 0, isCorrect: false };
  }
  const hasDefs = pins.some((p) => String(p.definition || '').trim().length > 0);
  const placements = studentAnswer?.placements || {};
  const defs = studentAnswer?.definitions || {};

  let earned = 0;
  const max = pins.length * (hasDefs ? 2 : 1);
  pins.forEach((pin) => {
    if (String(placements[pin.id] || '') === String(pin.id)) {
      earned++;
    }
    if (hasDefs) {
      const expectedDef = normalizeCompareText(pin.definition || '');
      const chosenDef = normalizeCompareText(defs[pin.id] || '');
      if (expectedDef && chosenDef === expectedDef) {
        earned++;
      }
    }
  });
  return {
    earned,
    max,
    ratio: max > 0 ? earned / max : 0,
    isCorrect: earned === max,
  };
}
