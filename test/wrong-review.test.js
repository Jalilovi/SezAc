import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, reviews } from '../public/lessons.js';
import { learningProgress, rememberPractice, learningEvidence } from '../public/learning-progress.js';
import { missedIndexes, startWrongReview, chooseWrongReview, checkWrongReview, advanceWrongReview, wrongReviewScore } from '../public/wrong-review.js';
import { copy } from '../public/i18n.js';

test('only missed indexes are selected; all-correct and absent-result cases cannot start', () => {
  for (const lesson of [...lessons, ...reviews]) {
    const correct = lesson.questions.map(q => q.answer);
    assert.deepEqual(missedIndexes(lesson.questions, correct), []);
    assert.equal(startWrongReview(lesson.questions, correct, 'full-1'), null);
    const wrong = correct.map((x,i) => i % 2 === 0 ? (x + 1) % lesson.questions[i].options.length : x);
    assert.deepEqual(startWrongReview(lesson.questions, wrong, 'full-2').indexes, correct.flatMap((_,i)=>i%2===0?[i]:[]));
    assert.equal(startWrongReview(lesson.questions, wrong, undefined), null);
    assert.equal(startWrongReview(lesson.questions, wrong, ''), null);
  }
});

test('review steps reject invalid, missing or repeated answers and retain original indexes', () => {
  const questions=lessons[0].questions;
  const original=[0,2,0];
  let state=startWrongReview(questions, original,'full-1');
  assert.deepEqual(state.indexes,[0,2]);
  assert.equal(advanceWrongReview(state),state);
  assert.equal(checkWrongReview(state),state);
  for(const invalid of [-1,4,'1',NaN]) assert.equal(chooseWrongReview(state,invalid,questions),state);
  state=chooseWrongReview(state,1,questions);
  state=checkWrongReview(state);
  assert.deepEqual(state.answers,[1]);
  assert.equal(checkWrongReview(state),state);
  assert.equal(chooseWrongReview(state,0,questions),state);
  state=advanceWrongReview(state);
  assert.equal(state.step,1);
  assert.equal(state.selected,null);
  state=checkWrongReview(chooseWrongReview(state,0,questions));
  state=advanceWrongReview(state);
  assert.equal(state.complete,true);
  assert.equal(wrongReviewScore(state,questions),1);
  assert.equal(advanceWrongReview(state),state);
  assert.equal(checkWrongReview(state),state);
  assert.equal(chooseWrongReview(state,2,questions),state);
  assert.deepEqual(original,[0,2,0]);
});

test('supplemental review cannot replace the original progress evidence', () => {
  const lesson=lessons[0], original=[0,2,0], session=new Map();
  rememberPractice(session,null,lesson,{id:'full-only',score:1},'2026-12-28T00:00:00Z');
  let state=startWrongReview(lesson.questions,original,'full-only');
  for(const idx of state.indexes) {
    state=advanceWrongReview(checkWrongReview(chooseWrongReview(state,lesson.questions[idx].answer,lesson.questions)));
  }
  assert.equal(wrongReviewScore(state,lesson.questions),2);
  const evidence=learningEvidence(null,[],session);
  assert.deepEqual(evidence.map(row=>[row.id,row.score,row.total]),[['full-only',1,3]]);
  assert.equal(learningProgress(lessons,evidence).needsReview,1);
  assert.ok(Object.keys(copy).filter(key=>key.startsWith('wrongReview')).every(key=>copy[key].az&&copy[key].ka));
});
