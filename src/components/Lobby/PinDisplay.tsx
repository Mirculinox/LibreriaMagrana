import React, { useState } from 'react';

export interface PinDisplayProps {
  pin: string;
  shareUrl?: string;
  label?: string;
}

export const PinDisplay: React.FC<PinDisplayProps> = ({
  pin,
  shareUrl,
  label = 'PIN de acceso',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = shareUrl || pin;
    if (!textToCopy || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignorar si el navegador bloquea el portapapeles
    }
  };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 14px',
        borderRadius: '14px',
        border: '1px solid rgba(148, 163, 184, 0.3)',
        backgroundColor: 'rgba(15, 23, 42, 0.06)',
        flexWrap: 'wrap',
      }}
    >
      <div>
        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.7 }}>
          {label}
        </div>
        <div
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            fontSize: '1.35rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
          }}
        >
          {pin}
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        style={{
          minHeight: '38px',
          padding: '0 12px',
          borderRadius: '10px',
          border: 'none',
          backgroundColor: copied ? '#10b981' : '#9F1239',
          color: '#ffffff',
          fontSize: '0.8rem',
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {copied ? '¡Copiado!' : shareUrl ? 'Copiar enlace' : 'Copiar PIN'}
      </button>
    </div>
  );
};
