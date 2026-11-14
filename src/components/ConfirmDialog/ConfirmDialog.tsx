import React from 'react';

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderRadius: '18px',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          padding: '24px',
          boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
        }}
      >
        <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 700 }}>{title}</h3>
        {description && (
          <p style={{ marginTop: '8px', marginBottom: 0, fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.5 }}>
            {description}
          </p>
        )}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '22px', flexWrap: 'wrap' }}>
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            style={{
              minHeight: '44px',
              padding: '0 16px',
              borderRadius: '10px',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              backgroundColor: 'transparent',
              color: '#cbd5e1',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
            }}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            style={{
              minHeight: '44px',
              padding: '0 18px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: danger ? '#dc2626' : '#9F1239',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Procesando...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
