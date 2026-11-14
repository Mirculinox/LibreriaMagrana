import React from 'react';

export interface QuizOptionButtonProps {
  label: string;
  index: number;
  selected?: boolean;
  status?: 'neutral' | 'selected' | 'correct' | 'incorrect';
  disabled?: boolean;
  onClick?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export const QuizOptionButton: React.FC<QuizOptionButtonProps> = ({
  label,
  index,
  selected = false,
  status,
  disabled = false,
  onClick,
}) => {
  const effectiveStatus = status || (selected ? 'selected' : 'neutral');

  const palette = {
    neutral: {
      bg: 'rgba(15, 23, 42, 0.04)',
      border: 'rgba(148, 163, 184, 0.35)',
      badgeBg: 'rgba(148, 163, 184, 0.18)',
      badgeColor: 'inherit',
    },
    selected: {
      bg: 'rgba(159, 18, 57, 0.12)',
      border: '#9F1239',
      badgeBg: '#9F1239',
      badgeColor: '#ffffff',
    },
    correct: {
      bg: 'rgba(16, 185, 129, 0.14)',
      border: '#10B981',
      badgeBg: '#10B981',
      badgeColor: '#ffffff',
    },
    incorrect: {
      bg: 'rgba(239, 68, 68, 0.14)',
      border: '#EF4444',
      badgeBg: '#EF4444',
      badgeColor: '#ffffff',
    },
  }[effectiveStatus];

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
      style={{
        width: '100%',
        minHeight: '52px',
        padding: '12px 14px',
        borderRadius: '14px',
        border: `2px solid ${palette.border}`,
        backgroundColor: palette.bg,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textAlign: 'left',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'all 0.15s ease',
        fontSize: '0.95rem',
        fontWeight: effectiveStatus === 'neutral' ? 500 : 700,
      }}
    >
      <span
        style={{
          width: '30px',
          height: '30px',
          borderRadius: '8px',
          backgroundColor: palette.badgeBg,
          color: palette.badgeColor,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {LETTERS[index] || String(index + 1)}
      </span>
      <span style={{ flex: 1, lineHeight: 1.35, wordBreak: 'break-word' }}>{label}</span>
    </button>
  );
};
