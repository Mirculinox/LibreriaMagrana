import React from 'react';

export interface WrittenAnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
  rows?: number;
}

export const WrittenAnswerInput: React.FC<WrittenAnswerInputProps> = ({
  value,
  onChange,
  placeholder = 'Escribe tu respuesta aquí...',
  maxLength = 2000,
  disabled = false,
  rows = 5,
}) => {
  const wordsCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        rows={rows}
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '14px',
          border: '2px solid rgba(148, 163, 184, 0.35)',
          fontSize: '0.95rem',
          lineHeight: 1.5,
          resize: 'vertical',
          boxSizing: 'border-box',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          opacity: 0.7,
        }}
      >
        <span>{wordsCount} {wordsCount === 1 ? 'palabra' : 'palabras'}</span>
        <span>{value.length} / {maxLength} caracteres</span>
      </div>
    </div>
  );
};
