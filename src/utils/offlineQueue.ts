/**
 * offlineQueue.ts
 * Cola de reenvío automático persistida en localStorage para entregas de exámenes y actividades.
 * Protege al alumnado frente a cortes de WiFi del instituto en el momento de pulsar "Entregar".
 */

export interface OfflineQueuedSubmission<TPayload = unknown> {
  id: string;
  namespace: string;
  createdAt: number;
  attempts: number;
  lastError?: string;
  payload: TPayload;
}

const STORAGE_PREFIX = 'magrana_offline_queue_v1_';

function readQueue<TPayload>(namespace: string): OfflineQueuedSubmission<TPayload>[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${namespace}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue<TPayload>(namespace: string, items: OfflineQueuedSubmission<TPayload>[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${namespace}`);
    } else {
      window.localStorage.setItem(`${STORAGE_PREFIX}${namespace}`, JSON.stringify(items));
    }
  } catch {
    // QuotaExceededError o modo incógnito restringido
  }
}

/** Guarda o actualiza una entrega pendiente en la cola local del dispositivo. */
export function enqueueOfflineSubmission<TPayload>(
  namespace: string,
  id: string,
  payload: TPayload,
  lastError?: string
): OfflineQueuedSubmission<TPayload> {
  const queue = readQueue<TPayload>(namespace);
  const existingIdx = queue.findIndex((item) => item.id === id);
  const entry: OfflineQueuedSubmission<TPayload> = {
    id,
    namespace,
    createdAt: existingIdx >= 0 ? queue[existingIdx].createdAt : Date.now(),
    attempts: existingIdx >= 0 ? queue[existingIdx].attempts + 1 : 1,
    lastError,
    payload,
  };
  if (existingIdx >= 0) {
    queue[existingIdx] = entry;
  } else {
    queue.push(entry);
  }
  writeQueue(namespace, queue);
  return entry;
}

/** Devuelve todas las entregas pendientes para un namespace dado. */
export function getPendingOfflineSubmissions<TPayload>(
  namespace: string
): OfflineQueuedSubmission<TPayload>[] {
  return readQueue<TPayload>(namespace);
}

/** Elimina una entrega de la cola una vez confirmada por el servidor. */
export function removeOfflineSubmission(namespace: string, id: string): void {
  const queue = readQueue(namespace).filter((item) => item.id !== id);
  writeQueue(namespace, queue);
}

/**
 * Intenta reenviar todas las entregas pendientes de un namespace usando el callback `deliver`.
 * Devuelve cuántas se entregaron con éxito y cuántas siguen pendientes.
 */
export async function flushOfflineSubmissions<TPayload>(
  namespace: string,
  deliver: (payload: TPayload, item: OfflineQueuedSubmission<TPayload>) => Promise<void>
): Promise<{ delivered: number; remaining: number }> {
  const queue = readQueue<TPayload>(namespace);
  if (queue.length === 0) return { delivered: 0, remaining: 0 };

  let delivered = 0;
  const remaining: OfflineQueuedSubmission<TPayload>[] = [];

  for (const item of queue) {
    try {
      await deliver(item.payload, item);
      delivered += 1;
    } catch (err: unknown) {
      remaining.push({
        ...item,
        attempts: item.attempts + 1,
        lastError: err instanceof Error ? err.message : String(err),
      });
    }
  }

  writeQueue(namespace, remaining);
  return { delivered, remaining: remaining.length };
}
