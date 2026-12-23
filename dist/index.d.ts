import { ComponentType } from 'react';
import { default as default_2 } from 'react';
import { JSX } from 'react';

export declare function appendLangToUrl(url: string, locale: MagranaLocale): string;

export declare interface AppSettingsExtraItem {
    /** Titulo de la fila extra */
    label: string;
    /** Descripcion breve */
    description: string;
    /** Icono React (cualquier elemento) */
    icon: default_2.ReactNode;
    /** Si tiene toggle: valor actual */
    toggleValue?: boolean;
    /** Si tiene toggle: callback */
    onToggle?: () => void;
}

/**
 * Modal de Configuracion Global estandarizado para todas las apps Magrana.
 * Incluye toggle de tema y filas de configuracion opcionales por app.
 *
 * @example
 * <AppSettingsModal
 *   isOpen={isSettingsOpen}
 *   onClose={() => setIsSettingsOpen(false)}
 *   appName="Magrana Colab v1.0"
 *   appDescription="Mapas conceptuales colaborativos."
 *   appIcon={<Share2 size={20} />}
 *   accentColor="#0284c7"
 *   isDarkMode={isDarkMode}
 *   onToggleDarkMode={toggleDarkMode}
 * />
 */
export declare function AppSettingsModal({ isOpen, onClose, appName, appDescription, appIcon, accentColor, isDarkMode, onToggleDarkMode, extraItems, }: AppSettingsModalProps): default_2.JSX.Element | null;

export declare interface AppSettingsModalProps {
    /** Si el modal esta visible */
    isOpen: boolean;
    /** Cerrar el modal */
    onClose: () => void;
    /** Nombre de la app (ej: "Magrana Colab v1.0") */
    appName: string;
    /** Descripcion de la app */
    appDescription: string;
    /** Icono de la app (React element) */
    appIcon: default_2.ReactNode;
    /** Color de acento de la app (boton cerrar, iconos) */
    accentColor?: string;
    /** Si el modo oscuro esta activo */
    isDarkMode: boolean;
    /** Callback para alternar modo oscuro */
    onToggleDarkMode: () => void;
    /** Filas extra de configuracion especificas de la app */
    extraItems?: AppSettingsExtraItem[];
}

export declare const AutoUpdateNotifier: default_2.FC<AutoUpdateNotifierProps>;

export declare interface AutoUpdateNotifierProps {
    currentVersion?: string;
    versionUrl?: string;
    checkIntervalMs?: number;
    isCriticalState?: () => boolean;
}

/**
 * Chip de etiqueta para niveles educativos, categorías y estados.
 *
 * @example
 * <Badge color="emerald">Secundaria</Badge>
 * <Badge color="purple">IA</Badge>
 */
export declare function Badge({ color, children, style, ...rest }: BadgeProps): default_2.JSX.Element;

declare type BadgeColor = 'primary' | 'orange' | 'magenta' | 'emerald' | 'purple' | 'blue' | 'neutral';

declare interface BadgeProps extends default_2.HTMLAttributes<HTMLSpanElement> {
    color?: BadgeColor;
    children: default_2.ReactNode;
}

export declare interface BlockCopyPasteOptions {
    /** Whether copy/paste blocking is active (e.g. false for teachers or review mode). */
    enabled?: boolean;
    /** Allow pasting inside `<input type="url">` fields (e.g. evidence links). Default: false. */
    allowPasteInUrlInputs?: boolean;
    /** Apply `user-select: none` to `document.body` while active. Default: true. */
    disableUserSelect?: boolean;
}

/**
 * Genera la URL de un código QR para compartir enlaces de salas/actividades.
 */
export declare function buildQrCodeUrl(targetUrl: string, size?: number, margin?: number): string;

/**
 * Botón estándar del ecosistema Magrana.
 *
 * @example
 * <Button variant="primary" onClick={handleSave}>Guardar</Button>
 * <Button variant="danger" size="sm">Eliminar</Button>
 */
export declare function Button({ variant, size, loading, disabled, children, style, ...rest }: ButtonProps): default_2.JSX.Element;

declare interface ButtonProps extends default_2.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    children: default_2.ReactNode;
}

declare type ButtonSize = 'sm' | 'md' | 'lg';

declare type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

/**
 * Calcula puntos gamificados aplicando multiplicador temporal (70% base + 30% por rapidez).
 */
export declare function calculateGamifiedScore(accuracy: number, maxPoints: number, remainingRatio: number): number;

/**
 * Calcula una nota provisional sobre 10 combinando parte automática y parte abierta con pesos configurables.
 */
export declare function calculateWeightedScore(parts: Array<{
    earned: number;
    max: number;
    weight: number;
}>): number;

