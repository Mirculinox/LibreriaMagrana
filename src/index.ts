/**
 * @magrana/ui — Librería de componentes y utilidades compartidas del ecosistema Magrana Edu
 */

// ─── Componentes UI Básicos ──────────────────────────────────────────────────
export { Button }                  from './components/Button/Button';
export { Card }                    from './components/Card/Card';
export { Badge }                   from './components/Badge/Badge';

// ─── Componentes de Layout, Resiliencia y Ecosistema ─────────────────────────
export { SidebarProfileButton }    from './components/SidebarProfileButton/SidebarProfileButton';
export { AppSettingsModal }        from './components/AppSettingsModal/AppSettingsModal';
export { ProfileView }             from './components/ProfileView/ProfileView';
export { ConfirmDialog }           from './components/ConfirmDialog/ConfirmDialog';
export { EcosystemSwitcher }       from './components/EcosystemSwitcher/EcosystemSwitcher';
export { MagranaErrorBoundary }    from './components/MagranaErrorBoundary/MagranaErrorBoundary';
export { AutoUpdateNotifier }      from './components/AutoUpdateNotifier/AutoUpdateNotifier';
export { EmptyState }              from './components/EmptyState/EmptyState';

export type { SidebarProfileButtonProps }                  from './components/SidebarProfileButton/SidebarProfileButton';
export type { AppSettingsModalProps, AppSettingsExtraItem } from './components/AppSettingsModal/AppSettingsModal';
export type { ProfileViewProps }                           from './components/ProfileView/ProfileView';
export type { ConfirmDialogProps }                         from './components/ConfirmDialog/ConfirmDialog';
export type { EcosystemSwitcherProps, EcosystemAppLink }   from './components/EcosystemSwitcher/EcosystemSwitcher';
export type { MagranaErrorBoundaryProps }                  from './components/MagranaErrorBoundary/MagranaErrorBoundary';
export type { AutoUpdateNotifierProps }                    from './components/AutoUpdateNotifier/AutoUpdateNotifier';
export type { EmptyStateProps }                            from './components/EmptyState/EmptyState';

// ─── Componentes Comunes de Exámenes, Cuestionarios y Salas ──────────────────
export { QuizOptionButton }        from './components/Quiz/QuizOptionButton';
export { QuizOptionsGrid }         from './components/Quiz/QuizOptionsGrid';
export { WrittenAnswerInput }      from './components/Quiz/WrittenAnswerInput';
export { CountdownBadge }          from './components/Quiz/CountdownBadge';
export { PinDisplay }              from './components/Lobby/PinDisplay';

export type { QuizOptionButtonProps }   from './components/Quiz/QuizOptionButton';
export type { QuizOptionsGridProps }    from './components/Quiz/QuizOptionsGrid';
export type { WrittenAnswerInputProps } from './components/Quiz/WrittenAnswerInput';
export type { CountdownBadgeProps }     from './components/Quiz/CountdownBadge';
export type { PinDisplayProps }         from './components/Lobby/PinDisplay';

// ─── Componentes de Actividad ────────────────────────────────────────────────
export { DroppableZone }           from './activities/DroppableZone/DroppableZone';
export { DraggableItem }           from './activities/DraggableItem/DraggableItem';
export { DragDropActivity }        from './activities/DragDropActivity/DragDropActivity';
export { HeatmapActivity }         from './activities/HeatmapActivity/HeatmapActivity';

export type { DropZone, Definition, DragDropSlide, DragDropActivityProps } from './activities/DragDropActivity/DragDropActivity';
export type { HeatmapSlide, HeatmapActivityProps }                         from './activities/HeatmapActivity/HeatmapActivity';

// ─── Utilidades Compartidas (Errores, Quiz, Media, LTI, Temporizadores) ───────
export { shuffleArray, resolveImageUrl, isPinCorrect } from './activities/utils';
export { getErrorMessage, safeAsync, lazyRetry }     from './utils/errorHandling';
export type { SafeResult, SafeResultOk, SafeResultErr } from './utils/errorHandling';

export { isYouTubeUrl, getYouTubeEmbedUrl, buildQrCodeUrl } from './utils/media';

export {
  decodeJwtPayload,
  parseLtiUser,
  resolveMagranaContext,
  persistMagranaContext,
} from './utils/lti';
export type { LtiUserPayload, MagranaIntegrationContext } from './utils/lti';

export {
  normalizeOptions,
  evaluateMultipleChoice,
  calculateGamifiedScore,
  calculateWeightedScore,
  formatTimeMMSS,
} from './utils/quiz';

export { useCountdown } from './utils/useCountdown';
export type { UseCountdownOptions } from './utils/useCountdown';
