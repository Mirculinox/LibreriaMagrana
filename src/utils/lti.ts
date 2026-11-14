export interface LtiUserPayload {
  email?: string;
  name?: string;
  full_name?: string;
  role?: string;
  magic_token?: string;
  activity_id?: string;
  class_id?: string;
  [key: string]: unknown;
}

export interface MagranaIntegrationContext {
  guestName?: string;
  guestSurname?: string;
  magranaStudentId?: string;
  magranaActivityId?: string;
  magranaClassId?: string;
  magranaUid?: string;
  studentEmail?: string;
}

const STORAGE_PREFIX = 'magrana_ctx_';

/**
 * Decodifica el payload de un JWT (por ejemplo tokens LTI 1.3) de forma segura en navegador o Node.
 */
export function decodeJwtPayload<T = Record<string, unknown>>(token: string): T | null {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length < 2) return null;

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);

    if (typeof globalThis.atob === 'function') {
      const binary = globalThis.atob(padded);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const jsonPayload = new TextDecoder().decode(bytes);
      return JSON.parse(jsonPayload) as T;
    }

    return null;
  } catch {
    return null;
  }
}

export function parseLtiUser(token: string): LtiUserPayload | null {
  return decodeJwtPayload<LtiUserPayload>(token);
}

/**
 * Resuelve las variables de contexto de Magrana desde URLSearchParams y sessionStorage/localStorage.
 */
export function resolveMagranaContext(
  search?: string | URLSearchParams,
  scopeKey = 'default'
): MagranaIntegrationContext {
  const params =
    typeof search === 'string'
      ? new URLSearchParams(search)
      : search instanceof URLSearchParams
      ? search
      : typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();

  let stored: MagranaIntegrationContext = {};
  if (typeof window !== 'undefined') {
    try {
      const raw =
        window.sessionStorage.getItem(`${STORAGE_PREFIX}${scopeKey}`) ||
        window.localStorage.getItem(`${STORAGE_PREFIX}${scopeKey}`);
      if (raw) stored = JSON.parse(raw) as MagranaIntegrationContext;
    } catch {
      stored = {};
    }
  }

  return {
    guestName: params.get('guest_name') || stored.guestName || undefined,
    guestSurname: params.get('guest_surname') || stored.guestSurname || undefined,
    magranaStudentId: params.get('magrana_student_id') || stored.magranaStudentId || undefined,
    magranaActivityId: params.get('magrana_activity_id') || stored.magranaActivityId || undefined,
    magranaClassId: params.get('magrana_class_id') || stored.magranaClassId || undefined,
    magranaUid: params.get('magrana_uid') || stored.magranaUid || undefined,
    studentEmail:
      params.get('student_email') || params.get('moodle_email') || stored.studentEmail || undefined,
  };
}

/**
 * Persiste el contexto de integración de Magrana en sessionStorage y localStorage.
 */
export function persistMagranaContext(
  context: MagranaIntegrationContext,
  scopeKey = 'default'
): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(context);
    window.sessionStorage.setItem(`${STORAGE_PREFIX}${scopeKey}`, serialized);
    window.localStorage.setItem(`${STORAGE_PREFIX}${scopeKey}`, serialized);
  } catch {
    // Ignore storage quota errors
  }
}
