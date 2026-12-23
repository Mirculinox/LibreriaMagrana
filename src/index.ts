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
export { TutorialVideoModal }        from './components/TutorialVideoModal/TutorialVideoModal';
export { CommunityPreviewExitModal } from './components/CommunityPreviewExitModal/CommunityPreviewExitModal';
export { CommunitySignalsBar }       from './components/CommunitySignalsBar/CommunitySignalsBar';

export type { SidebarProfileButtonProps }                  from './components/SidebarProfileButton/SidebarProfileButton';
export type { AppSettingsModalProps, AppSettingsExtraItem } from './components/AppSettingsModal/AppSettingsModal';
export type { ProfileViewProps }                           from './components/ProfileView/ProfileView';
export type { ConfirmDialogProps }                         from './components/ConfirmDialog/ConfirmDialog';
export type { EcosystemSwitcherProps, EcosystemAppLink }   from './components/EcosystemSwitcher/EcosystemSwitcher';
export type { MagranaErrorBoundaryProps }                  from './components/MagranaErrorBoundary/MagranaErrorBoundary';
export type { AutoUpdateNotifierProps }                    from './components/AutoUpdateNotifier/AutoUpdateNotifier';
export type { EmptyStateProps }                            from './components/EmptyState/EmptyState';
export type { TutorialVideoModalProps, TutorialVideoItem } from './components/TutorialVideoModal/TutorialVideoModal';
export type { CommunityPreviewExitModalProps, CommunityExitReason } from './components/CommunityPreviewExitModal/CommunityPreviewExitModal';
export type { CommunitySignalsBarProps }                            from './components/CommunitySignalsBar/CommunitySignalsBar';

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

export {
  isYouTubeUrl,
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeNoCookieEmbedUrl,
  buildQrCodeUrl,
} from './utils/media';
export type { YouTubeEmbedOptions } from './utils/media';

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
export { useBlockCopyPaste } from './utils/useBlockCopyPaste';
export type { BlockCopyPasteOptions } from './utils/useBlockCopyPaste';

// ─── Motor Compartido de Preguntas Visuales e Interactivas (Actimagen + Exámenes) ──
export {
  normalizeCompareText,
  parseFillBlanksTemplate,
  isBlankAnswerCorrect,
  formatFillBlanksForDisplay,
  isPointInHeatmapZones,
  evaluateMatchingAnswer,
  evaluateFillBlanksAnswer,
  evaluateDragDropPinsAnswer,
} from './activities/visual/visualQuestionTypes';
export type {
  MatchingPair,
  HeatmapZone,
  DragDropPin,
  DrawingStroke,
} from './activities/visual/visualQuestionTypes';

export { HeatmapEditor, DragDropEditor } from './activities/visual/VisualQuestionEditors';
export type { HeatmapEditorProps, DragDropEditorProps } from './activities/visual/VisualQuestionEditors';

export {
  HeatmapPlayer,
  DragDropPlayer,
  PinAndWritePlayer,
  DrawOnImagePlayer,
} from './activities/visual/VisualQuestionPlayers';
export type {
  HeatmapPlayerProps,
  DragDropPlayerProps,
  PinAndWritePlayerProps,
  DrawOnImagePlayerProps,
} from './activities/visual/VisualQuestionPlayers';

// ─── Núcleo Matemático Transversal (Control + Portal) ────────────────────────
export {
  IMPLICIT_TOPIC_PREFIX,
  resolveTopicActivityWeights,
  resolveTermTopicWeights,
  resolveActivityTermId,
  getActivityUnitShares,
} from './utils/transversalMath';
export type {
  SharedTransversalActivity,
  SharedTransversalTopic,
  SharedTransversalCriterion,
  SharedTransversalTerm,
} from './utils/transversalMath';

// ─── Resiliencia Offline (Cola de Reenvío Automático de Entregas) ────────────
export {
  enqueueOfflineSubmission,
  getPendingOfflineSubmissions,
  removeOfflineSubmission,
  flushOfflineSubmissions,
} from './utils/offlineQueue';
export type { OfflineQueuedSubmission } from './utils/offlineQueue';

// ─── Utilidades Puras Compartidas y Banco de Comentarios Rápidos ─────────────
export {
  stripAccents,
  normalizeSearchText,
  generateJoinCode,
  formatShortEsDate,
  copyToClipboard,
  deterministicShuffle,
} from './utils/sharedHelpers';

export {
  QuickFeedbackBank,
  QUICK_FEEDBACK_STORAGE_KEY,
  DEFAULT_QUICK_FEEDBACK_COMMENTS,
} from './components/QuickFeedbackBank/QuickFeedbackBank';
export type { QuickFeedbackBankProps } from './components/QuickFeedbackBank/QuickFeedbackBank';

// ─── Internacionalización Compartida (es, ca, va, gl, eu) ────────────────────
export {
  SUPPORTED_LOCALES,
  LOCALE_META,
  MAGRANA_LOCALE_STORAGE_KEY,
  COMMON_MESSAGES,
  normalizeLocale,
  detectInitialLocale,
  interpolateMessage,
  resolveMessage,
  appendLangToUrl,
  formatLocalizedDate,
  MagranaI18nProvider,
  useMagranaI18n,
  LanguageSelector,
  CURRICULAR_GLOSSARY,
  getCurricularGlossary,
  checkLocaleDictionaries,
} from './i18n';
export type {
  MagranaLocale,
  MagranaLocaleMeta,
  TranslationDictionary,
  LocaleDictionaries,
  MagranaI18nContextValue,
  MagranaI18nProviderProps,
  LanguageSelectorProps,
  CurricularGlossary,
  DictionaryCheckIssue,
} from './i18n';
