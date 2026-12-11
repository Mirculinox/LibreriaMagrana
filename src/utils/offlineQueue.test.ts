import { describe, it, expect, beforeEach } from 'vitest';
import {
  enqueueOfflineSubmission,
  getPendingOfflineSubmissions,
  removeOfflineSubmission,
  flushOfflineSubmissions,
} from './offlineQueue';

// Minimal in-memory window.localStorage mock for Node test environment
function installLocalStorageMock() {
  const store = new Map<string, string>();
  const storage = {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => store.clear(),
  };
  (globalThis as any).window = { localStorage: storage };
  return store;
}

describe('offlineQueue', () => {
  let store: Map<string, string>;

  beforeEach(() => {
    store = installLocalStorageMock();
  });

  it('enqueues and retrieves pending submissions by namespace', () => {
    enqueueOfflineSubmission('exams', 'att-1', { score: 8.5 }, 'NetworkError');
    const pending = getPendingOfflineSubmissions<{ score: number }>('exams');
    expect(pending).toHaveLength(1);
    expect(pending[0].id).toBe('att-1');
    expect(pending[0].attempts).toBe(1);
    expect(pending[0].payload.score).toBe(8.5);
    expect(getPendingOfflineSubmissions('actimagen')).toHaveLength(0);
  });

  it('deduplicates by id and increments attempts count', () => {
    enqueueOfflineSubmission('exams', 'att-1', { v: 1 }, 'err1');
    const updated = enqueueOfflineSubmission('exams', 'att-1', { v: 2 }, 'err2');
    expect(updated.attempts).toBe(2);
    expect(updated.lastError).toBe('err2');
    const pending = getPendingOfflineSubmissions<{ v: number }>('exams');
    expect(pending).toHaveLength(1);
    expect(pending[0].payload.v).toBe(2);
  });

  it('removes a specific submission and clears storage key when empty', () => {
    enqueueOfflineSubmission('exams', 'att-1', { a: 1 });
    removeOfflineSubmission('exams', 'att-1');
    expect(getPendingOfflineSubmissions('exams')).toHaveLength(0);
    expect(store.size).toBe(0);
  });

  it('flushes successfully delivered items and keeps failed ones with incremented attempts', async () => {
    enqueueOfflineSubmission('exams', 'ok-1', { ok: true });
    enqueueOfflineSubmission('exams', 'fail-1', { ok: false });

    const res = await flushOfflineSubmissions<{ ok: boolean }>('exams', async (payload) => {
      if (!payload.ok) throw new Error('503 Unavailable');
    });

    expect(res).toEqual({ delivered: 1, remaining: 1 });
    const remaining = getPendingOfflineSubmissions<{ ok: boolean }>('exams');
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe('fail-1');
    expect(remaining[0].attempts).toBe(2);
    expect(remaining[0].lastError).toBe('503 Unavailable');
  });
});
