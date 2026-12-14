'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMagranaI18n } from './MagranaI18nProvider';
import { LOCALE_META, SUPPORTED_LOCALES, type MagranaLocale } from './types';

export interface LanguageSelectorProps {
  /** Mostrar solo el código corto (ES, CA...) en el botón disparador */
  compact?: boolean;
  /** Alineación del desplegable */
  align?: 'left' | 'right';
  /** Clase CSS adicional para el contenedor */
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  compact = false,
  align = 'right',
  className = '',
}) => {
  const { locale, setLocale, t } = useMagranaI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = LOCALE_META[locale] || LOCALE_META.es;

  const handleSelect = (next: MagranaLocale) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('common.language')}
        aria-expanded={open}
        aria-haspopup="listbox"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: compact ? '6px 10px' : '7px 12px',
          borderRadius: '9999px',
          border: '1px solid rgba(148, 163, 184, 0.35)',
          background: 'rgba(15, 23, 42, 0.04)',
          color: 'inherit',
          fontSize: '12px',
          fontWeight: 700,
          lineHeight: 1,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
        <span>{compact ? current.shortLabel : current.label}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 150ms ease',
          }}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('common.language')}
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            ...(align === 'right' ? { right: 0 } : { left: 0 }),
            minWidth: '154px',
            padding: '5px',
            borderRadius: '14px',
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            boxShadow: '0 14px 32px rgba(15, 23, 42, 0.35)',
            zIndex: 90,
          }}
        >
          {SUPPORTED_LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const active = code === locale;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(code)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  border: 'none',
                  background: active ? 'rgba(225, 29, 72, 0.22)' : 'transparent',
                  color: active ? '#fda4af' : '#e2e8f0',
                  fontSize: '12.5px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span>{meta.label}</span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    opacity: active ? 1 : 0.55,
                    letterSpacing: '0.04em',
                  }}
                >
                  {meta.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
