import type { LocaleDictionaries, MagranaLocale } from './types';

export interface CurricularGlossary {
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

const es: CurricularGlossary = {
  learningOutcome: 'Resultado de Aprendizaje',
  learningOutcomes: 'Resultados de Aprendizaje',
  learningOutcomeAbbr: 'RA',
  evaluationCriterion: 'Criterio de Evaluación',
  evaluationCriteria: 'Criterios de Evaluación',
  evaluationCriterionAbbr: 'CE',
  specificCompetence: 'Competencia Específica',
  specificCompetences: 'Competencias Específicas',
  term: 'Trimestre',
  evaluationPeriod: 'Evaluación',
  academicYear: 'Curso Académico',
  subject: 'Asignatura',
  group: 'Grupo',
  rubric: 'Rúbrica',
  rubrics: 'Rúbricas',
  grade: 'Calificación',
  grades: 'Calificaciones',
  average: 'Media',
  passed: 'Aprobado',
  failed: 'Suspenso',
  recovery: 'Recuperación',
  attendance: 'Asistencia',
  present: 'Presente',
  unjustifiedAbsence: 'Falta injustificada',
  justifiedAbsence: 'Falta justificada',
  late: 'Retraso',
  incident: 'Incidencia',
  positive: 'Positivo',
  classroomDiary: 'Diario de aula',
  student: 'Alumno/a',
  students: 'Alumnado',
  teacher: 'Docente',
};

const ca: CurricularGlossary = {
  learningOutcome: "Resultat d'Aprenentatge",
  learningOutcomes: "Resultats d'Aprenentatge",
  learningOutcomeAbbr: 'RA',
  evaluationCriterion: "Criteri d'Avaluació",
  evaluationCriteria: "Criteris d'Avaluació",
  evaluationCriterionAbbr: 'CA',
  specificCompetence: 'Competència Específica',
  specificCompetences: 'Competències Específiques',
  term: 'Trimestre',
  evaluationPeriod: 'Avaluació',
  academicYear: 'Curs Acadèmic',
  subject: 'Matèria / Mòdul',
  group: 'Grup',
  rubric: 'Rúbrica',
  rubrics: 'Rúbriques',
  grade: 'Qualificació',
  grades: 'Qualificacions',
  average: 'Mitjana',
  passed: 'Aprovat',
  failed: 'Suspès',
  recovery: 'Recuperació',
  attendance: 'Assistència',
  present: 'Present',
  unjustifiedAbsence: 'Falta injustificada',
  justifiedAbsence: 'Falta justificada',
  late: 'Retard',
  incident: 'Incidència',
  positive: 'Positiu',
  classroomDiary: "Diari d'aula",
  student: 'Alumne/a',
  students: 'Alumnat',
  teacher: 'Docent',
};

const va: CurricularGlossary = {
  ...ca,
  failed: 'Suspés',
  subject: 'Assignatura / Mòdul',
};

const gl: CurricularGlossary = {
  learningOutcome: 'Resultado de Aprendizaxe',
  learningOutcomes: 'Resultados de Aprendizaxe',
  learningOutcomeAbbr: 'RA',
  evaluationCriterion: 'Criterio de Avaliación',
  evaluationCriteria: 'Criterios de Avaliación',
  evaluationCriterionAbbr: 'CA',
  specificCompetence: 'Competencia Específica',
  specificCompetences: 'Competencias Específicas',
  term: 'Trimestre',
  evaluationPeriod: 'Avaliación',
  academicYear: 'Curso Académico',
  subject: 'Materia / Módulo',
  group: 'Grupo',
  rubric: 'Rúbrica',
  rubrics: 'Rúbricas',
  grade: 'Cualificación',
  grades: 'Cualificacións',
  average: 'Media',
  passed: 'Aprobado',
  failed: 'Suspenso',
  recovery: 'Recuperación',
  attendance: 'Asistencia',
  present: 'Presente',
  unjustifiedAbsence: 'Falta inxustificada',
  justifiedAbsence: 'Falta xustificada',
  late: 'Atraso',
  incident: 'Incidencia',
  positive: 'Positivo',
  classroomDiary: 'Diario de aula',
  student: 'Alumno/a',
  students: 'Alumnado',
  teacher: 'Docente',
};

const eu: CurricularGlossary = {
  learningOutcome: 'Ikaskuntza-emaitza',
  learningOutcomes: 'Ikaskuntza-emaitzak',
  learningOutcomeAbbr: 'IE',
  evaluationCriterion: 'Ebaluazio-irizpidea',
  evaluationCriteria: 'Ebaluazio-irizpideak',
  evaluationCriterionAbbr: 'EI',
  specificCompetence: 'Konpetentzia Espezifikoa',
  specificCompetences: 'Konpetentzia Espezifikoak',
  term: 'Hiruhilekoa',
  evaluationPeriod: 'Ebaluazioa',
  academicYear: 'Ikasturtea',
  subject: 'Ikasgaia / Modulua',
  group: 'Taldea',
  rubric: 'Errubrika',
  rubrics: 'Errubrikak',
  grade: 'Kalifikazioa',
  grades: 'Kalifikazioak',
  average: 'Batez bestekoa',
  passed: 'Gainditua',
  failed: 'Gainditu gabea',
  recovery: 'Berreskurapena',
  attendance: 'Asistentzia',
  present: 'Bertaratua',
  unjustifiedAbsence: 'Justifikatu gabeko falta',
  justifiedAbsence: 'Justifikatutako falta',
  late: 'Atzerapena',
  incident: 'Gertakaria',
  positive: 'Positiboa',
  classroomDiary: 'Gelako egunkaria',
  student: 'Ikaslea',
  students: 'Ikasleak',
  teacher: 'Irakaslea',
};

export const CURRICULAR_GLOSSARY: Record<MagranaLocale, CurricularGlossary> = {
  es,
  ca,
  va,
  gl,
  eu,
};

export function getCurricularGlossary(locale: MagranaLocale = 'es'): CurricularGlossary {
  return CURRICULAR_GLOSSARY[locale] || CURRICULAR_GLOSSARY.es;
}

export interface DictionaryCheckIssue {
  locale: MagranaLocale;
  key: string;
  reason: 'missing' | 'empty' | 'unknown_override';
}

/**
 * Validates that every key in `es` exists and is non-empty in `ca`, `gl`, `eu`,
 * and that any key overridden in `va` is a valid key from `es`.
 */
export function checkLocaleDictionaries(dictionaries: LocaleDictionaries): DictionaryCheckIssue[] {
  const issues: DictionaryCheckIssue[] = [];
  const esDict = dictionaries.es || {};
  const esKeys = Object.keys(esDict);
  const esKeySet = new Set(esKeys);

  for (const loc of ['ca', 'gl', 'eu'] as const) {
    const dict = dictionaries[loc] || {};
    for (const key of esKeys) {
      const val = dict[key];
      if (val === undefined) {
        issues.push({ locale: loc, key, reason: 'missing' });
      } else if (!val.trim()) {
        issues.push({ locale: loc, key, reason: 'empty' });
      }
    }
  }

  const vaDict = dictionaries.va || {};
  for (const [key, val] of Object.entries(vaDict)) {
    if (!esKeySet.has(key)) {
      issues.push({ locale: 'va', key, reason: 'unknown_override' });
    } else if (!val.trim()) {
      issues.push({ locale: 'va', key, reason: 'empty' });
    }
  }

  return issues;
}
