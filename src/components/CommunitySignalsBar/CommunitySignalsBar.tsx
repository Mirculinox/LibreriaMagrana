import React from 'react';

export interface CommunitySignalsBarProps {
  heartsCount: number;
  checksCount: number;
  starsCount: number;
  hasHearted?: boolean;
  hasStarredThisActivity?: boolean;
  monthlyStarAvailable?: boolean;
  isOwnActivity?: boolean;
  busy?: boolean;
  onToggleHeart?: () => void;
  onGiveStar?: () => void;
}

export const CommunitySignalsBar: React.FC<CommunitySignalsBarProps> = ({
  heartsCount,
  checksCount,
  starsCount,
  hasHearted = false,
  hasStarredThisActivity = false,
  monthlyStarAvailable = true,
  isOwnActivity = false,
  busy = false,
  onToggleHeart,
  onGiveStar,
}) => {
  const canStar = !isOwnActivity && !hasStarredThisActivity && monthlyStarAvailable && Boolean(onGiveStar);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {/* ❤️ Corazones (relevancia) */}
      <button
        type="button"
        disabled={busy || !onToggleHeart}
        onClick={(e) => {
          e.stopPropagation();
          onToggleHeart?.();
        }}
        title={hasHearted ? 'Quitar corazón' : 'Dar corazón (relevancia)'}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border transition-colors ${
          hasHearted
            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40'
            : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400 hover:text-rose-600'
        } ${onToggleHeart ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <span>{hasHearted ? '❤️' : '🤍'}</span>
        <span className="tabular-nums">{heartsCount}</span>
      </button>

      {/* ✅ Check verde (revisiones pasadas) */}
      <span
        title={`Ha pasado ${checksCount} revisión${checksCount === 1 ? '' : 'es'} positiva${checksCount === 1 ? '' : 's'} de otros docentes`}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${
          checksCount > 0
            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/35'
            : 'bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
        }`}
      >
        <span>✅</span>
        <span className="tabular-nums">{checksCount}</span>
      </span>

      {/* ⭐ Estrella mensual (Superlike — 1 al mes por docente) */}
      <button
        type="button"
        disabled={busy || !canStar}
        onClick={(e) => {
          e.stopPropagation();
          if (canStar) onGiveStar?.();
        }}
        title={
          isOwnActivity
            ? 'Estrellas recibidas (no puedes dar tu estrella a tu propia actividad)'
            : hasStarredThisActivity
            ? '¡Ya diste tu Estrella mensual a esta actividad!'
            : monthlyStarAvailable
            ? 'Dar tu única ⭐ Estrella del mes (+25 pts al autor)'
            : 'Ya has usado tu ⭐ Estrella de este mes (se renueva el mes que viene)'
        }
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border transition-colors ${
          hasStarredThisActivity || starsCount > 0
            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
            : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
        } ${canStar ? 'hover:bg-amber-500/25 hover:border-amber-500 cursor-pointer' : 'cursor-default opacity-85'}`}
      >
        <span>⭐</span>
        <span className="tabular-nums">{starsCount}</span>
      </button>
    </div>
  );
};
