import { faculties, labels, universities } from './catalog.js';

export function normalize(value, language) {
  return value.trim().toLocaleLowerCase(language).normalize('NFC');
}

export function includesQuery(values, query, language) {
  const term = normalize(query, language);
  return values.some(value => normalize(value, language).includes(term));
}

export function searchWords(words, query, direction) {
  const column = direction === 'az' ? 0 : 1;
  return words.filter(row => includesQuery([row[column]], query, direction));
}

export function programValue(program, key) {
  return program[key];
}

// Catalog records carry Azerbaijani, Georgian and sometimes English names.
// Each search token may match a different field (e.g. a city and a program),
// while dictionary lookup keeps its single-language semantics.
export function matchesCatalogQuery(values, query, language) {
  const tokens = String(query).trim().split(/\s+/u).filter(Boolean);
  if (!tokens.length) return true;
  // Azerbaijani casing differs for I/İ. Georgian/English use the second
  // normalization, so a user's current interface language doesn't hide records.
  const locales = [...new Set([language, 'az', 'ka'])];
  const joined = values.filter(value => typeof value === 'string').join('\u0000');
  // Non-AZ lowercase of capital İ can contain a combining dot. Treat it as i
  // in the alternate English-style search path, without collapsing explicit ı.
  const fold = (value, locale) => locale === 'az' ? normalize(value, locale)
    : normalize(value, locale).replace(/i\u0307/g, 'i');
  const haystacks = locales.map(locale => fold(joined, locale));
  return tokens.every(token => locales.some((locale, index) =>
    haystacks[index].includes(fold(token, locale))));
}

function institutionSearchValues(university, includeCities = true) {
  return [
    university.title.az, university.title.ka, university.official, university.officialEn,
    ...(includeCities ? university.cities.flatMap(city => Object.values(labels[city] ?? {})) : [])
  ];
}

export function searchUniversity(university, query, language) {
  return matchesCatalogQuery(institutionSearchValues(university), query, language);
}

export function searchPrograms(candidates, query, filters, language) {
  const terms = Object.entries(filters).filter(([,value]) => Boolean(value));
  return candidates.filter(program =>
    terms.every(([key, value]) => value === programValue(program, key)) &&
    (!String(query).trim() || matchesCatalogQuery([
      ...institutionSearchValues(universities[program.university], false),
      ...Object.values(program.title), program.official, program.code,
      ...Object.values(faculties[program.faculty]?.title ?? {}),
      ...['city', 'degree', 'language'].flatMap(key => Object.values(labels[program[key]] ?? {}))
    ], query, language)));
}

export const advancedCatalogKeys = ['city', 'degree', 'language'];

export function programsWithinSelection(candidates, filters) {
  return candidates.filter(program => (!filters.university || program.university === filters.university) &&
    (!filters.faculty || program.faculty === filters.faculty));
}

export function normalizeCatalogFilters(candidates, filters, mode) {
  const next = {};
  if (mode !== 'institutions' && Object.hasOwn(universities, filters.university)) next.university = filters.university;
  if (mode !== 'programs') return next;
  if (next.university && Object.hasOwn(faculties, filters.faculty) &&
    faculties[filters.faculty].university === next.university) next.faculty = filters.faculty;
  const relevant = programsWithinSelection(candidates, next);
  for (const key of advancedCatalogKeys) {
    if (filters[key] && relevant.some(program => program[key] === filters[key])) next[key] = filters[key];
  }
  return next;
}

export const comparisonLimit = 3;

export function toggleComparison(candidates, selection, id) {
  const valid = new Set(candidates.map(program => program.id));
  const selected = [...new Set(selection)].filter(value => valid.has(value)).slice(0, comparisonLimit);
  if (selected.includes(id)) return selected.filter(value => value !== id);
  return valid.has(id) && selected.length < comparisonLimit ? [...selected, id] : selected;
}

export function score(questions, answers) {
  return questions.reduce((total, question, index) => total + Number(question.answer === answers[index]), 0);
}

export function parseRoute(hash) {
  const [page, id, extra] = hash.replace(/^#\/?/, '').split('/');
  if (!extra && !id && ['', 'lessons', 'path', 'tests', 'dictionary', 'universities', 'syllabus', 'panel'].includes(page)) {
    return { page: page || 'home' };
  }
  if (!extra && /^[a-z0-9_-]+$/.test(id || '') && ['lessons', 'universities', 'quiz'].includes(page)) {
    return { page, id };
  }
  return { page: 'missingPage' };
}
