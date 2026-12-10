/**
 * Reparto orientativo de una actividad entre los RAs / Competencias que trabaja (suma 1).
 * Conserva SIEMPRE cualquier RA marcado explícitamente en `act.raIds` aunque `ceIds` solo cubra una parte.
 */
export declare function getActivityUnitShares(act: SharedTransversalActivity, validUnitIds: Set<string>, criteriaById: Map<string, SharedTransversalCriterion>): Record<string, number>;

/**
 * transversalMath.ts
 * Núcleo matemático determinista compartido entre Magrana Control y Magrana Portal
 * para el cálculo de pesos en RAs transversales (temas, trimestres, actividades y criterios).
 */
export declare const IMPLICIT_TOPIC_PREFIX = "__sin_tema__";

/** Trimestre al que pertenece una actividad (por su tema, su termId o su fecha). */
export declare function resolveActivityTermId(act: SharedTransversalActivity, topicsById: Map<string, SharedTransversalTopic>, terms: SharedTransversalTerm[]): string | null;

/**
 * Calcula los pesos efectivos de los temas dentro de un mismo trimestre (normalizados a 100%).
 * Ningún tema queda nunca con peso 0 por omisión.
 */
export declare function resolveTermTopicWeights<T extends SharedTransversalTopic>(termTopics: T[]): Record<string, number>;

/**
 * Calcula los pesos efectivos dentro de un tema (normalizados a 100%) para actividades no-recuperación.
 */
export declare function resolveTopicActivityWeights<T extends SharedTransversalActivity>(acts: T[]): Record<string, number>;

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

export { }
