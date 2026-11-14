import React from 'react';
import { formatTimeMMSS } from '../../utils/quiz';

export interface CountdownBadgeProps {
  seconds: number;
  warningThreshold?: number;
  dangerThreshold?: number;
}

export const CountdownBadge: React.FC<CountdownBadgeProps> = ({
  seconds,
  warningThreshold = 30,
  dangerThreshold = 10,
}) => {
  const isDanger = seconds <= dangerThreshold;
  const isWarning = !isDanger && seconds <= warningThreshold;

  const bg = isDanger
    ? 'rgba(239, 68, 68, 0.16)'
    : isWarning
    ? 'rgba(245, 158, 11, 0.16)'
    : 'rgba(15, 23, 42, 0.08)';
  const color = isDanger ? '#ef4444' : isWarning ? '#d97706' : 'inherit';

  return (
    <span
      role="timer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: '9999px',
        backgroundColor: bg,
        color,
        fontFamily: 'ui-monospace, SFMono-Regular, monospace',
        fontWeight: 700,
        fontSize: '0.9rem',
      }}
    >
      ⏱ {formatTimeMMSS(seconds)}
    </span>
  );
};
