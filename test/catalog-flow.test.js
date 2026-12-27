import test from 'node:test';
import assert from 'node:assert/strict';
import { faculties, programs, universities } from '../public/catalog.js';
import { matchesCatalogQuery, normalizeCatalogFilters, programsWithinSelection, searchPrograms, searchUniversity, toggleComparison } from '../public/model.js';
import { universityViews } from '../public/university-view.js';

const view = options => universityViews({
  lang: 'az', query: '', filters: {}, mode: 'programs', page: 0,
  context: {
    heading: (title, desc) => `<h1>${title}</h1><p>${desc || ''}</p>`,
    esc: value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    date: date => date, empty: key => `<p>${key}</p>`
  }, ...options
});

test('catalog accepts multilingual and multi-field queries independent of interface language', () => {
  for (const locale of ['az', 'ka']) {
    assert.ok(!searchPrograms(programs,'Бatumi',{},locale).some(p => p.id === 'bsu-finance'));
    for (const query of ['Batumi MALİYYƏ', 'MALIYYƏ Batumi', 'ფინანსები ბათუმი', 'ბათუმი ფინანსები', '1140135 maliyyə', 'maliyyə bakalavriat']) {
      assert.ok(searchPrograms(programs,query,{},locale).some(p => p.id === 'bsu-finance'),query);
    }
    assert.ok(searchUniversity(universities.u_114,'Batumi universitet',locale));
    assert.equal(matchesCatalogQuery(['two words','third'], 'words third', locale), true);
    assert.equal(matchesCatalogQuery(['two words','third'], 'words nonexistent', locale), false);
    assert.ok(matchesCatalogQuery(['İnformatika'], 'informatika', locale));
    assert.ok(matchesCatalogQuery(['İnformatika'], 'INFORMATIKA', locale));
    assert.ok(matchesCatalogQuery(['Iğdır'], 'ığdır', locale));
    assert.ok(matchesCatalogQuery(['Məlumat'], 'MƏLUMAT', locale));
    assert.equal(matchesCatalogQuery(['İnformatika'], 'ınformatika', locale), false);
  }
});

test('changing catalog mode or university removes hidden or invalid filters', () => {
  const selected = {university:'u_114', faculty:'u_114-econ', city:'batumi', degree:'bachelor', language:'ka'};
  assert.deepEqual(normalizeCatalogFilters(programs,selected,'institutions'), {});
  assert.deepEqual(normalizeCatalogFilters(programs,selected,'faculties'), {university:'u_114'});
  assert.deepEqual(normalizeCatalogFilters(programs,selected,'programs'), selected);
  const changed = normalizeCatalogFilters(programs,{...selected,university:'u_003'},'programs');
  assert.equal(changed.university,'u_003');
  assert.equal(changed.faculty,undefined);
  assert.equal(changed.city,undefined);
  assert.equal(changed.degree,'bachelor');
  assert.equal(normalizeCatalogFilters(programs,{faculty:'u_114-econ'},'programs').faculty,undefined);
  assert.ok(programsWithinSelection(programs,{university:'u_114',faculty:'u_114-econ'}).every(p => p.faculty === 'u_114-econ'));
  assert.ok(faculties['u_114-econ']);
});

test('comparison selection is unique, limited to three verified IDs and removable', () => {
  const ids = ['bsu-finance','gtu-architecture','cu-computer-science','gtu-informatics'];
  const selection = ids.reduce((current,id) => toggleComparison(programs,current,id),[]);
  assert.deepEqual(selection,ids.slice(0,3));
  assert.deepEqual(toggleComparison(programs,selection,'unknown'),selection);
  assert.deepEqual(toggleComparison(programs,selection,'gtu-architecture'),[ids[0],ids[2]]);
  assert.deepEqual(toggleComparison(programs,['unknown',ids[0],ids[0]],ids[1]),ids.slice(0,2));
});

test('bilingual catalog comparison preserves 2026-source status and unknown values', () => {
  const selection = ['bsu-finance','gtu-architecture','cu-computer-science'];
  for (const lang of ['az','ka']) {
    const html = view({lang,comparison:selection,comparisonOpen:true}).comparisonBox();
    assert.match(html, /<table class="comparison-table">/);
    assert.match(html, /#\/universities\/bsu-finance/);
    assert.match(html, /#\/universities\/gtu-architecture/);
    assert.match(html, /#\/universities\/cu-computer-science/);
    assert.match(html, /#page=550/);
    assert.match(html, /#page=628/);
    assert.match(html, /120 ECTS/);
    assert.match(html, /6990|6[\s,.]990/);
    assert.ok(!html.includes('undefined'));
    assert.ok(!html.includes('<td>0 GEL</td>'));
    assert.ok(html.includes(lang === 'az' ? 'Təsdiqlənməyib' : 'არ არის დადასტურებული'));
    assert.match(html, /aria-expanded="true"/);
    assert.match(html, /role="region"/);
    const closed = view({lang,comparison:selection,comparisonOpen:false}).comparisonBox();
    assert.ok(!closed.includes('comparison-table'));
    const detail = view({lang,comparison:selection,comparisonOpen:true}).programDetail(programs.find(p => p.id === 'gtu-architecture'),'');
    assert.match(detail, /data-compare-program="gtu-architecture"[^>]*aria-pressed="true"/);
    assert.ok(!detail.includes('<table class="comparison-table">'));
  }
});

test('catalog reset is present even for the clean institutions search and dynamically unhidden', () => {
  const initial = view({mode:'institutions'}).list();
  assert.match(initial, /data-action="reset-filters" hidden/);
  const filtered = view({mode:'institutions',query:'Batumi'}).list();
  assert.match(filtered, /data-action="reset-filters"\s*>/);
  assert.ok(!initial.includes('data-filter="university"'));
  assert.ok(view({mode:'programs',filters:{university:'u_114',faculty:'u_114-econ'}}).list().includes('data-filter="faculty"'));
});
