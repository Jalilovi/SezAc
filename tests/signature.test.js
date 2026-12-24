import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowSignature } from '../public/signature.js';

const home = 'https://sezac.sezarlabs.com/public/';
const canShow = (href, flags = {}) => shouldShowSignature({ href, seen: false, hidden: false, reduced: false, ...flags });

test('signature appears only for a clean home entry', () => {
  assert.equal(canShow(home), true);
  assert.equal(canShow(home + '#/'), true);
  for (const suffix of ['#/panel', '#/quiz/test', '#/dictionary', '#access_token=example', '?code=example', '?continuity=1&lang=ka', '?error=denied', '?x=1']) {
    assert.equal(canShow(home + suffix), false, suffix);
  }
});
test('seen, hidden and reduced-motion visits bypass decorative signature', () => {
  for (const flags of [{ seen: '1' }, { hidden: true }, { reduced: true }]) {
    assert.equal(canShow(home, flags), false);
  }
});
