Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
//#region src/utils/transversalMath.ts
/**
* transversalMath.ts
* Núcleo matemático determinista compartido entre Magrana Control y Magrana Portal
* para el cálculo de pesos en RAs transversales (temas, trimestres, actividades y criterios).
*/
var IMPLICIT_TOPIC_PREFIX = "__sin_tema__";
/**
* Calcula los pesos efectivos dentro de un tema (normalizados a 100%) para actividades no-recuperación.
*/
function resolveTopicActivityWeights(acts) {
	const nonRec = acts.filter((a) => a.type !== "recovery");
	const weights = {};
	if (nonRec.length === 0) return weights;
	const explicit = nonRec.filter((a) => a.weight !== void 0 && a.weight !== null && Number(a.weight) > 0);
	const implicit = nonRec.filter((a) => a.weight === void 0 || a.weight === null || Number(a.weight) <= 0);
	if (explicit.length === 0) {
		const eq = 100 / nonRec.length;
		for (const a of nonRec) weights[a.id] = eq;
		return weights;
	}
	const explicitSum = explicit.reduce((s, a) => s + Number(a.weight), 0);
	const raw = {};
	for (const a of explicit) raw[a.id] = Number(a.weight);
	if (implicit.length > 0) {
		const fill = explicitSum < 100 ? (100 - explicitSum) / implicit.length : explicitSum / explicit.length;
		for (const a of implicit) raw[a.id] = fill;
	}
	const total = Object.values(raw).reduce((s, v) => s + v, 0);
	for (const a of nonRec) weights[a.id] = total > 0 ? raw[a.id] / total * 100 : 0;
	return weights;
}
/**
* Calcula los pesos efectivos de los temas dentro de un mismo trimestre (normalizados a 100%).
* Ningún tema queda nunca con peso 0 por omisión.
*/
function resolveTermTopicWeights(termTopics) {
	const weights = {};
	if (termTopics.length === 0) return weights;
	const explicit = termTopics.filter((t) => t.weight !== void 0 && t.weight !== null && Number(t.weight) > 0);
	const implicit = termTopics.filter((t) => t.weight === void 0 || t.weight === null || Number(t.weight) <= 0);
	if (explicit.length === 0) {
		const eq = 100 / termTopics.length;
		for (const t of termTopics) weights[t.id] = eq;
		return weights;
	}
	const explicitSum = explicit.reduce((s, t) => s + Number(t.weight), 0);
	const raw = {};
	for (const t of explicit) raw[t.id] = Number(t.weight);
	if (implicit.length > 0) {
		const fill = explicitSum < 100 ? (100 - explicitSum) / implicit.length : explicitSum / explicit.length;
		for (const t of implicit) raw[t.id] = fill;
	}
	const total = Object.values(raw).reduce((s, v) => s + v, 0);
	for (const t of termTopics) weights[t.id] = total > 0 ? raw[t.id] / total * 100 : 0;
	return weights;
}
/** Trimestre al que pertenece una actividad (por su tema, su termId o su fecha). */
function resolveActivityTermId(act, topicsById, terms) {
	if (act.topicId && topicsById.has(act.topicId)) return topicsById.get(act.topicId).termId;
	if (act.termId && terms.some((t) => t.id === act.termId)) return act.termId;
	if (act.date) {
		const t = terms.find((t) => act.date >= t.startDate && act.date <= t.endDate);
		if (t) return t.id;
	}
	return null;
}
/**
* Reparto orientativo de una actividad entre los RAs / Competencias que trabaja (suma 1).
* Conserva SIEMPRE cualquier RA marcado explícitamente en `act.raIds` aunque `ceIds` solo cubra una parte.
*/
function getActivityUnitShares(act, validUnitIds, criteriaById) {
	const shares = {};
	const ceIds = (act.ceIds || []).filter((id) => criteriaById.has(id) && validUnitIds.has(criteriaById.get(id).raId));
	const explicitRaIds = Array.from(new Set((act.raIds || []).filter((id) => validUnitIds.has(id))));
	if (ceIds.length > 0) {
		let total = 0;
		const ceUnitCount = /* @__PURE__ */ new Set();
		for (const id of ceIds) {
			const ce = criteriaById.get(id);
			const w = Number(ce.weightInCourse) > 0 ? Number(ce.weightInCourse) : Number(ce.weightInRa) > 0 ? Number(ce.weightInRa) : 1;
			shares[ce.raId] = (shares[ce.raId] || 0) + w;
			ceUnitCount.add(ce.raId);
			total += w;
		}
		const avgSharePerCeUnit = ceUnitCount.size > 0 ? total / ceUnitCount.size : 1;
		for (const raId of explicitRaIds) if (!(raId in shares)) {
			shares[raId] = avgSharePerCeUnit;
			total += avgSharePerCeUnit;
		}
		if (total > 0) for (const k of Object.keys(shares)) shares[k] /= total;
		return shares;
	}
	for (const id of explicitRaIds) shares[id] = 1 / explicitRaIds.length;
	return shares;
}
//#endregion
exports.IMPLICIT_TOPIC_PREFIX = IMPLICIT_TOPIC_PREFIX;
exports.getActivityUnitShares = getActivityUnitShares;
exports.resolveActivityTermId = resolveActivityTermId;
exports.resolveTermTopicWeights = resolveTermTopicWeights;
exports.resolveTopicActivityWeights = resolveTopicActivityWeights;

//# sourceMappingURL=transversal.cjs.map