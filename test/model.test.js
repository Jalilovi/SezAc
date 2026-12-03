import test from 'node:test';
import assert from 'node:assert/strict';
import { copy } from '../public/i18n.js';
import { lessons } from '../public/lessons.js';
import { checked, labels, programs, universities, words } from '../public/catalog.js';
import { includesQuery, parseRoute, score, searchPrograms, searchWords } from '../public/model.js';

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
  assert.ok(words.every(row => row.length === 4 && row.every(Boolean)));
});

test('catalog filters compose and program names can be searched in either language', () => {
  assert.equal(searchPrograms(programs, '', {
    city: 'tbilisi', degree: 'bachelor', field: 'computing', language: 'ka', university: 'gtu'
  }, 'az').length, 2);
  assert.deepEqual(searchPrograms(programs, 'ფინანსები', { city: 'batumi' }, 'az').map(item => item.id), ['bsu-finance']);
  assert.equal(searchPrograms(programs, '', { university: 'cu', language: 'ka' }, 'ka').length, 0);
  assert.equal(searchPrograms(programs, 'Economics', { language: 'en' }, 'ka')[0].id, 'cu-economics');
});

test('catalog records point to official HTTPS sources and have valid filter keys', () => {
  assert.match(checked, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Set(programs.map(program => program.id)).size, programs.length);
  for (const program of programs) {
    bilingual(program.title);
    bilingual(universities[program.university].title);
    for (const key of [program.degree, program.field, program.language]) bilingual(labels[key]);
    for (const url of [program.source, program.admission, program.feeSource].filter(Boolean)) {
      assert.match(new URL(url).hostname, /(^|\.)(?:gtu\.ge|(?:cu|bsu)\.edu\.ge)$/);
      assert.equal(new URL(url).protocol, 'https:');
    }
  }
});
