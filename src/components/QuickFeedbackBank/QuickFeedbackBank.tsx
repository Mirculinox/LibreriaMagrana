import React, { useState, useEffect } from 'react';

export const QUICK_FEEDBACK_STORAGE_KEY = 'magrana_quick_feedback_bank_v1';

export const DEFAULT_QUICK_FEEDBACK_COMMENTS: string[] = [
  'Excelente razonamiento y presentación.',
  'Buen trabajo, aunque falta justificar mejor tu respuesta.',
  'Respuesta incompleta: revisa los conceptos clave del tema.',
  'Cuidado con la ortografía y la expresión escrita.',
  'Revisa el enunciado: no responde exactamente a lo que se pide.',
  'Buen intento; repasa el temario y consúltame las dudas en clase.',
];

export interface QuickFeedbackBankProps {
  onPick: (comment: string) => void;
  getCurrentText?: () => string;
  compact?: boolean;
}

function loadCustomFeedbackComments(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUICK_FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
      : [];
  } catch {
    return [];
  }
}

function saveCustomFeedbackComments(list: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(QUICK_FEEDBACK_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

/**
 * Banco de comentarios rápidos reutilizables al corregir (Actimagen + Magrana Exámenes).
 * Incluye frases pedagógicas predefinidas y permite guardar/borrar frases propias en localStorage.
 */
export function QuickFeedbackBank({ onPick, getCurrentText, compact = false }: QuickFeedbackBankProps) {
  const [customComments, setCustomComments] = useState<string[]>(() => loadCustomFeedbackComments());
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const sync = () => setCustomComments(loadCustomFeedbackComments());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const handleSaveCustom = (textToSave?: string) => {
    const clean = (textToSave ?? draft).trim();
    if (!clean) return;
    if (!customComments.includes(clean) && !DEFAULT_QUICK_FEEDBACK_COMMENTS.includes(clean)) {
      const next = [clean, ...customComments].slice(0, 20);
      setCustomComments(next);
      saveCustomFeedbackComments(next);
    }
    setDraft('');
    setAdding(false);
  };

  const handleDeleteCustom = (comment: string) => {
    const next = customComments.filter((c) => c !== comment);
    setCustomComments(next);
    saveCustomFeedbackComments(next);
  };

  const handleSaveCurrentTextarea = () => {
    const current = getCurrentText?.().trim() || '';
    if (current) {
      handleSaveCustom(current);
    } else {
      setAdding((v) => !v);
    }
  };

  return (
    <div style={{ marginTop: compact ? 6 : 8 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          marginBottom: 6,
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.78 }}>
          💬 Comentarios rápidos (1 clic):
        </span>
        <button
          type="button"
          onClick={handleSaveCurrentTextarea}
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: 999,
            border: '1px solid rgba(168, 85, 247, 0.45)',
            background: 'rgba(168, 85, 247, 0.14)',
            color: 'inherit',
            cursor: 'pointer',
          }}
        >
          + Guardar comentario
        </button>
      </div>

      {adding && (
        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSaveCustom();
              }
            }}
            placeholder="Escribe una frase habitual para reutilizar..."
            style={{
              flex: 1,
              fontSize: 12,
              padding: '6px 10px',
              borderRadius: 8,
              border: '1px solid rgba(148, 163, 184, 0.4)',
              background: 'rgba(15, 23, 42, 0.06)',
              color: 'inherit',
            }}
          />
          <button
            type="button"
            onClick={() => handleSaveCustom()}
            style={{
              fontSize: 12,
              fontWeight: 700,
              padding: '6px 12px',
              borderRadius: 8,
              border: 'none',
              background: '#7c3aed',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Guardar
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {customComments.map((c) => (
          <span
            key={`custom-${c}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              borderRadius: 999,
              border: '1px solid rgba(168, 85, 247, 0.45)',
              background: 'rgba(168, 85, 247, 0.12)',
              padding: '3px 8px',
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            <button
              type="button"
              onClick={() => onPick(c)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                padding: 0,
                fontSize: 11,
                fontWeight: 600,
                textAlign: 'left',
              }}
            >
              ★ {c}
            </button>
            <button
              type="button"
              onClick={() => handleDeleteCustom(c)}
              title="Eliminar comentario guardado"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                opacity: 0.65,
                cursor: 'pointer',
                padding: '0 2px',
                fontSize: 12,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </span>
        ))}
        {DEFAULT_QUICK_FEEDBACK_COMMENTS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onPick(c)}
            style={{
              borderRadius: 999,
              border: '1px solid rgba(148, 163, 184, 0.35)',
              background: 'rgba(148, 163, 184, 0.12)',
              color: 'inherit',
              padding: '3px 9px',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            + {c}
          </button>
        ))}
      </div>
    </div>
  );
}
