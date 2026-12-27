import test from 'node:test';
import assert from 'node:assert/strict';
import { copy } from '../public/i18n.js';
import { lessons, reviews } from '../public/lessons.js';
import { syllabus } from '../public/syllabus-data.js';
import { checked, faculties, labels, mainGuide, programs, universities, words } from '../public/catalog.js';
import { includesQuery, parseRoute, score, searchPrograms, searchUniversity, searchWords } from '../public/model.js';

const bilingual = data => assert.ok(data.az.trim() && data.ka.trim());

test('navigation preserves deep links and rejects unfamiliar routes', () => {
  assert.deepEqual(parseRoute('#/lessons/linear-equations'), { page: 'lessons', id: 'linear-equations' });
  assert.deepEqual(parseRoute('#/universities/bsu-finance'), { page: 'universities', id: 'bsu-finance' });
  assert.deepEqual(parseRoute('#/quiz/percentages'), { page: 'quiz', id: 'percentages' });
  assert.deepEqual(parseRoute('#/missing'), { page: 'missingPage' });
  assert.deepEqual(parseRoute(''), { page: 'home' });
});

test('all lessons and questions have complete bilingual content and score consistently', () => {
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length);
  for (const lesson of lessons) {
    [lesson.title, lesson.summary, lesson.example, lesson.tip, ...lesson.notes].forEach(bilingual);
    assert.ok(lesson.questions.length >= 3);
    for (const question of lesson.questions) {
      [question.prompt, question.explanation, ...question.options].forEach(bilingual);
      assert.ok(question.answer >= 0 && question.answer < question.options.length);
    }
    const correct = lesson.questions.map(question => question.answer);
    assert.equal(score(lesson.questions, correct), lesson.questions.length);
    correct[0] = (correct[0] + 1) % lesson.questions[0].options.length;
    assert.equal(score(lesson.questions, correct), lesson.questions.length - 1);
  }
  Object.values(copy).forEach(bilingual);
  assert.ok(includesQuery(['Xətti tənliklər'], ' XƏTTİ ', 'az'));
  assert.ok(includesQuery(['წრფივი განტოლებები'], 'განტოლება'.slice(0, -1), 'ka'));
});

test('dictionary matches the selected language, including Azerbaijani capital letters', () => {
  assert.equal(searchWords(words, 'MƏKTƏB', 'az')[0][1], 'სკოლა');
  assert.equal(searchWords(words, ' სკოლა ', 'ka')[0][0], 'məktəb');
  assert.equal(searchWords(words, 'məktəb', 'ka').length, 0);
  assert.ok(words.every(row => (row.length === 4 || row.length === 5) && row.every(Boolean)));
});

test('catalog filters compose across institution, faculty, language, degree and city', () => {
  const filters = { university: 'u_003', faculty: 'u_003-ims', city: 'tbilisi', degree: 'bachelor', language: 'ka' };
  const candidates = searchPrograms(programs, 'İnformatika', filters, 'az');
  assert.ok(candidates.some(item => item.id === 'gtu-informatics'));
  assert.ok(candidates.every(item => item.faculty === filters.faculty && item.university === filters.university));
  for (const query of ['ფინანსები', 'MALİYYƏ', '1140135']) {
    assert.ok(searchPrograms(programs, query, { university: 'u_114', city: 'batumi' }, 'az').some(item => item.id === 'bsu-finance'));
  }
  assert.ok(searchUniversity(universities.eqe_215149248, 'Yeni Gürcü Universiteti', 'az'));
  assert.equal(searchPrograms(programs, '', { university: 'eqe_215149248' }, 'ka').length, 0);
  assert.equal(searchPrograms(programs, '', { university: 'u_181' }, 'ka').length, 0);
  assert.equal(searchPrograms(programs, 'ქართულ ენაში მომზადება', {}, 'ka').length, 0);
  assert.equal(searchPrograms(programs, '1+4', {}, 'az').length, 0);
});

