import React from 'react';
import { QuizOptionButton } from './QuizOptionButton';

export interface QuizOptionsGridProps {
  options: string[];
  selectedValue?: string | number | null;
  correctValue?: string | number | null;
  showFeedback?: boolean;
  disabled?: boolean;
  columns?: 1 | 2;
  onSelect?: (option: string, index: number) => void;
}

export const QuizOptionsGrid: React.FC<QuizOptionsGridProps> = ({
  options,
  selectedValue,
  correctValue,
  showFeedback = false,
  disabled = false,
  columns = 1,
  onSelect,
}) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: columns === 2 ? 'repeat(auto-fit, minmax(240px, 1fr))' : '1fr',
        gap: '10px',
        width: '100%',
      }}
    >
      {options.map((opt, idx) => {
        const isSelected = selectedValue === opt || selectedValue === idx;
        const isCorrectOption = correctValue === opt || correctValue === idx;

        let status: 'neutral' | 'selected' | 'correct' | 'incorrect' = isSelected
          ? 'selected'
          : 'neutral';

        if (showFeedback && correctValue !== undefined && correctValue !== null) {
          if (isCorrectOption) status = 'correct';
          else if (isSelected) status = 'incorrect';
        }

        return (
          <QuizOptionButton
            key={`${idx}-${opt}`}
            label={opt}
            index={idx}
            selected={isSelected}
            status={status}
            disabled={disabled}
            onClick={() => onSelect?.(opt, idx)}
          />
        );
      })}
    </div>
  );
};
