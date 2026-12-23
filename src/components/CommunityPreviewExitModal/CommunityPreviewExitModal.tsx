import React, { useState } from 'react';

export type CommunityExitReason =
  | 'not_for_me'
  | 'bad_quality'
  | 'group_specific'
  | 'personal_data'
  | 'inappropriate';

export interface CommunityPreviewExitModalProps {
  open: boolean;
  activityTitle: string;
  isCloning?: boolean;
  isSubmittingFeedback?: boolean;
  onConfirmClone: () => Promise<void> | void;
  onSubmitNoClone: (reason: CommunityExitReason, details?: string) => Promise<void> | void;
  onSkipExit: () => void;
  onStay?: () => void;
}

const REASON_OPTIONS: Array<{ value: CommunityExitReason; label: string; hint: string }> = [
  {
    value: 'not_for_me',
    label: 'Está bien, pero no encaja con mi materia o nivel',
    hint: 'No afecta negativamente a la actividad.',
  },
  {
    value: 'bad_quality',
    label: 'Mal hecha o incompleta',
    hint: 'Faltan elementos, hay errores o está sin terminar.',
  },
  {
    value: 'group_specific',
    label: 'Preguntas específicas de un grupo concreto (no reutilizable)',
    hint: 'Referencias internas a una clase o alumnos concretos.',
  },
  {
    value: 'personal_data',
    label: 'Contiene datos personales (RGPD)',
    hint: 'Nombres reales de alumnado, correos, fotos personales… Se ocultará preventivamente al instante.',
  },
  {
    value: 'inappropriate',
    label: 'Contenido inadecuado u ofensivo',
    hint: 'Se enviará directamente al equipo de administración para revisión prioritaria.',
  },
];

export const CommunityPreviewExitModal: React.FC<CommunityPreviewExitModalProps> = ({
  open,
  activityTitle,
  isCloning = false,
  isSubmittingFeedback = false,
  onConfirmClone,
  onSubmitNoClone,
  onSkipExit,
  onStay,
}) => {
  const [step, setStep] = useState<'ask' | 'reason'>('ask');
  const [reason, setReason] = useState<CommunityExitReason>('not_for_me');
  const [details, setDetails] = useState('');

  if (!open) return null;

  const busy = isCloning || isSubmittingFeedback;
  const selectedMeta = REASON_OPTIONS.find((o) => o.value === reason);

  const handleCloseReset = (cb: () => void) => {
    setStep('ask');
    setReason('not_for_me');
    setDetails('');
    cb();
  };

  return (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => !busy && onStay && handleCloseReset(onStay)}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 space-y-5 text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {step === 'ask' ? (
          <>
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                Comunidad Magrana
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                ¿Quieres clonar esta actividad para tus clases?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                «{activityTitle}»
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleCloseReset(() => void onConfirmClone())}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#9F1239] hover:bg-[#881337] disabled:opacity-50 text-white text-xs font-extrabold transition-colors cursor-pointer"
              >
                {isCloning ? 'Clonando...' : 'Sí, clonar actividad'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => setStep('reason')}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-extrabold transition-colors cursor-pointer"
              >
                No, salir
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold leading-snug">
                ¿Por qué has decidido no clonarla?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tu respuesta anónima nos ayuda a mantener el Explorador comunitario limpio y útil.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Motivo
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as CommunityExitReason)}
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#9F1239]"
              >
                {REASON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {selectedMeta && (
                <p
                  className={`text-[11px] leading-snug ${
                    reason === 'personal_data' || reason === 'inappropriate'
                      ? 'text-rose-600 dark:text-rose-400 font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {selectedMeta.hint}
                </p>
              )}

              {reason !== 'not_for_me' && (
                <input
                  type="text"
                  maxLength={180}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Detalle breve opcional (para ayudar al autor o administración)..."
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#9F1239]"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleCloseReset(onSkipExit)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                Omitir y salir
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  handleCloseReset(() => void onSubmitNoClone(reason, details.trim() || undefined))
                }
                className="px-4 py-2 rounded-xl bg-[#9F1239] hover:bg-[#881337] disabled:opacity-50 text-white text-xs font-extrabold transition-colors cursor-pointer"
              >
                {isSubmittingFeedback ? 'Enviando...' : 'Enviar y salir'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
