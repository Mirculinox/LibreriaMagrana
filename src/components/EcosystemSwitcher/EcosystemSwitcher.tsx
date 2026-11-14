import React, { useState } from 'react';

export interface EcosystemAppLink {
  id: string;
  label: string;
  href: string;
  accent?: string;
}

export interface EcosystemSwitcherProps {
  currentAppId?: string;
  portalUrl?: string;
  apps?: EcosystemAppLink[];
}

const DEFAULT_APPS: EcosystemAppLink[] = [
  { id: 'portal', label: 'Portal Magrana', href: 'https://magranaedu.com/dashboard', accent: '#9F1239' },
  { id: 'control', label: 'Magrana Control', href: 'https://control.magranaedu.com', accent: '#10b981' },
  { id: 'actimagen', label: 'Actimagen', href: 'https://actimagen.magranaedu.com', accent: '#8b5cf6' },
  { id: 'examenes', label: 'Exámenes', href: 'https://examenes.magranaedu.com', accent: '#3b82f6' },
  { id: 'colab', label: 'Magrana Colab', href: 'https://colab.magranaedu.com', accent: '#f59e0b' },
];

export const EcosystemSwitcher: React.FC<EcosystemSwitcherProps> = ({
  currentAppId,
  portalUrl,
  apps = DEFAULT_APPS,
}) => {
  const [open, setOpen] = useState(false);
  const resolvedApps = portalUrl
    ? apps.map((a) => (a.id === 'portal' ? { ...a, href: portalUrl } : a))
    : apps;

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{
          minHeight: '40px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '10px',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          color: '#f8fafc',
          fontSize: '0.8125rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '9999px',
            backgroundColor: '#9F1239',
            display: 'inline-block',
          }}
        />
        <span>Ecosistema Magrana</span>
        <span style={{ fontSize: '0.7rem', opacity: 0.75 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            minWidth: '210px',
            backgroundColor: '#0f172a',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            borderRadius: '12px',
            padding: '6px',
            boxShadow: '0 16px 32px rgba(0,0,0,0.35)',
            zIndex: 999,
          }}
        >
          {resolvedApps.map((app) => {
            const isCurrent = app.id === currentAppId;
            return (
              <a
                key={app.id}
                href={app.href}
                onClick={() => setOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minHeight: '40px',
                  padding: '8px 10px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: isCurrent ? 700 : 500,
                  color: isCurrent ? '#ffffff' : '#cbd5e1',
                  backgroundColor: isCurrent ? 'rgba(159, 18, 57, 0.22)' : 'transparent',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '9999px',
                      backgroundColor: app.accent || '#94a3b8',
                    }}
                  />
                  {app.label}
                </span>
                {isCurrent && <span style={{ fontSize: '0.6875rem', color: '#fda4af' }}>Actual</span>}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};
