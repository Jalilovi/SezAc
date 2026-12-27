import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, reviews } from '../public/lessons.js';
import { clearPreviousPractice, learningEvidence, learningProgress, rememberPractice } from '../public/learning-progress.js';
import { parseRoute } from '../public/model.js';
import { copy } from '../public/i18n.js';

const first = lessons[0];
const second = lessons[1];
const row = (lesson,score,total=lesson.questions.length,at='2026-12-27T14:00:00Z') =>
  ({lesson_id:lesson.id,score,total,created_at:at});
const item = (result,id) => result.units.flatMap(unit => unit.topics).find(topic => topic.lesson.id === id);

test('learning path preserves all 44 lesson IDs organized by real subject', () => {
  const result = learningProgress(lessons,[]);
  assert.equal(result.total,44);
  assert.equal(result.attempted,0);
  assert.equal(result.allCorrect,0);
  assert.equal(result.needsReview,0);
  assert.equal(result.next.lesson.id,first.id);
  assert.equal(result.units.length,new Set(lessons.map(lesson=>lesson.subject)).size);
  assert.deepEqual(new Set(result.units.flatMap(unit => unit.topics.map(topic => topic.lesson.id))),new Set(lessons.map(lesson=>lesson.id)));
  assert.deepEqual(parseRoute('#/path'),{page:'path'});
  for (const key of Object.keys(copy).filter(key=>key.startsWith('learning'))) assert.ok(copy[key].az && copy[key].ka);
});

test('latest direct-topic evidence wins, even if the newest attempt is worse', () => {
  const newer = '2026-12-27T14:01:00Z';
  const result = learningProgress(lessons,[row(first,1,3,newer),row(first,3),row(second,3)]);
  assert.equal(item(result,first.id).state,'needsReview');
  assert.equal(item(result,first.id).latest.score,1);
  assert.equal(item(result,second.id).state,'allCorrect');
  assert.equal(result.attempted,2);
  assert.equal(result.allCorrect,1);
  assert.equal(result.needsReview,1);
  assert.equal(result.next.lesson.id,first.id);
});

test('no aggregate review, unknown, malformed or different-version data creates topic progress', () => {
  const result = learningProgress(lessons,[
    row(reviews[0],reviews[0].questions.length), row(first,4,4), row(first,4,3),
    row(first,-1),row(first,2,3,'bad-date'),{lesson_id:'unknown',score:3,total:3,created_at:'2026-12-27T14:00:00Z'}
  ]);
  assert.equal(result.attempted,0);
  assert.equal(item(result,first.id).state,'notRecorded');
});

test('all correct on current three-question practices does not create new levels or stale recommendation', () => {
  const result=learningProgress(lessons,lessons.map(lesson => row(lesson,lesson.questions.length)));
  assert.equal(result.allCorrect,44);
  assert.equal(result.needsReview,0);
  assert.equal(result.next,null);
  assert.ok(!('mastered' in result));
});

test('session attempts remain separate for guest and distinct accounts and exclude aggregate reviews', () => {
  const session = new Map();
  rememberPractice(session,undefined,first,{id:'g1',score:1},'2026-12-27T14:00:00Z');
  rememberPractice(session,'user-a',second,{id:'a1',score:3},'2026-12-27T14:02:00Z');
  rememberPractice(session,'user-b',first,{id:'b1',score:2},'2026-12-27T14:03:00Z');
  rememberPractice(session,'user-a',reviews[0],{id:'a2',score:reviews[0].questions.length},'2026-12-27T14:04:00Z');
  assert.deepEqual(learningEvidence(undefined,[row(second,3)],session).map(a=>a.id),['g1']);
  assert.deepEqual(learningEvidence('user-a',[],session).map(a=>a.id),['a1']);
  assert.deepEqual(learningEvidence('user-b',[],session).map(a=>a.id),['b1']);
  assert.equal(learningEvidence('user-c',[],session).length,0);
  rememberPractice(session,undefined,first,{id:'g2',score:3},'2026-12-27T14:05:00Z');
  assert.equal(learningEvidence(undefined,[],session)[0].score,3);
  assert.equal(learningProgress(lessons,learningEvidence(undefined,[],session)).allCorrect,1);
});

test('identity transitions discard the prior session evidence, including completed guest results', () => {
  const session = new Map();
  rememberPractice(session,undefined,first,{id:'g1',score:2},'2026-12-27T14:00:00Z');
  clearPreviousPractice(session,undefined,'user-a');
  assert.equal(session.has(null),false);
  rememberPractice(session,'user-a',first,{id:'a1',score:1},'2026-12-27T14:01:00Z');
  clearPreviousPractice(session,'user-a','user-b');
  assert.equal(session.has('user-a'),false);
  rememberPractice(session,'user-b',first,{id:'b1',score:3},'2026-12-27T14:02:00Z');
  clearPreviousPractice(session,'user-b','user-b');
  assert.equal(learningEvidence('user-b',[],session).length,1);
  clearPreviousPractice(session,'user-b',undefined);
  assert.equal(session.size,0);
});
