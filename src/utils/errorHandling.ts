import React, { lazy, type ComponentType } from 'react';

export interface SafeResultOk<T> {
  ok: true;
  data: T;
}

export interface SafeResultErr {
  ok: false;
  error: string;
  raw: unknown;
}

export type SafeResult<T> = SafeResultOk<T> | SafeResultErr;

/**
 * Extrae un mensaje legible y seguro desde cualquier valor lanzado como error.
 */
export function getErrorMessage(
  error: unknown,
  fallback = 'Ha ocurrido un error inesperado. Inténtalo de nuevo.'
): string {
  if (!error) return fallback;
  if (typeof error === 'string') return error.trim() || fallback;
  if (error instanceof Error) return error.message || fallback;
  if (typeof error === 'object') {
    const maybeObj = error as Record<string, unknown>;
    if (typeof maybeObj.message === 'string' && maybeObj.message.trim()) {
      return maybeObj.message;
    }
    if (typeof maybeObj.error_description === 'string' && maybeObj.error_description.trim()) {
      return maybeObj.error_description;
    }
    if (typeof maybeObj.error === 'string' && maybeObj.error.trim()) {
      return maybeObj.error;
    }
  }
  return fallback;
}

/**
 * Ejecuta una operación asíncrona atrapando cualquier excepción y devolviendo un resultado tipado.
 */
export async function safeAsync<T>(
  fn: () => Promise<T>,
  options?: {
    fallbackMessage?: string;
    onError?: (message: string, raw: unknown) => void;
  }
): Promise<SafeResult<T>> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (err) {
    const message = getErrorMessage(err, options?.fallbackMessage);
    options?.onError?.(message, err);
    return { ok: false, error: message, raw: err };
  }
}

/**
 * Wrapper sobre React.lazy que recarga la página una sola vez (con protección anti-bucles)
 * cuando falla la descarga de un chunk tras un nuevo despliegue.
 */
export function lazyRetry<T extends ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  storageKey = 'magrana_lazy_retry'
) {
  return lazy(async () => {
    const hasRetried =
      typeof window !== 'undefined' && window.sessionStorage.getItem(storageKey) === 'true';

    try {
      const component = await componentImport();
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(storageKey);
      }
      return component;
    } catch (error) {
      if (typeof window !== 'undefined' && !hasRetried) {
        window.sessionStorage.setItem(storageKey, 'true');
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      throw error;
    }
  });
}

// Re-export React type usage so TypeScript keeps import clean
export type { React };