test('catalog verifies every institution, faculty and program is bilingual and consistently keyed', () => {
  assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(programs.length, 680);
  assert.equal(Object.keys(universities).length, 60);
  assert.equal(Object.keys(faculties).length, 83);
  assert.equal(new Set(programs.map(program => program.id)).size, programs.length);
  assert.equal(new Set(programs.map(program => [program.university, program.title.ka, program.degree, program.language, program.city].join('|'))).size, programs.length);
  const national = programs.filter(item => item.page);
  assert.equal(national.length, 674);
  assert.equal(new Set(national.map(item => item.code)).size, national.length);
  assert.match(mainGuide, /^https:\/\/edu\.aris\.ge\//);
  for (const institution of Object.values(universities)) {
    bilingual(institution.title);
    assert.match(institution.number, /^\d{9}$/);
    assert.match(new URL(institution.source).hostname, /(^|\.)eqe\.ge$/);
  }
  for (const unit of Object.values(faculties)) {
    bilingual(unit.title);
    assert.ok(universities[unit.university]);
    assert.equal(new URL(unit.url).protocol, 'https:');
  }
  for (const program of programs) {
    bilingual(program.title);
    assert.ok(universities[program.university]);
    assert.ok(program.qualification);
    assert.ok(!/ქართულ ენაში მომზადება|ქართულის, როგორც მეორე ენისა|1\s*\+\s*4/.test(program.title.ka));
    if (program.faculty) assert.equal(faculties[program.faculty].university, program.university);
    for (const key of [program.degree, program.language, program.city].filter(Boolean)) bilingual(labels[key]);
    if (program.ects) assert.ok(program.creditSource?.startsWith('https://'));
    if (program.page) {
      assert.match(program.code, /^\d{7}$/);
      assert.ok(program.page >= 35 && program.page < 869);
      assert.ok(Number.isInteger(program.seats) && program.seats >= 0);
      assert.ok(program.exams.length >= 2);
      program.exams.forEach(([id]) => bilingual(labels[id]));
    }
  }
});

test('national fees and exams remain separate from October and university-only records', () => {
  const computing = programs.find(p => p.id === 'cu-computer-science');
  assert.equal(computing.fee, 6990);
  assert.equal(computing.seats, 35);
  assert.equal(computing.page, 628);
  assert.ok(computing.exams.some(exam => exam[0] === 'physics' && exam[2]));
  assert.equal(computing.ects, 180);
  assert.equal(computing.years, 3);
  bilingual(computing.completion);
  const gtu = programs.find(p => p.id === 'gtu-architecture');
  assert.equal(gtu.ects, 120);
  assert.equal(gtu.page, undefined);
  assert.equal(gtu.seats, undefined);
  assert.deepEqual(gtu.exams, []);
});

test('expanded practice, glossary and syllabus remain usable in both languages', () => {
  assert.equal(lessons.length, 44);
  assert.equal(lessons.reduce((total, lesson) => total + lesson.questions.length, 0), 132);
  assert.equal(reviews.length, 12);
  for (const review of reviews) {
    const group = lessons.filter(lesson => lesson.subject === review.subject);
    assert.deepEqual(review.questions, group.flatMap(lesson => lesson.questions));
    assert.ok(review.questions.length >= 6);
  }
  for (const language of ['az', 'ka']) {
    const index = language === 'az' ? 0 : 1;
    assert.equal(new Set(words.map(row => row[index])).size, words.length);
  }
  assert.equal(words.length, 102);
  assert.equal(syllabus.length, 14);
  assert.equal(syllabus.reduce((total, group) => total + group.topics.length, 0), 235);
  for (const group of syllabus) {
    bilingual(group.name);
    assert.ok(group.topics.every(topic => topic.length === 2 && topic.every(Boolean)));
    assert.ok(group.sources.length && group.sources.every(url => new URL(url).hostname.endsWith('naec.ge')));
  }
});

test('new faculties link to the correct institutions and postgraduate entries keep their admission scope', () => {
  assert.equal(searchPrograms(programs, '', { faculty: 'u_120-tech' }, 'ka').length, 3);
  assert.ok(searchPrograms(programs, 'სტომატოლოგ', { faculty: 'u_006-int' }, 'az').length >= 2);
  const postgrad = searchPrograms(programs, '', { faculty: 'u_120-business', degree: 'master' }, 'az');
  assert.equal(postgrad.length, 4);
  assert.ok(postgrad.every(program => !program.page && !program.exams.length && program.creditSource));
});

test('product boundaries preserve learning routes and point exam work to IPS', async () => {
  const { ipsDestinations } = await import('../public/product-links.js');
  const { readFileSync } = await import('node:fs');
  const page = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.deepEqual(ipsDestinations, {
    home: 'https://ips.sezarlabs.com/#/practice',
    quizzes: 'https://ips.sezarlabs.com/#/practice/naec/quizzes',
    exams: 'https://ips.sezarlabs.com/#/practice/naec/exams',
    simulation: 'https://ips.sezarlabs.com/#/practice/naec/simulation'
  });
  ['lessons', 'tests', 'dictionary', 'universities', 'syllabus', 'panel'].forEach(route => assert.deepEqual(parseRoute('#/'+route), {page: route}));
  ['ipsNav', 'ipsTitle', 'ipsBlurb', 'ipsQuizzes', 'ipsPapers', 'ipsSimulation'].forEach(key => bilingual(copy[key]));
  assert.match(page, /page === 'tests' \? examHandoff\(\) : ''/);
  assert.match(page, /link\('syllabus', 'studyGuide'/);
  assert.match(page, /link\('panel', 'progress'/);
});
