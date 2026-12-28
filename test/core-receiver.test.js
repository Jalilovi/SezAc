import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { lessons } from '../public/lessons.js';
import { continuityVersion, readSezAcContinuity, sezAcLessonLink, quizooReviewLessonLink } from '../public/core/v1/continuity.js';

const canonical = 'https://sezac.sezarlabs.com/public/';
const legacy = 'https://jalilovi.github.io/SezAc/public/';

test('vendored Core receiver is the exact audited v1.1.1 blob, wire version 1', () => {
  const bytes = readFileSync(new URL('../public/core/v1/continuity.js',import.meta.url));
  const sha = createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  assert.equal(sha,'2b112bb99314c5866cdc9545bf711f046733e7fc');
  assert.equal(continuityVersion,1);
  assert.ok(lessons.some(lesson=>lesson.id==='fractions'));
  assert.equal(sezAcLessonLink('math.fractions','az'),canonical+'?continuity=1&lang=az#/lessons/fractions');
  assert.equal(sezAcLessonLink('unknown','ka'),null);
});

test('canonical and legacy exact arrivals accept AZ and KA without assuming other locales', () => {
  for(const base of [canonical,legacy]) {
    for(const lang of ['az','ka']) assert.deepEqual(readSezAcContinuity(base+'?continuity=1&lang='+lang+'#/lessons/fractions'),{version:1,locale:lang});
    assert.deepEqual(readSezAcContinuity(base+'?continuity=1#/lessons/fractions'),{version:1,locale:null});
    assert.deepEqual(readSezAcContinuity(base+'?continuity=1&lang=tr#/lessons/fractions'),{version:1,locale:null});
  }
});

test('duplicate, unknown, unsupported topic and foreign arrival do not activate the contract', () => {
  for(const url of [
    canonical+'?continuity=1&continuity=1&lang=az#/lessons/fractions',
    canonical+'?continuity=1&lang=az&lang=ka#/lessons/fractions',
    canonical+'?continuity=1&lang=az&unrelated=1#/lessons/fractions',
    canonical+'?continuity=2&lang=az#/lessons/fractions',
    canonical+'?continuity=1&lang=az#/lessons/unknown',
    'https://sezac.sezarlabs.com/?continuity=1&lang=az#/lessons/fractions',
    'https://foreign.example/public/?continuity=1&lang=az#/lessons/fractions',
    'not-a-url'
  ]) assert.equal(readSezAcContinuity(url),null,url);
});

test('review link is only for closed wrong known topic evidence', () => {
  const known={phase:'closed',outcome:'wrong',questionId:'demo-m2',topicId:'math.fractions'};
  assert.equal(quizooReviewLessonLink(known,'ka'),canonical+'?continuity=1&lang=ka#/lessons/fractions');
  assert.equal(quizooReviewLessonLink({phase:'closed',outcome:'wrong',topicId:'math.fractions'},'ka'),null);
  assert.equal(quizooReviewLessonLink({...known,outcome:'correct'},'ka'),null);
  assert.equal(quizooReviewLessonLink({...known,phase:'open'},'ka'),null);
  assert.equal(quizooReviewLessonLink({...known,topicId:'unreviewed'},'ka'),null);
});
