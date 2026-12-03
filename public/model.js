import { labels, universities } from './catalog.js';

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
  return key === 'city' ? universities[program.university].city : program[key];
}

export function searchPrograms(programs, query, filters, language) {
  return programs.filter(program => {
    const university = universities[program.university];
    const names = [
      program.title.az, program.title.ka, program.official,
      university.title.az, university.title.ka, university.official,
      ...Object.values(labels[university.city])
    ];
    return includesQuery(names, query, language) &&
      Object.entries(filters).every(([key, value]) => !value || value === programValue(program, key));
  });
}

export function score(questions, answers) {
  return questions.reduce((total, question, index) => total + Number(question.answer === answers[index]), 0);
}

export function parseRoute(hash) {
  const [page, id, extra] = hash.replace(/^#\/?/, '').split('/');
  if (!extra && !id && ['', 'lessons', 'tests', 'dictionary', 'universities', 'panel'].includes(page)) {
    return { page: page || 'home' };
  }
  if (!extra && /^[a-z0-9-]+$/.test(id || '') && ['lessons', 'universities', 'quiz'].includes(page)) {
    return { page, id };
  }
  return { page: 'missingPage' };
}