/**
 * Contenedor tarjeta del ecosistema Magrana.
 * Soporta efecto glassmorphism igual al `.glass-panel` de las apps existentes.
 *
 * @example
 * <Card glass padding="2rem">
 *   <h2>Título</h2>
 * </Card>
 */
export declare function Card({ glass, padding, children, style, ...rest }: CardProps): default_2.JSX.Element;

declare interface CardProps extends default_2.HTMLAttributes<HTMLDivElement> {
    /** Aplicar efecto glassmorphism completo (backdrop-blur) */
    glass?: boolean;
    /** Padding interno del card */
    padding?: string;
    children: default_2.ReactNode;
}

/**
 * Validates that every key in `es` exists and is non-empty in `ca`, `gl`, `eu`,
 * and that any key overridden in `va` is a valid key from `es`.
 */
export declare function checkLocaleDictionaries(dictionaries: LocaleDictionaries): DictionaryCheckIssue[];

export declare const COMMON_MESSAGES: LocaleDictionaries;

export declare type CommunityExitReason = 'not_for_me' | 'bad_quality' | 'group_specific' | 'personal_data' | 'inappropriate';

export declare const CommunityPreviewExitModal: default_2.FC<CommunityPreviewExitModalProps>;

export declare interface CommunityPreviewExitModalProps {
    open: boolean;
    activityTitle: string;
    isCloning?: boolean;
    isSubmittingFeedback?: boolean;
    onConfirmClone: () => Promise<void> | void;
    onSubmitNoClone: (reason: CommunityExitReason, details?: string) => Promise<void> | void;
    onSkipExit: () => void;
    onStay?: () => void;
}

export declare const CommunitySignalsBar: default_2.FC<CommunitySignalsBarProps>;

