/**
 * Utilidades puras compartidas por todo el ecosistema Magrana Edu
 * (normalización de texto, códigos de sala/PIN, fechas cortas ES, portapapeles y barajado determinista).
 */

const JOIN_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Elimina diacríticos/tildes preservando el resto del texto. */
export function stripAccents(text: string): string {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Normaliza texto para búsquedas y comparaciones insensibles a tildes/mayúsculas/espacios extra. */
export function normalizeSearchText(text?: string | null): string {
  return stripAccents(String(text || ''))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Genera un código alfanumérico corto (por defecto 6 caracteres) sin caracteres ambiguos (0/O/1/I). */
export function generateJoinCode(length = 6): string {
  const safeLen = Math.max(4, Math.min(12, Math.floor(length)));
  let code = '';
  for (let i = 0; i < safeLen; i++) {
    code += JOIN_CODE_ALPHABET[Math.floor(Math.random() * JOIN_CODE_ALPHABET.length)];
  }
  return code;
}

/** Formatea una fecha ISO YYYY-MM-DD a DD/MM/YYYY. */
export function formatShortEsDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const parts = String(iso).slice(0, 10).split('-');
  if (parts.length !== 3) return String(iso);
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

/** Copia texto al portapapeles con fallback seguro para navegadores/iframes restringidos. */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

/** Barajado Fisher-Yates determinista con semilla string (ideal para opciones que no deben moverse al re-renderizar). */
export function deterministicShuffle<T>(items: readonly T[], seedStr: string): T[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
