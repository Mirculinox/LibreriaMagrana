/**
 * transversalMath.ts
 * Núcleo matemático determinista compartido entre Magrana Control y Magrana Portal
 * para el cálculo de pesos en RAs transversales (temas, trimestres, actividades y criterios).
 */

export const IMPLICIT_TOPIC_PREFIX = '__sin_tema__';

export interface SharedTransversalActivity {
  id: string;
  weight?: number;
  date?: string;
  termId?: string | null;
  topicId?: string | null;
  raIds?: string[];
  ceIds?: string[];
  type?: string;
}

export interface SharedTransversalTopic {
  id: string;
  name: string;
  termId: string;
  order?: number;
  weight?: number;
  isImplicit?: boolean;
}

export interface SharedTransversalCriterion {
  id: string;
  raId: string;
  name?: string;
  weightInRa?: number;
  weightInCourse?: number;
}

export interface SharedTransversalTerm {
  id: string;
  startDate: string;
  endDate: string;
}

/**
 * Calcula los pesos efectivos dentro de un tema (normalizados a 100%) para actividades no-recuperación.
 */
export function resolveTopicActivityWeights<T extends SharedTransversalActivity>(
  acts: T[]
): Record<string, number> {
  const nonRec = acts.filter((a) => a.type !== 'recovery');
  const weights: Record<string, number> = {};
  if (nonRec.length === 0) return weights;

  const explicit = nonRec.filter(
    (a) => a.weight !== undefined && a.weight !== null && Number(a.weight) > 0
  );
  const implicit = nonRec.filter(
    (a) => a.weight === undefined || a.weight === null || Number(a.weight) <= 0
  );

  if (explicit.length === 0) {
    const eq = 100 / nonRec.length;
    for (const a of nonRec) weights[a.id] = eq;
    return weights;
  }

  const explicitSum = explicit.reduce((s, a) => s + Number(a.weight), 0);
  const raw: Record<string, number> = {};
  for (const a of explicit) raw[a.id] = Number(a.weight);

  if (implicit.length > 0) {
    const fill =
      explicitSum < 100
        ? (100 - explicitSum) / implicit.length
        : explicitSum / explicit.length;
    for (const a of implicit) raw[a.id] = fill;
  }

  const total = Object.values(raw).reduce((s, v) => s + v, 0);
  for (const a of nonRec) {
    weights[a.id] = total > 0 ? (raw[a.id] / total) * 100 : 0;
  }
  return weights;
}

/**
 * Calcula los pesos efectivos de los temas dentro de un mismo trimestre (normalizados a 100%).
 * Ningún tema queda nunca con peso 0 por omisión.
 */
export function resolveTermTopicWeights<T extends SharedTransversalTopic>(
  termTopics: T[]
): Record<string, number> {
  const weights: Record<string, number> = {};
  if (termTopics.length === 0) return weights;

  const explicit = termTopics.filter(
    (t) => t.weight !== undefined && t.weight !== null && Number(t.weight) > 0
  );
  const implicit = termTopics.filter(
    (t) => t.weight === undefined || t.weight === null || Number(t.weight) <= 0
  );

  if (explicit.length === 0) {
    const eq = 100 / termTopics.length;
    for (const t of termTopics) weights[t.id] = eq;
    return weights;
  }

  const explicitSum = explicit.reduce((s, t) => s + Number(t.weight), 0);
  const raw: Record<string, number> = {};
  for (const t of explicit) raw[t.id] = Number(t.weight);

  if (implicit.length > 0) {
    const fill =
      explicitSum < 100
        ? (100 - explicitSum) / implicit.length
        : explicitSum / explicit.length;
    for (const t of implicit) raw[t.id] = fill;
  }

  const total = Object.values(raw).reduce((s, v) => s + v, 0);
  for (const t of termTopics) {
    weights[t.id] = total > 0 ? (raw[t.id] / total) * 100 : 0;
  }
  return weights;
}

/** Trimestre al que pertenece una actividad (por su tema, su termId o su fecha). */
export function resolveActivityTermId(
  act: SharedTransversalActivity,
  topicsById: Map<string, SharedTransversalTopic>,
  terms: SharedTransversalTerm[]
): string | null {
  if (act.topicId && topicsById.has(act.topicId)) return topicsById.get(act.topicId)!.termId;
  if (act.termId && terms.some((t) => t.id === act.termId)) return act.termId;
  if (act.date) {
    const t = terms.find((t) => act.date! >= t.startDate && act.date! <= t.endDate);
    if (t) return t.id;
  }
  return null;
}

/**
 * Reparto orientativo de una actividad entre los RAs / Competencias que trabaja (suma 1).
 * Conserva SIEMPRE cualquier RA marcado explícitamente en `act.raIds` aunque `ceIds` solo cubra una parte.
 */
export function getActivityUnitShares(
  act: SharedTransversalActivity,
  validUnitIds: Set<string>,
  criteriaById: Map<string, SharedTransversalCriterion>
): Record<string, number> {
  const shares: Record<string, number> = {};
  const ceIds = (act.ceIds || []).filter(
    (id) => criteriaById.has(id) && validUnitIds.has(criteriaById.get(id)!.raId)
  );
  const explicitRaIds = Array.from(
    new Set((act.raIds || []).filter((id) => validUnitIds.has(id)))
  );

  if (ceIds.length > 0) {
    let total = 0;
    const ceUnitCount = new Set<string>();
    for (const id of ceIds) {
      const ce = criteriaById.get(id)!;
      const w =
        Number(ce.weightInCourse) > 0
          ? Number(ce.weightInCourse)
          : Number(ce.weightInRa) > 0
          ? Number(ce.weightInRa)
          : 1;
      shares[ce.raId] = (shares[ce.raId] || 0) + w;
      ceUnitCount.add(ce.raId);
      total += w;
    }
    const avgSharePerCeUnit = ceUnitCount.size > 0 ? total / ceUnitCount.size : 1;
    for (const raId of explicitRaIds) {
      if (!(raId in shares)) {
        shares[raId] = avgSharePerCeUnit;
        total += avgSharePerCeUnit;
      }
    }
    if (total > 0) {
      for (const k of Object.keys(shares)) shares[k] /= total;
    }
    return shares;
  }

  for (const id of explicitRaIds) shares[id] = 1 / explicitRaIds.length;
  return shares;
}
