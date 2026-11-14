import React, { useEffect, useState, useCallback, useRef } from 'react';

export interface AutoUpdateNotifierProps {
  currentVersion?: string;
  versionUrl?: string;
  checkIntervalMs?: number;
  isCriticalState?: () => boolean;
}

const RELOAD_GUARD_KEY = 'magrana_last_auto_reload';
const RELOAD_GUARD_MS = 15000;

function isUserTyping(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.activeElement as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName?.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  return Boolean(el.isContentEditable);
}

export const AutoUpdateNotifier: React.FC<AutoUpdateNotifierProps> = ({
  currentVersion,
  versionUrl = '/version.json',
  checkIntervalMs = 45000,
  isCriticalState,
}) => {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [dismissedUntil, setDismissedUntil] = useState<number>(0);
  const criticalRef = useRef(isCriticalState);
  criticalRef.current = isCriticalState;

  const safeReload = useCallback(() => {
    if (typeof window === 'undefined') return;
    const now = Date.now();
    const lastReload = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
    if (now - lastReload < RELOAD_GUARD_MS) return;
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
    window.location.reload();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePreloadError = () => safeReload();
    window.addEventListener('vite:preloadError', handlePreloadError);
    return () => window.removeEventListener('vite:preloadError', handlePreloadError);
  }, [safeReload]);

  useEffect(() => {
    if (!currentVersion || typeof window === 'undefined') return;

    const checkVersion = async () => {
      if (Date.now() < dismissedUntil) return;
      try {
        const res = await fetch(`${versionUrl}?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { version?: string; buildTime?: string };
        const remoteVersion = data.version || data.buildTime;
        if (remoteVersion && String(remoteVersion) !== String(currentVersion)) {
          setUpdateAvailable(true);
          if (!isUserTyping() && !criticalRef.current?.()) {
            setCountdown((prev) => (prev === null ? 3 : prev));
          }
        }
      } catch {
        // Ignorar errores de red transitorios
      }
    };

    const interval = window.setInterval(checkVersion, checkIntervalMs);
    return () => window.clearInterval(interval);
  }, [currentVersion, versionUrl, checkIntervalMs, dismissedUntil]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      safeReload();
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => window.clearTimeout(t);
  }, [countdown, safeReload]);

  if (!updateAvailable) return null;

  return (
    <div
      role="status"
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 9998,
        maxWidth: '340px',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        border: '1px solid rgba(159, 18, 57, 0.5)',
        borderRadius: '14px',
        padding: '14px 16px',
        boxShadow: '0 16px 32px rgba(0,0,0,0.4)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <p style={{ margin: '0 0 6px', fontSize: '0.875rem', fontWeight: 700 }}>
        Nueva versión disponible
      </p>
      <p style={{ margin: '0 0 12px', fontSize: '0.78rem', color: '#94a3b8' }}>
        {countdown !== null
          ? `Actualizando automáticamente en ${countdown}s...`
          : 'Hay mejoras listas para aplicar cuando termines.'}
      </p>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={() => {
            setCountdown(null);
            setUpdateAvailable(false);
            setDismissedUntil(Date.now() + 5 * 60 * 1000);
          }}
          style={{
            minHeight: '36px',
            padding: '0 12px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            backgroundColor: 'transparent',
            color: '#cbd5e1',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Posponer
        </button>
        <button
          type="button"
          onClick={safeReload}
          style={{
            minHeight: '36px',
            padding: '0 12px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#9F1239',
            color: '#ffffff',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Recargar ahora
        </button>
      </div>
    </div>
  );
};