export declare interface CommunitySignalsBarProps {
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

export declare const ConfirmDialog: default_2.FC<ConfirmDialogProps>;

export declare interface ConfirmDialogProps {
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

/** Copia texto al portapapeles con fallback seguro para navegadores/iframes restringidos. */
export declare function copyToClipboard(text: string): Promise<boolean>;

export declare const CountdownBadge: default_2.FC<CountdownBadgeProps>;

export declare interface CountdownBadgeProps {
    seconds: number;
    warningThreshold?: number;
    dangerThreshold?: number;
}

export declare const CURRICULAR_GLOSSARY: Record<MagranaLocale, CurricularGlossary>;

export declare interface CurricularGlossary {
    learningOutcome: string;
    learningOutcomes: string;
    learningOutcomeAbbr: string;
    evaluationCriterion: string;
    evaluationCriteria: string;
    evaluationCriterionAbbr: string;
    specificCompetence: string;
    specificCompetences: string;
    term: string;
    evaluationPeriod: string;
    academicYear: string;
    subject: string;
    group: string;
    rubric: string;
    rubrics: string;
    grade: string;
    grades: string;
    average: string;
    passed: string;
    failed: string;
    recovery: string;
    attendance: string;
    present: string;
    unjustifiedAbsence: string;
    justifiedAbsence: string;
    late: string;
    incident: string;
    positive: string;
    classroomDiary: string;
    student: string;
    students: string;
    teacher: string;
}

/**
 * Decodifica el payload de un JWT (por ejemplo tokens LTI 1.3) de forma segura en navegador o Node.
 */
export declare function decodeJwtPayload<T = Record<string, unknown>>(token: string): T | null;

export declare const DEFAULT_QUICK_FEEDBACK_COMMENTS: string[];

export declare interface Definition {
    id: string | number;
    number: number;
    text: string;
    /** Número de visualización tras el shuffle */
    display_number?: number;
}

export declare function detectInitialLocale(options?: {
    urlSearch?: string;
    storage?: Pick<Storage, 'getItem'> | null;
    userLocale?: string | null;
    navigatorLang?: string | null;
}): MagranaLocale;

/** Barajado Fisher-Yates determinista con semilla string (ideal para opciones que no deben moverse al re-renderizar). */
export declare function deterministicShuffle<T>(items: readonly T[], seedStr: string): T[];

export declare interface DictionaryCheckIssue {
    locale: MagranaLocale;
    key: string;
    reason: 'missing' | 'empty' | 'unknown_override';
}

/**
 * Actividad de Arrastrar y Soltar.
 *
 * El alumno arrastra los ítems a las zonas circulares sobre la imagen.
 * Opcionalmente, si el slide tiene definiciones, el alumno también debe
 * seleccionar la definición correspondiente a cada zona.
 *
 * Migrado y generalizado desde Actimagen/frontend.
 *
 * @example
 * <DragDropActivity
 *   slide={currentSlide}
 *   onNext={(score, max, data, correct) => handleNext(score, max, data, correct)}
 *   baseUrl="https://api.mi-app.com"
 * />
 */
export declare function DragDropActivity({ slide, onNext, baseUrl }: DragDropActivityProps): JSX.Element;

export declare interface DragDropActivityProps {
    slide: DragDropSlide;
    onNext: (score: number, maxScore: number, responseData: {
        placements: Record<string, string>;
        selectedDefs: Record<string, string>;
    }, isCorrect: boolean) => void;
    /**
     * URL base del servidor para resolver imágenes relativas.
     * @example 'https://mi-api.magrana.com'
     * @default ''
     */
    baseUrl?: string;
}

export declare function DragDropEditor({ imageUrl, pins, onChange, lightMode, }: DragDropEditorProps): default_2.JSX.Element;

export declare interface DragDropEditorProps {
    imageUrl: string | null;
    pins: DragDropPin[];
    onChange: (pins: DragDropPin[]) => void;
    lightMode?: boolean;
}

export declare interface DragDropPin {
    id: string;
    x: number;
    y: number;
    label: string;
    definition?: string;
}

export declare function DragDropPlayer({ questionKey, imageUrl, pins, value, onChange, reviewMode, }: DragDropPlayerProps): default_2.JSX.Element;

export declare interface DragDropPlayerProps {
    questionKey: string;
    imageUrl?: string | null;
    pins?: DragDropPin[];
    value: {
        placements?: Record<string, string>;
        definitions?: Record<string, string>;
    } | null | undefined;
    onChange?: (val: {
        placements: Record<string, string>;
        definitions: Record<string, string>;
    }) => void;
    reviewMode?: boolean;
}

export declare interface DragDropSlide {
    question: {
        image_url: string | null;
    };
    /** Zonas en orden original (para calcular corrección) */
    originalZones: DropZone[];
    /** Zonas en orden aleatorio (para renderizar los ítems arrastrables) */
    dropZones: DropZone[];
    /** Definiciones en orden original */
    originalDefs: Definition[];
    /** Definiciones en orden aleatorio (con display_number) */
    definitions: Definition[];
}

/**
 * Elemento que el alumno puede arrastrar hacia una `DroppableZone`.
 *
 * Requiere estar dentro de un `<DndContext>` de @dnd-kit/core.
 *
 * @example
 * <DraggableItem id="item-1" name="Bisturí" />
 */
export declare function DraggableItem({ id, name, disabled, isSelected, onSelect }: DraggableItemProps): JSX.Element;

declare interface DraggableItemProps {
    /** ID único del ítem (debe coincidir con el ID de su zona correcta) */
    id: string | number;
    /** Texto a mostrar en el chip arrastrable */
    name: string;
    /** Si está deshabilitado (no se puede arrastrar) */
    disabled?: boolean;
    /** Si está seleccionado mediante toque/clic */
    isSelected?: boolean;
    /** Callback al hacer clic/tocar el elemento */
    onSelect?: (id: string) => void;
}

export declare interface DrawingStroke {
    color: string;
    width: number;
    points: [number, number][];
}

export declare function DrawOnImagePlayer({ imageUrl, value, onChange, reviewMode, }: DrawOnImagePlayerProps): default_2.JSX.Element;

export declare interface DrawOnImagePlayerProps {
    imageUrl?: string | null;
    value: {
        strokes?: DrawingStroke[];
    } | null | undefined;
    onChange?: (val: {
        strokes: DrawingStroke[];
    }) => void;
    reviewMode?: boolean;
}

/**
 * Zona circular donde el alumno puede soltar un elemento arrastrable.
 * Se renderiza encima de una imagen con posicionamiento absoluto en %.
 *
 * Requiere estar dentro de un `<DndContext>` de @dnd-kit/core.
 *
 * @example
 * <DndContext onDragEnd={handleDragEnd}>
 *   <div style={{ position: 'relative' }}>
 *     <img src="..." style={{ width: '100%' }} />
 *     <DroppableZone id="zone-1" x={45} y={30} />
 *   </div>
 * </DndContext>
 */
export declare function DroppableZone({ id, x, y, isOccupied, showResults, isCorrect, onClick, isTarget }: DroppableZoneProps): JSX.Element;

declare interface DroppableZoneProps {
    /** ID único de la zona (coincide con el ID del item correcto) */
    id: string;
    /** Posición X en porcentaje sobre la imagen */
    x: number;
    /** Posición Y en porcentaje sobre la imagen */
    y: number;
    /** Si hay un elemento colocado en esta zona */
    isOccupied?: boolean;
    /** Si se deben mostrar colores de resultado */
    showResults?: boolean;
    /** Si el elemento colocado es correcto (sólo relevante cuando showResults=true) */
    isCorrect?: boolean;
    /** Callback al pulsar/tocar la zona */
    onClick?: (id: string) => void;
    /** Si la zona es un objetivo potencial al haber un elemento seleccionado */
    isTarget?: boolean;
}

export declare interface DropZone {
    id: string | number;
    item_name: string;
    x_coord?: number;
    y_coord?: number;
    /** Alias opcionales cuando los datos vienen procesados por StudentActivity */
    x?: number;
    y?: number;
}

export declare interface EcosystemAppLink {
    id: string;
    label: string;
    href: string;
    accent?: string;
}

export declare const EcosystemSwitcher: default_2.FC<EcosystemSwitcherProps>;

export declare interface EcosystemSwitcherProps {
    currentAppId?: string;
    portalUrl?: string;
    apps?: EcosystemAppLink[];
}

export declare const EmptyState: default_2.FC<EmptyStateProps>;

export declare interface EmptyStateProps {
    icon?: default_2.ReactNode;
    title: string;
    description?: string;
    action?: default_2.ReactNode;
}

/** Guarda o actualiza una entrega pendiente en la cola local del dispositivo. */
export declare function enqueueOfflineSubmission<TPayload>(namespace: string, id: string, payload: TPayload, lastError?: string): OfflineQueuedSubmission<TPayload>;

export declare function evaluateDragDropPinsAnswer(pins: DragDropPin[], studentAnswer: {
    placements?: Record<string, string>;
    definitions?: Record<string, string>;
} | null | undefined): {
    earned: number;
    max: number;
    ratio: number;
    isCorrect: boolean;
};

export declare function evaluateFillBlanksAnswer(expectedList: string[], studentAnswer: unknown): {
    earned: number;
    max: number;
    ratio: number;
    isCorrect: boolean;
};

export declare function evaluateMatchingAnswer(pairs: MatchingPair[], studentAnswer: Record<string, string> | null | undefined): {
    earned: number;
    max: number;
    ratio: number;
    isCorrect: boolean;
};

/**
 * Evalúa una respuesta de opción múltiple soportando comparación por índice numérico o por texto.
 */
export declare function evaluateMultipleChoice(studentAnswer: string | number | null | undefined, correctAnswer: string | number | null | undefined, options?: string[]): boolean;

/**
 * Extrae el ID de vídeo de 11 caracteres desde cualquier formato de URL de YouTube
 * (watch, youtu.be, shorts, live, embed, youtube-nocookie) o desde un ID directo.
 * Devuelve '' si no es un enlace o ID de YouTube válido.
 */
export declare function extractYouTubeId(urlOrId?: string | null): string;

/**
 * Intenta reenviar todas las entregas pendientes de un namespace usando el callback `deliver`.
 * Devuelve cuántas se entregaron con éxito y cuántas siguen pendientes.
 */
export declare function flushOfflineSubmissions<TPayload>(namespace: string, deliver: (payload: TPayload, item: OfflineQueuedSubmission<TPayload>) => Promise<void>): Promise<{
    delivered: number;
    remaining: number;
}>;

export declare function formatFillBlanksForDisplay(template: string): string;

export declare function formatLocalizedDate(date: Date | string | number, locale: MagranaLocale, options?: Intl.DateTimeFormatOptions): string;

/** Formatea una fecha ISO YYYY-MM-DD a DD/MM/YYYY. */
export declare function formatShortEsDate(iso: string | null | undefined): string;

/**
 * Formatea segundos en formato MM:SS.
 */
export declare function formatTimeMMSS(totalSeconds: number): string;

/** Genera un código alfanumérico corto (por defecto 6 caracteres) sin caracteres ambiguos (0/O/1/I). */
export declare function generateJoinCode(length?: number): string;

/**
 * Reparto orientativo de una actividad entre los RAs / Competencias que trabaja (suma 1).
 * Conserva SIEMPRE cualquier RA marcado explícitamente en `act.raIds` aunque `ceIds` solo cubra una parte.
 */
export declare function getActivityUnitShares(act: SharedTransversalActivity, validUnitIds: Set<string>, criteriaById: Map<string, SharedTransversalCriterion>): Record<string, number>;

export declare function getCurricularGlossary(locale?: MagranaLocale): CurricularGlossary;

/**
 * Extrae un mensaje legible y seguro desde cualquier valor lanzado como error.
 */
export declare function getErrorMessage(error: unknown, fallback?: string): string;

/** Devuelve todas las entregas pendientes para un namespace dado. */
export declare function getPendingOfflineSubmissions<TPayload>(namespace: string): OfflineQueuedSubmission<TPayload>[];

/**
 * Convierte cualquier enlace de YouTube (watch, youtu.be, shorts, embed o ID directo)
 * a una URL de embed lista para iframe, con soporte opcional de inicio y fin en segundos.
 */
export declare function getYouTubeEmbedUrl(url?: string | null, start?: number | string | null, end?: number | string | null): string;

/**
 * Genera una URL de embed de YouTube con dominio privado (`youtube-nocookie.com`)
 * lista para incrustar en un iframe sin cookies de seguimiento.
 */
export declare function getYouTubeNoCookieEmbedUrl(urlOrId?: string | null, options?: YouTubeEmbedOptions): string;

/**
 * Actividad de Mapa de Calor.
 *
 * El alumno puede hacer zoom en la imagen y luego colocar un pin
 * en la zona que considera correcta.
 *
 * Migrado y generalizado desde Actimagen/frontend.
 *
 * @example
 * <HeatmapActivity
 *   slide={currentSlide}
 *   onNext={(score, max, data, correct) => handleNext(score, max, data, correct)}
 *   baseUrl="https://api.mi-app.com"
 * />
 */
export declare function HeatmapActivity({ slide, onNext, baseUrl }: HeatmapActivityProps): JSX.Element;

export declare interface HeatmapActivityProps {
    slide: HeatmapSlide;
    onNext: (score: number, maxScore: number, responseData: {
        pin: {
            x: number;
            y: number;
        } | null;
    }, isCorrect: boolean) => void;
    /**
     * URL base del servidor para resolver imágenes relativas.
     * @example 'https://api.mi-app.com'
     * @default ''
     */
    baseUrl?: string;
}

export declare function HeatmapEditor({ imageUrl, zones, onChange, lightMode, }: HeatmapEditorProps): default_2.JSX.Element;

export declare interface HeatmapEditorProps {
    imageUrl: string | null;
    zones: HeatmapZone[];
    onChange: (zones: HeatmapZone[]) => void;
    lightMode?: boolean;
}

export declare function HeatmapPlayer({ imageUrl, zones, value, onChange, reviewMode, }: HeatmapPlayerProps): default_2.JSX.Element;

export declare interface HeatmapPlayerProps {
    imageUrl?: string | null;
    zones?: HeatmapZone[];
    value: {
        x: number;
        y: number;
    } | null | undefined;
    onChange?: (val: {
        x: number;
        y: number;
    }) => void;
    reviewMode?: boolean;
}

export declare interface HeatmapSlide {
    question: {
        image_url: string | null;
        correct_x: number | null;
        correct_y: number | null;
        radius?: number;
    };
}

export declare interface HeatmapZone {
    x: number;
    y: number;
    radius: number;
}

/**
 * transversalMath.ts
 * Núcleo matemático determinista compartido entre Magrana Control y Magrana Portal
 * para el cálculo de pesos en RAs transversales (temas, trimestres, actividades y criterios).
 */
export declare const IMPLICIT_TOPIC_PREFIX = "__sin_tema__";

export declare function interpolateMessage(template: string, params?: Record<string, string | number>): string;

export declare function isBlankAnswerCorrect(studentVal: string, expectedSpec: string): boolean;

/**
 * Calcula si un pin está dentro de la zona circular correcta de un mapa de calor.
 */
export declare function isPinCorrect(pin: {
    x: number;
    y: number;
}, correct: {
    x: number;
    y: number;
    radius: number;
}): boolean;

export declare function isPointInHeatmapZones(x: number, y: number, zones: HeatmapZone[]): boolean;

/**
 * Comprueba si una URL corresponde a YouTube.
 */
export declare function isYouTubeUrl(url?: string | null): boolean;

export declare const LanguageSelector: default_2.FC<LanguageSelectorProps>;

export declare interface LanguageSelectorProps {
    /** Mostrar solo el código corto (ES, CA...) en el botón disparador */
    compact?: boolean;
    /** Alineación del desplegable */
    align?: 'left' | 'right';
    /** Clase CSS adicional para el contenedor */
    className?: string;
}

/**
 * Wrapper sobre React.lazy que recarga la página una sola vez (con protección anti-bucles)
 * cuando falla la descarga de un chunk tras un nuevo despliegue.
 */
export declare function lazyRetry<T extends ComponentType<any>>(componentImport: () => Promise<{
    default: T;
}>, storageKey?: string): default_2.LazyExoticComponent<T>;

export declare const LOCALE_META: Record<MagranaLocale, MagranaLocaleMeta>;

export declare type LocaleDictionaries = Partial<Record<MagranaLocale, TranslationDictionary>>;

export declare interface LtiUserPayload {
    email?: string;
    name?: string;
    full_name?: string;
    role?: string;
    magic_token?: string;
    activity_id?: string;
    class_id?: string;
    [key: string]: unknown;
}

export declare const MAGRANA_LOCALE_STORAGE_KEY = "magrana_locale";

export declare class MagranaErrorBoundary extends default_2.Component<MagranaErrorBoundaryProps, MagranaErrorBoundaryState> {
    constructor(props: MagranaErrorBoundaryProps);
    static getDerivedStateFromError(error: Error): MagranaErrorBoundaryState;
    componentDidCatch(error: Error, errorInfo: default_2.ErrorInfo): void;
    handleReload: () => void;
    render(): string | number | bigint | boolean | Iterable<default_2.ReactNode> | Promise<string | number | bigint | boolean | default_2.ReactPortal | default_2.ReactElement<unknown, string | default_2.JSXElementConstructor<any>> | Iterable<default_2.ReactNode> | null | undefined> | default_2.JSX.Element | null | undefined;
}

export declare interface MagranaErrorBoundaryProps {
    children: default_2.ReactNode;
    appName?: string;
    onErrorReport?: (error: Error, errorInfo: default_2.ErrorInfo) => void;
    onReset?: () => void;
}

declare interface MagranaErrorBoundaryState {
    hasError: boolean;
    errorMessage: string;
}

export declare interface MagranaI18nContextValue {
    locale: MagranaLocale;
    setLocale: (next: MagranaLocale) => void;
    t: (key: string, params?: Record<string, string | number>, fallbackText?: string) => string;
    formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions) => string;
    withLang: (url: string) => string;
}

export declare const MagranaI18nProvider: default_2.FC<MagranaI18nProviderProps>;

export declare interface MagranaI18nProviderProps {
    children: default_2.ReactNode;
    /** Diccionario específico de la aplicación (se combina con el diccionario común) */
    appMessages?: LocaleDictionaries;
    /** Idioma guardado en el perfil del usuario (p. ej. user.user_metadata.locale) */
    userLocale?: string | null;
    /** Idioma inicial forzado (útil en SSR o tests) */
    initialLocale?: MagranaLocale;
    /** Callback al cambiar el idioma (p. ej. para persistir en Supabase Auth) */
    onLocaleChange?: (locale: MagranaLocale) => void;
}

export declare interface MagranaIntegrationContext {
    guestName?: string;
    guestSurname?: string;
    magranaStudentId?: string;
    magranaActivityId?: string;
    magranaClassId?: string;
    magranaUid?: string;
    studentEmail?: string;
}

export declare type MagranaLocale = 'es' | 'ca' | 'va' | 'gl' | 'eu';

export declare interface MagranaLocaleMeta {
    code: MagranaLocale;
    label: string;
    shortLabel: string;
    bcp47: string;
}

/**
 * Tipos y lógica pura compartida de preguntas interactivas y visuales
 * (Relacionar, Rellenar huecos, Mapa de calor, Arrastrar sobre imagen, Pin y escribe, Dibujar sobre imagen).
 * Fuente única de verdad para Actimagen y Magrana Exámenes.
 */
export declare interface MatchingPair {
    left: string;
    right: string;
}

export declare function normalizeCompareText(val: string): string;

export declare function normalizeLocale(raw?: string | null): MagranaLocale | null;

/**
 * Normaliza opciones de pregunta tipo test desde array, JSON string o lista separada por comas.
 */
export declare function normalizeOptions(rawOptions: unknown): string[];

/** Normaliza texto para búsquedas y comparaciones insensibles a tildes/mayúsculas/espacios extra. */
export declare function normalizeSearchText(text?: string | null): string;

/**
 * offlineQueue.ts
 * Cola de reenvío automático persistida en localStorage para entregas de exámenes y actividades.
 * Protege al alumnado frente a cortes de WiFi del instituto en el momento de pulsar "Entregar".
 */
export declare interface OfflineQueuedSubmission<TPayload = unknown> {
    id: string;
    namespace: string;
    createdAt: number;
    attempts: number;
    lastError?: string;
    payload: TPayload;
}

export declare function parseFillBlanksTemplate(template: string): {
    parts: string[];
    answers: string[];
};

export declare function parseLtiUser(token: string): LtiUserPayload | null;

/**
 * Persiste el contexto de integración de Magrana en sessionStorage y localStorage.
 */
export declare function persistMagranaContext(context: MagranaIntegrationContext, scopeKey?: string): void;

export declare function PinAndWritePlayer({ imageUrl, value, onChange, reviewMode, }: PinAndWritePlayerProps): default_2.JSX.Element;

export declare interface PinAndWritePlayerProps {
    imageUrl?: string | null;
    value: {
        x?: number;
        y?: number;
        text?: string;
    } | null | undefined;
    onChange?: (val: {
        x?: number;
        y?: number;
        text: string;
    }) => void;
    reviewMode?: boolean;
}

export declare const PinDisplay: default_2.FC<PinDisplayProps>;

export declare interface PinDisplayProps {
    pin: string;
    shareUrl?: string;
    label?: string;
}

/**
 * Vista de perfil estandarizada y completa para todas las apps Magrana.
 * Muestra avatar, nombre, email, rol, enlace de gestión al Hub y soporte para borrado de datos.
 */
export declare function ProfileView({ displayName, email, role, avatarUrl, avatarGradient, accentColor, onSignOut, onDeleteAccount, isDarkMode, children, }: ProfileViewProps): default_2.JSX.Element;

export declare interface ProfileViewProps {
    /** Nombre completo del docente */
    displayName: string;
    /** Correo electronico del docente */
    email?: string;
    /** Rol del usuario (por defecto 'Docente') */
    role?: string;
    /** URL del avatar si existe */
    avatarUrl?: string;
    /** CSS gradient string para el avatar grande */
    avatarGradient?: string;
    /** Color del acento (boton, badges) */
    accentColor?: string;
    /** Callback al pulsar Cerrar Sesion */
    onSignOut?: () => void;
    /** Callback opcional al eliminar todos los datos de la cuenta */
    onDeleteAccount?: () => Promise<void> | void;
    /** Si esta en modo oscuro */
    isDarkMode?: boolean;
    /** Contenido extra especifico de la app */
    children?: default_2.ReactNode;
}

export declare const QUICK_FEEDBACK_STORAGE_KEY = "magrana_quick_feedback_bank_v1";

/**
 * Banco de comentarios rápidos reutilizables al corregir (Actimagen + Magrana Exámenes).
 * Incluye frases pedagógicas predefinidas y permite guardar/borrar frases propias en localStorage.
 */
export declare function QuickFeedbackBank({ onPick, getCurrentText, compact }: QuickFeedbackBankProps): default_2.JSX.Element;

export declare interface QuickFeedbackBankProps {
    onPick: (comment: string) => void;
    getCurrentText?: () => string;
    compact?: boolean;
}

export declare const QuizOptionButton: default_2.FC<QuizOptionButtonProps>;

export declare interface QuizOptionButtonProps {
    label: string;
    index: number;
    selected?: boolean;
    status?: 'neutral' | 'selected' | 'correct' | 'incorrect';
    disabled?: boolean;
    onClick?: () => void;
}

export declare const QuizOptionsGrid: default_2.FC<QuizOptionsGridProps>;

export declare interface QuizOptionsGridProps {
    options: string[];
    selectedValue?: string | number | null;
    correctValue?: string | number | null;
    showFeedback?: boolean;
    disabled?: boolean;
    columns?: 1 | 2;
    onSelect?: (option: string, index: number) => void;
}

/** Elimina una entrega de la cola una vez confirmada por el servidor. */
export declare function removeOfflineSubmission(namespace: string, id: string): void;

/** Trimestre al que pertenece una actividad (por su tema, su termId o su fecha). */
export declare function resolveActivityTermId(act: SharedTransversalActivity, topicsById: Map<string, SharedTransversalTopic>, terms: SharedTransversalTerm[]): string | null;

/**
 * Resuelve una URL de imagen que puede ser relativa o absoluta.
 * @param imageUrl - La URL guardada en base de datos
 * @param baseUrl - La URL base del servidor (ej: 'https://mi-api.com'). Por defecto ''
 */
export declare function resolveImageUrl(imageUrl: string | null | undefined, baseUrl?: string): string;

/**
 * Resuelve las variables de contexto de Magrana desde URLSearchParams y sessionStorage/localStorage.
 */
export declare function resolveMagranaContext(search?: string | URLSearchParams, scopeKey?: string): MagranaIntegrationContext;

export declare function resolveMessage(locale: MagranaLocale, key: string, dicts: LocaleDictionaries[], params?: Record<string, string | number>, fallbackText?: string): string;

/**
 * Calcula los pesos efectivos de los temas dentro de un mismo trimestre (normalizados a 100%).
 * Ningún tema queda nunca con peso 0 por omisión.
 */
export declare function resolveTermTopicWeights<T extends SharedTransversalTopic>(termTopics: T[]): Record<string, number>;

/**
 * Calcula los pesos efectivos dentro de un tema (normalizados a 100%) para actividades no-recuperación.
 */
export declare function resolveTopicActivityWeights<T extends SharedTransversalActivity>(acts: T[]): Record<string, number>;

/**
 * Ejecuta una operación asíncrona atrapando cualquier excepción y devolviendo un resultado tipado.
 */
export declare function safeAsync<T>(fn: () => Promise<T>, options?: {
    fallbackMessage?: string;
    onError?: (message: string, raw: unknown) => void;
}): Promise<SafeResult<T>>;

export declare type SafeResult<T> = SafeResultOk<T> | SafeResultErr;

export declare interface SafeResultErr {
    ok: false;
    error: string;
    raw: unknown;
}

export declare interface SafeResultOk<T> {
    ok: true;
    data: T;
}

export declare interface SharedTransversalActivity {
    id: string;
    weight?: number;
    date?: string;
    termId?: string | null;
    topicId?: string | null;
    raIds?: string[];
    ceIds?: string[];
    type?: string;
}

export declare interface SharedTransversalCriterion {
    id: string;
    raId: string;
    name?: string;
    weightInRa?: number;
    weightInCourse?: number;
}

export declare interface SharedTransversalTerm {
    id: string;
    startDate: string;
    endDate: string;
}

export declare interface SharedTransversalTopic {
    id: string;
    name: string;
    termId: string;
    order?: number;
    weight?: number;
    isImplicit?: boolean;
}

/**
 * @magrana/ui — Utilidades compartidas para componentes de actividad
 */
/**
 * Mezcla aleatoriamente los elementos de un array (Fisher-Yates shuffle).
 * Migrado desde Actimagen/frontend/src/components/activities/utils.js
 */
export declare function shuffleArray<T>(array: T[]): T[];

/**
 * Boton de perfil de docente para la barra lateral de cualquier app Magrana.
 *
 * @example
 * <SidebarProfileButton
 *   displayName="Miguel Garcia"
 *   avatarGradient="linear-gradient(135deg, #0284c7, #38bdf8)"
 *   accentColor="#38bdf8"
 *   isActive={activeTab === 'profile'}
 *   onClick={() => setActiveTab('profile')}
 * />
 */
export declare function SidebarProfileButton({ displayName, initial, avatarGradient, accentColor, isActive, onClick, }: SidebarProfileButtonProps): default_2.JSX.Element;

export declare interface SidebarProfileButtonProps {
    /** Nombre completo del docente */
    displayName: string;
    /** Inicial del avatar */
    initial?: string;
    /** CSS gradient string para el avatar */
    avatarGradient?: string;
    /** Color del acento (label "Docente" y borde activo) */
    accentColor?: string;
    /** Si esta pestaña esta activa */
    isActive?: boolean;
    /** Handler al pulsar */
    onClick?: () => void;
}

/**
 * Utilidades puras compartidas por todo el ecosistema Magrana Edu
 * (normalización de texto, códigos de sala/PIN, fechas cortas ES, portapapeles y barajado determinista).
 */
/** Elimina diacríticos/tildes preservando el resto del texto. */
export declare function stripAccents(text: string): string;

export declare const SUPPORTED_LOCALES: MagranaLocale[];

export declare type TranslationDictionary = Record<string, string>;

export declare interface TutorialVideoItem {
    slug: string;
    title: string;
    description?: string;
    duration_label?: string;
    app?: string;
    section?: string;
    role?: 'teacher' | 'student' | 'all';
    youtube_url_es?: string;
    youtube_url_ca?: string;
    is_published?: boolean;
    sort_order?: number;
}

export declare const TutorialVideoModal: default_2.FC<TutorialVideoModalProps>;

export declare interface TutorialVideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    tutorials: TutorialVideoItem[];
    initialSlug?: string;
    locale?: string;
    sectionTitle?: string;
    portalTutorialsUrl?: string;
}

/**
 * Blocks copy, cut, paste (keyboard, context menu, mobile keyboard `beforeinput`, and external drag-drop)
 * on student activity screens so students must read and write answers themselves.
 */
export declare function useBlockCopyPaste(enabledOrOptions?: boolean | BlockCopyPasteOptions): string | null;

export declare function useCountdown({ initialSeconds, autoStart, onExpire, }: UseCountdownOptions): {
    secondsLeft: number | null;
    isRunning: boolean;
    pause: () => void;
    resume: () => void;
    reset: (nextSeconds?: number | null) => void;
};

export declare interface UseCountdownOptions {
    initialSeconds: number | null;
    autoStart?: boolean;
    onExpire?: () => void;
}

export declare function useMagranaI18n(): MagranaI18nContextValue;

export declare const WrittenAnswerInput: default_2.FC<WrittenAnswerInputProps>;

export declare interface WrittenAnswerInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    maxLength?: number;
    disabled?: boolean;
    rows?: number;
}

export declare interface YouTubeEmbedOptions {
    autoplay?: boolean;
    start?: number | string | null;
    end?: number | string | null;
    hl?: string | null;
    nocookie?: boolean;
}

export { }
