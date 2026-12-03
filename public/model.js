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

export function searchUniversity(university, query, language) {
  return includesQuery([
    university.title.az, university.title.ka, university.official, university.officialEn,
    ...university.cities.flatMap(city => Object.values(labels[city]))
  ], query, language);
}

export function searchPrograms(candidates, query, filters, language) {
  return candidates.filter(program =>
    Object.entries(filters).every(([key, value]) => !value || value === programValue(program, key)) &&
    (searchUniversity(universities[program.university], query, language) || includesQuery([
      ...Object.values(program.title), program.code || '',
      ...Object.values(faculties[program.faculty]?.title ?? {}),
      ...Object.values(labels[program.city] ?? {})
    ], query, language)));
}

export function score(questions, answers) {
  return questions.reduce((total, question, index) => total + Number(question.answer === answers[index]), 0);
}

export function parseRoute(hash) {
  const [page, id, extra] = hash.replace(/^#\/?/, '').split('/');
  if (!extra && !id && ['', 'lessons', 'tests', 'dictionary', 'universities', 'syllabus', 'panel'].includes(page)) {
    return { page: page || 'home' };
  }
  if (!extra && /^[a-z0-9_-]+$/.test(id || '') && ['lessons', 'universities', 'quiz'].includes(page)) {
    return { page, id };
  }
  return { page: 'missingPage' };
}
