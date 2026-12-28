import { startSignature } from './signature.js';
import { readSezAcContinuity } from './core/v1/continuity.js';
import { copy } from './i18n.js';
import { ipsAccountDestination, ipsDestinations } from './product-links.js';
import { lessons, reviews } from './lessons.js';
import { faculties, universities, programs, words } from './catalog.js';
import { syllabus } from './syllabus-data.js';
import { universityViews } from './university-view.js';
import { clearPreviousPractice, learningEvidence, learningProgress, rememberPractice } from './learning-progress.js';
import { icon } from './icons.js';
import { missedIndexes, startWrongReview, chooseWrongReview, checkWrongReview, advanceWrongReview, wrongReviewScore } from './wrong-review.js';
import { includesQuery, normalizeCatalogFilters, parseRoute, score, searchWords, toggleComparison } from './model.js';
import { accountConfigured, needsAccount, googleSignIn, openAccount, readStudent, recordAttempt, setBookmark, signOut } from './account.js';

const main = document.querySelector('#main');
const header = document.querySelector('#header');
const footer = document.querySelector('#footer');
const status = document.querySelector('#status');
const allTests = [...reviews, ...lessons];
const subjectsAvailable = [...new Set(lessons.map(lesson => lesson.subject))];
const sections = [
  ['lessons', 'book', 'green', lessons.length, 'lessonCount'],
  ['tests', 'test', 'gold', allTests.length, 'testCount'],
  ['dictionary', 'translate', 'blue', words.length, 'wordCount'],
  ['universities', 'campus', 'violet', programs.length, 'programCount']
];
let filters = {};
let catalogMode = 'institutions';
let catalogPage = 0;
let comparison = [];
let comparisonOpen = false;
let comparisonFocus = false;
const queries = { lessons: '', tests: '', dictionary: '', universities: '' };
const subjects = { lessons: '', tests: '', dictionary: '' };
const quizzes = new Map();
const practiceSession = new Map();
const arrival = new URL(window.location.href);
const signatureArrival = arrival.href;
const continuity = readSezAcContinuity(arrival);
// The marker is one-time navigation metadata, not an identity or preference.
// Remove its fields even when the receiver rejects the contract; unrelated
// query values (including the existing OAuth callback) are not consumed.
if (arrival.searchParams.has('continuity')) {
  arrival.searchParams.delete('continuity');
  arrival.searchParams.delete('lang');
  history.replaceState(history.state, '', arrival);
}
const savedLanguage = localStorage.getItem('sezac-language') === 'ka' ? 'ka' : 'az';
let lang = continuity?.locale ?? savedLanguage;
let direction = lang;
let mobileOpen = false;
let route = parseRoute(location.hash);
let user = null;
let student = { attempts: [], saved: new Set() };
let authState = accountConfigured ? 'authLoading' : 'authUnconfigured';
let dataState = '';
let authBusy = false;
let authStarted = false;
let authInitialization;
let bookmarkBusy = false;
let feedback = '';
let requestNumber = 0;
let returnAfterLogin = '';
let hasRendered = false;

const t = key => copy[key][lang];
const l = value => value[lang];
const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const href = (page, id) => `#/${page === 'home' ? '' : page}${id ? '/' + id : ''}`;
const count = (value, key) => `${value} ${t(key)}`;
const chapterTitle = item => item.topics ? t(item.subject) + ' · ' + t('reviewQuiz') : l(item.title);
const chapterSummary = item => item.topics ? t('reviewQuizBlurb') : l(item.summary);
const quizBackLink = item => item.topics ? link('tests', 'backTests', 'back-link') : link('lessons', 'openLesson', 'back-link', item.id);
const date = value => new Intl.DateTimeFormat('en-GB', {
  day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Tbilisi'
}).format(new Date(value));

function link(page, key, classes = 'button', id) {
  return `<a class="${classes}" href="${href(page, id)}">${t(key)}</a>`;
}

function ipsLink(destination, key, classes = 'button') {
  return `<a class="${classes}" href="${destination === 'account' ? ipsAccountDestination : ipsDestinations[destination]}" rel="noreferrer">${t(key)}</a>`;
}

function examHandoff() {
  return `<section class="exam-handoff" aria-labelledby="exam-handoff-title">
    <div><h2 id="exam-handoff-title">${t('ipsTitle')}</h2><p>${t('ipsBlurb')}</p></div>
    <div class="actions">${ipsLink('quizzes', 'ipsQuizzes')}${ipsLink('exams', 'ipsPapers')}${ipsLink('simulation', 'ipsSimulation')}</div>
  </section>`;
}

function action(name, key, classes = 'button', disabled = false) {
  return `<button class="${classes}" type="button" data-action="${name}" ${disabled ? 'disabled' : ''}>${t(key)}</button>`;
}

function message(key, style = '') {
  return key ? `<p class="notice ${style}" role="${style === 'error' ? 'alert' : 'status'}">${t(key)}</p>` : '';
}

function heading(title, description) {
  return `<div class="page-heading"><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</div>`;
}

function empty(detail, title = 'noResults') {
  return `<div class="empty"><strong>${t(title)}</strong><p>${t(detail)}</p></div>`;
}

function renderHeader() {
  const sectionNames = ['home', ...sections.map(([name]) => name)];
  const active = route.page === 'quiz' ? 'tests' : route.page === 'path' ? 'lessons' : route.page;
  header.innerHTML = `<div class="shell header-inner">
    <a class="brand" href="#/" aria-label="SezAc — ${t('home')}"><img src="./assets/logo.svg" width="42" height="42" alt=""><span>SezAc<span>.</span></span></a>
    <nav id="primary-nav" class="${mobileOpen ? 'expanded' : ''}" aria-label="${t('nav')}">
      ${sectionNames.map(key => `<a href="${href(key)}" ${key === active ? 'aria-current="page"' : ''}>${t(key)}</a>`).join('')}
      ${ipsLink('home', 'ipsNav', 'ips-nav-link')}
    </nav>
    <div class="header-actions">
      <div class="language" role="group" aria-label="${t('language')}">${icon('globe', 17)}
        <button type="button" data-language="az" aria-pressed="${lang === 'az'}" aria-label="AZ — Azərbaycanca" lang="az">AZ</button>
        <button type="button" data-language="ka" aria-pressed="${lang === 'ka'}" aria-label="KA — ქართული" lang="ka">KA</button>
      </div>
      <a class="account-link" href="#/panel" aria-current="${route.page === 'panel' ? 'page' : 'false'}" aria-label="${t(user ? 'panel' : 'signIn')}">
        ${icon('user', 18)}<span>${t(user ? 'panel' : 'signIn')}</span>
      </a>
      <button type="button" class="mobile-toggle" data-action="menu" aria-label="${t('menu')}" aria-controls="primary-nav" aria-expanded="${mobileOpen}">${icon(mobileOpen ? 'cross' : 'menu', 23)}</button>
    </div>
  </div>`;
}

function home() {
  return `<section class="hero">
    <div class="hero-art" aria-hidden="true"></div>
    <div class="hero-content">
      <p class="hero-label">${t('heroLabel')}</p>
      <h1>${t('heroFirst')}<br><span>${t('heroLast')}</span></h1>
      <p class="hero-description">${t('description')}</p>
      <div class="actions">${link('path', 'start', 'button hero-button')}${link('universities', 'discover', 'button hero-secondary')}</div>
    </div>
  </section>
  <section class="resource-section">
    <h2>${t('resources')}</h2>
    <div class="resource-grid">${sections.map(([key, symbol, color, size, unit]) => `
      <a class="resource-card" href="${href(key)}">
        <span class="card-top"><span class="symbol ${color}">${icon(symbol, 25)}</span><span class="card-count">${count(size, unit)}</span></span>
        <h3>${t(key)}</h3><p>${t(key + 'Blurb')}</p>
      </a>`).join('')}</div>
    <div class="actions learning-links">${link('path', 'learningPath', 'button')}${link('syllabus', 'studyGuide', 'button')}${link('panel', 'progress', 'button')}</div>
  </section>
  ${examHandoff()}`;
}

function searchField(page, key) {
  return `<label class="searchbox"><span class="visually-hidden">${t(key)}</span>${icon('search', 20)}
    <input type="search" data-query="${page}" value="${esc(queries[page])}" placeholder="${t(key)}" autocomplete="off">
  </label>`;
}

function lessonList(page) {
  const subjectChips = ['', ...subjectsAvailable].map(subject => `<button type="button" data-subject="${subject}" aria-pressed="${subjects[page] === subject}">${t(subject || 'all')}</button>`).join('');
  return `${heading(t(page), t(page + 'Blurb'))}
    <div class="list-toolbar">${searchField(page, 'searchLessons')}
      <div class="actions">${link('path','learningPath','button')}${link('syllabus', 'studyGuide', 'button')}</div>
    </div>
    <div class="chips learning-filters lesson-filters-desktop" role="group" aria-label="${t('topics')}">${subjectChips}</div>
    <details class="lesson-filter-disclosure">
      <summary><span>${t('filters')}</span><strong data-current-subject>${t(subjects[page] || 'all')}</strong></summary>
      <div class="chips learning-filters" role="group" aria-label="${t('topics')}">${subjectChips}</div>
    </details>
    <div id="results">${lessonResults(page)}</div>
    ${page === 'tests' ? examHandoff() : ''}`;
}

function lessonResults(page) {
  const entries = page === 'tests' ? allTests : lessons;
  const matches = entries.filter(item => (!subjects[page] || subjects[page] === item.subject) &&
    includesQuery([chapterTitle(item), chapterSummary(item), t(item.subject), ...(item.topics || []).map(l)], queries[page], lang));
  if (!matches.length) return empty('tryFilters');
  return `<p class="result-count">${count(matches.length, page === 'tests' ? 'testCount' : 'lessonCount')}</p>
    <div class="listing">${matches.map(item => `<article class="tile">
      <div class="card-top"><span class="symbol ${item.color}">${icon(item.icon)}</span><span class="tag">${t(item.subject)}</span></div>
      <h2>${chapterTitle(item)}</h2><p>${chapterSummary(item)}</p>
      <div class="tile-bottom"><span>${page === 'tests' ? count(item.questions.length, 'questions') : count(item.minutes, 'minutes')}</span>
        ${link(page === 'tests' ? 'quiz' : 'lessons', page === 'tests' ? 'beginTest' : 'openLesson', 'text-link', item.id)}
      </div>
    </article>`).join('')}</div>`;
}

function learningPath() {
  const progress = learningProgress(lessons, learningEvidence(user?.id, student.attempts, practiceSession));
  const next = progress.next;
  const statusKey = state => ({notRecorded:'learningNoResult', allCorrect:'learningFull', needsReview:'learningReview'})[state];
  const labelTopic = topic => `<span class="path-status path-status--${topic.state}" data-topic-state="${topic.state}">${t(statusKey(topic.state))}${topic.latest ? ` · ${topic.latest.score}/${topic.latest.total}` : ''}</span>`;
  const practiceLink = (topic, primary = false) => topic.latest ? `<button class="button path-practice${primary ? ' primary' : ''}" type="button" data-path-practice="${esc(topic.lesson.id)}" aria-label="${t('learningPracticeAgain')}: ${esc(l(topic.lesson.title))}">${t('learningPracticeAgain')}</button>`
    : `<a class="button path-practice${primary ? ' primary' : ''}" href="${href('quiz',topic.lesson.id)}" aria-label="${t('beginTest')}: ${esc(l(topic.lesson.title))}">${t('beginTest')}</a>`;
  const lessonLink = (topic, cls='button') => `<a class="${cls}" href="${href('lessons',topic.lesson.id)}" aria-label="${t('openLesson')}: ${esc(l(topic.lesson.title))}">${t('openLesson')}</a>`;
  return `${heading(t('learningPath'), t('learningPathIntro'))}
    <div class="learning-path-tools actions">${link('lessons','backLessons','button')}${link('dictionary','dictionary','button')}${link('syllabus','studyGuide','button')}</div>
    <section class="path-summary" aria-labelledby="path-summary-title">
      <h2 id="path-summary-title">${t('progress')}</h2>
      <div class="path-metrics">
        <div><span>${t('learningTopicAttempts')}</span><strong data-progress-attempted>${progress.attempted}/${progress.total}</strong></div>
        <div><span>${t('learningFull')}</span><strong data-progress-full>${progress.allCorrect}</strong></div>
        <div><span>${t('learningReviewCount')}</span><strong data-progress-review>${progress.needsReview}</strong></div>
      </div>
      <progress aria-label="${t('learningTopicAttempts')}" value="${progress.attempted}" max="${progress.total}"></progress>
      <p class="path-note">${t('learningEvidenceNote')}</p>
      <p class="path-note">${t(user ? 'learningAccountNote' : 'learningSessionNote')}</p>
      ${user ? message(dataState, dataState === 'dataError' ? 'error' : '') : ''}
    </section>
    <section class="path-next" aria-labelledby="path-next-heading">
      <div class="path-next-copy"><p class="path-kicker">${t(next?.state === 'needsReview' ? 'learningSuggestedReview' : next ? 'learningNext' : 'progress')}</p>
      ${next ? `<h2 id="path-next-heading">${esc(l(next.lesson.title))}</h2><p>${esc(l(next.lesson.summary))}</p>${labelTopic(next)}` :
        `<h2 id="path-next-heading">${t('learningAllDone')}</h2>`}</div>
      ${next ? `<div class="actions">${next.state === 'needsReview' ? practiceLink(next,true) + lessonLink(next) : lessonLink(next,'button primary') + practiceLink(next)}</div>` : ''}
    </section>
    <section class="path-unit-section" aria-labelledby="path-unit-heading"><h2 id="path-unit-heading">${t('learningUnit')}</h2>
      <p class="path-note">${t('learningUnitNote')}</p>
      <div class="path-units">${progress.units.map(unit => `<details class="path-unit" data-path-unit="${esc(unit.subject)}">
        <summary><span>${t(unit.subject)}</span><span class="tag" aria-label="${t('learningTopicAttempts')}: ${unit.attempted}/${unit.total}">${unit.attempted}/${unit.total}</span></summary>
        <ul class="path-topics">${unit.topics.map(topic => `<li data-path-topic="${esc(topic.lesson.id)}">
          <div><a class="text-link" href="${href('lessons',topic.lesson.id)}">${esc(l(topic.lesson.title))}</a>${labelTopic(topic)}</div>
          <div class="actions">${practiceLink(topic)}</div>
        </li>`).join('')}</ul>
      </details>`).join('')}</div>
    </section>`;
}

function studyGuidePage() {
  return `${link('lessons', 'backLessons', 'back-link')}
    ${heading(t('studyGuide'), t('studyGuideIntro'))}
    ${examHandoff()}
    <div class="syllabus-list">${syllabus.map(group => `<details class="reading-body">
      <summary>${esc(l(group.name))} <span class="tag">${group.topics.length} ${t('topics')}</span></summary>
      ${group.preparation ? `<p>${t('prepTrack')}</p>` : ''}
      <ul>${group.topics.map(topic => `<li>${esc(topic[lang === 'az' ? 0 : 1])}</li>`).join('')}</ul>
      <div class="actions">${group.sources.map((url, index) => `<a class="text-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${t('studyGuideSource')}${group.sources.length > 1 ? ' ' + (index + 1) : ''}</a>`).join('')}</div>
    </details>`).join('')}</div>`;
}

function lessonDetail(lesson) {
  if (!lesson) return missingPage();
  return `<article class="reading">
    ${link('lessons', 'backLessons', 'back-link')}
    <div class="meta"><span class="tag">${t(lesson.subject)}</span> ${icon('clock', 16)} ${count(lesson.minutes, 'minutes')}</div>
    ${heading(l(lesson.title), l(lesson.summary))}
    <div class="reading-body">
      ${lesson.notes.map(note => `<p>${esc(l(note))}</p>`).join('')}
      <div class="worked"><h2>${t('example')}</h2><p>${esc(l(lesson.example))}</p></div>
      <h2>${t('remember')}</h2><p>${esc(l(lesson.tip))}</p>
      <div class="actions">${link('quiz', 'beginTest', 'button primary', lesson.id)}</div>
    </div>
  </article>`;
}

function getQuiz(lesson) {
  if (!quizzes.has(lesson.id)) quizzes.set(lesson.id, { step: 0, answers: [], result: null, validation: false });
  return quizzes.get(lesson.id);
}

function quizPage(lesson) {
  if (!lesson) return missingPage();
  const quiz = getQuiz(lesson);
  const { step, answers, result, validation } = quiz;
  const { questions } = lesson;
  if (result) return quiz.wrongReview?.resultId === result.id ? wrongReviewPage(lesson, quiz) : quizResult(lesson, quiz);
  const question = questions[step];
  return `<section class="reading">
    ${quizBackLink(lesson)}
    ${heading(chapterTitle(lesson))}
    <form id="quiz-form" class="quiz-card">
      <div class="quiz-progress"><span>${t('question')} ${step + 1} / ${questions.length}</span>
        <progress aria-label="${t('progress')}" value="${step + 1}" max="${questions.length}"></progress></div>
      <fieldset ${validation ? 'aria-describedby="quiz-validation"' : ''}>
        <legend>${esc(l(question.prompt))}</legend>
        <div class="choices">${question.options.map((option, index) => `
          <label class="choice"><input type="radio" name="answer" value="${index}" ${answers[step] === index ? 'checked' : ''}>
            <span>${esc(l(option))}</span></label>`).join('')}</div>
      </fieldset>
      ${validation ? `<p id="quiz-validation" class="notice error" role="alert">${t('choose')}</p>` : ''}
      <div class="actions quiz-actions">
        ${step ? action('quiz-back', 'previous') : ''}
        <button class="button primary" type="submit">${t(step + 1 === questions.length ? 'finish' : 'next')}</button>
      </div>
    </form>
  </section>`;
}

function quizResult(lesson, quiz) {
  const { answers, result } = quiz;
  const total = lesson.questions.length;
  const wrongCount = missedIndexes(lesson.questions, answers).length;
  const retryBlocked = result.saving || (result.error && user?.id === result.owner);
  return `<section class="reading">
    ${quizBackLink(lesson)}
    ${heading(t('result'), chapterTitle(lesson))}
    <div class="score-card">
      <div class="score-value">${result.score}<span> / ${total}</span></div>
      <div class="score-info"><span>${result.score} ${t('correct')}</span><span>${total - result.score} ${t('incorrect')}</span></div>
      <div class="actions">${action('quiz-retry', 'retry', wrongCount ? 'button' : 'button primary', retryBlocked)}${link('path','learningPath')}${link('tests', 'tests')}</div>
      ${retryBlocked ? `<p class="wrong-review-evidence">${t('wrongReviewLock')}</p>` : ''}
      ${result.saving ? message('saving') : ''}
      ${result.saved ? message('savedAttempt', 'success') : ''}
      ${result.error && user?.id === result.owner ? message('dataError', 'error') + action('save-attempt', 'saveAttempt') : ''}
    </div>
    ${wrongCount ? `<section class="wrong-review-callout" aria-labelledby="wrong-review-callout-title">
      <div class="wrong-review-copy"><span class="tag">${wrongCount} ${t('questions')}</span><h2 id="wrong-review-callout-title">${t('wrongReviewTitle')}</h2>
      <p>${t('wrongReviewIntro')}</p></div>
      ${action('wrong-review-start', 'wrongReviewStart', 'button primary')}
    </section>` : ''}
    <h2 class="review-title">${t('review')}</h2>
    <div class="review">${lesson.questions.map((question, index) => {
      const correct = question.answer === answers[index];
      return `<article class="answer-card"><span class="result-mark ${correct ? 'right' : 'wrong'}">${icon(correct ? 'check' : 'cross', 17)} ${t(correct ? 'correct' : 'incorrect')}</span>
        <h3>${index + 1}. ${esc(l(question.prompt))}</h3>
        <p><strong>${t('yours')}</strong> · ${esc(l(question.options[answers[index]]))}</p>
        ${correct ? '' : `<p><strong>${t('right')}</strong> · ${esc(l(question.options[question.answer]))}</p>`}
        <p>${esc(l(question.explanation))}</p>
      </article>`;
    }).join('')}</div>
  </section>`;
}

function wrongReviewPage(lesson, quiz) {
  const state = quiz.wrongReview;
  const total = state.indexes.length;
  const back = action('wrong-review-exit','wrongReviewBack','button secondary');
  if (state.complete) {
    const correct = wrongReviewScore(state, lesson.questions);
    return `<section class="reading wrong-review">
      ${heading(t('wrongReviewDone'), chapterTitle(lesson))}
      <div class="score-card"><p class="wrong-review-kicker">${t('wrongReviewTitle')}</p>
        <div class="score-value">${correct}<span> / ${total}</span></div>
        <div class="score-info"><span>${correct} ${t('correct')}</span><span>${total-correct} ${t('incorrect')}</span></div>
        <p class="wrong-review-evidence">${t('wrongReviewNote')}</p>
        <div class="actions">${back}${action('wrong-review-start','wrongReviewRepeat')}</div>
      </div>
    </section>`;
  }
  const originalIndex = state.indexes[state.step];
  const question = lesson.questions[originalIndex];
  const correct = state.checked && state.selected === question.answer;
  return `<section class="reading wrong-review">
    ${heading(t('wrongReviewTitle'), chapterTitle(lesson))}
    <p class="wrong-review-evidence">${t('wrongReviewNote')}</p>
    <form id="wrong-review-form" class="quiz-card">
      <div class="quiz-progress"><span>${t('question')} ${state.step+1} / ${total}</span>
        <progress aria-label="${t('progress')}" value="${state.step+1}" max="${total}"></progress></div>
      <fieldset ${state.checked ? 'disabled' : ''}>
        <legend>${esc(l(question.prompt))}</legend>
        <div class="choices">${question.options.map((option,index) => {
          const marker = state.checked ? index === question.answer ? ' review-right' : index === state.selected ? ' review-wrong' : '' : '';
          return `<label class="choice${marker}"><input type="radio" name="review-answer" value="${index}" ${state.selected === index ? 'checked' : ''}>${esc(l(option))}
          ${marker ? `<span class="review-choice-label">${t(index === question.answer ? 'right' : 'incorrect')}</span>` : ''}</label>`;
        }).join('')}</div>
      </fieldset>
      ${state.checked ? `<section class="wrong-review-feedback ${correct ? 'right' : 'wrong'}" aria-labelledby="wrong-review-feedback-title" role="status">
        <h2 id="wrong-review-feedback-title">${icon(correct ? 'check' : 'cross',20)} ${t(correct ? 'correct' : 'incorrect')}</h2>
        <p><strong>${t('wrongReviewExplanation')}:</strong> ${esc(l(question.explanation))}</p>
      </section>` : ''}
      <div class="actions quiz-actions">${back}
        <button class="button primary" type="submit" ${!state.checked && state.selected === null ? 'disabled' : ''}>${t(state.checked ? state.step+1 === total ? 'finish' : 'next' : 'wrongReviewCheck')}</button>
      </div>
    </form>
  </section>`;
}

function dictionary() {
  return `${heading(t('dictionary'), t('dictionaryBlurb'))}
    <div class="list-toolbar">${searchField('dictionary', 'searchWord')}
      <div class="chips" role="group" aria-label="${t('direction')}">
        <button type="button" data-direction="az" aria-pressed="${direction === 'az'}">${t('azKa')}</button>
        <button type="button" data-direction="ka" aria-pressed="${direction === 'ka'}">${t('kaAz')}</button>
      </div>
    </div>
    <div class="chips learning-filters" role="group" aria-label="${t('topics')}">
      ${['', 'school', 'math', 'science', 'humanities'].map(subject => `<button type="button" data-subject="${subject}" aria-pressed="${subjects.dictionary === subject}">${t(subject || 'all')}</button>`).join('')}
    </div>
    <div id="results">${dictionaryResults()}</div>`;
}

function dictionaryResults() {
  const matches = searchWords(words, queries.dictionary, direction)
    .filter(row => !subjects.dictionary || (row[4] || 'school') === subjects.dictionary);
  const order = direction === 'az' ? [0, 1] : [1, 0];
  if (!matches.length) return empty('tryFilters');
  return `<p class="result-count">${count(matches.length, 'wordCount')}</p><div class="listing">${matches.map(row => `
    <article class="tile word">
      <h2 lang="${direction}">${row[order[0]]}</h2>
      <p class="translation" lang="${direction === 'az' ? 'ka' : 'az'}">${row[order[1]]}</p>
      <div class="usage"><h3>${t('usage')}</h3>
        ${order.map(index => `<p lang="${index === 0 ? 'az' : 'ka'}">${row[index + 2]}</p>`).join('')}
      </div>
    </article>`).join('')}</div>`;
}

function views() {
  return universityViews({
    lang, query: queries.universities, filters, mode: catalogMode, page: catalogPage,
    comparison, comparisonOpen, context: { heading, esc, date, empty }
  });
}

function programPage(program) {
  const saved = student.saved.has(program.id);
  const controls = `<div class="actions">
    ${user ? `<button class="button primary" type="button" data-action="bookmark" ${bookmarkBusy || dataState === 'dataLoading' ? 'disabled' : ''}>
      ${icon('bookmark', 19)}${t(bookmarkBusy ? 'saving' : saved ? 'unsave' : 'save')}</button>` : action('bookmark-sign-in', 'save', 'button primary')}
    </div>
    ${message(feedback, feedback === 'dataError' ? 'error' : 'success')}
    ${!user && authState === 'authError' ? message('authError', 'error') : ''}`;
  return views().programDetail(program, controls);
}

function panel() {
  const title = heading(t('panel'), t('accountPitch'));
  if (!user) return `${title}<section class="reading-body account-card" aria-labelledby="login-title">
    <span class="symbol green">${icon('user', 25)}</span><h2 id="login-title">${t('signIn')}</h2>
    <p>${t('accountGuestNote')}</p>
    ${message(authState, authState === 'authError' ? 'error' : '')}
    ${authState === 'authUnconfigured' ? '' :
      `<button class="button account-google" type="button" data-action="sign-in" ${authBusy || authState === 'authLoading' ? 'disabled' : ''}>
        <img src="./assets/google-g.png" width="20" height="20" alt="">${t('google')}</button>`}
    <p class="account-separation">${t('sharedIdentityNote')}</p>
    <div class="actions account-links">${link('lessons', 'continueGuest')}${ipsLink('account', 'ipsAccount', 'button')}</div>
  </section>`;

  const attempts = student.attempts;
  const completed = new Set(attempts.map(attempt => attempt.lesson_id));
  const saved = programs.filter(program => student.saved.has(program.id));
  return `${title}
    <div class="panel-bar"><p>${esc(user.email || '')}</p><div class="actions">${ipsLink('account', 'ipsAccount')}${action('sign-out', 'signOut', 'button', authBusy)}</div></div>
    <p class="account-separation">${t('sharedIdentityNote')}</p>
    ${message(feedback, feedback === 'authError' ? 'error' : 'success')}
    ${message(dataState, dataState === 'dataError' ? 'error' : '')}
    ${dataState === 'dataError' ? action('reload-data', 'tryAgain') : ''}
    ${dataState ? '' : `<div class="panel-grid">
      <section class="reading-body"><h2>${t('progress')}</h2><p>${t('completed')} · ${lessons.filter(lesson => completed.has(lesson.id)).length} / ${lessons.length}</p>
        <progress aria-label="${t('completed')}" value="${lessons.filter(lesson => completed.has(lesson.id)).length}" max="${lessons.length}"></progress>
        <h2>${t('testHistory')}</h2>
        ${attempts.length ? `<ul class="panel-list">${attempts.map(attempt => {
          const lesson = allTests.find(item => item.id === attempt.lesson_id);
          return `<li><span>${lesson ? `<a class="text-link" href="${href(lesson.topics ? 'quiz' : 'lessons', lesson.id)}">${chapterTitle(lesson)}</a>` : t('missingPage')}
            <small><time datetime="${esc(attempt.created_at)}">${date(attempt.created_at)}</time></small></span>
            <strong>${esc(attempt.score)} / ${esc(attempt.total)}</strong></li>`;
        }).join('')}</ul>` : `<p>${t('noHistory')}</p>`}
      </section>
      <section class="reading-body"><h2>${t('savedPrograms')}</h2>
        ${saved.length ? `<ul class="panel-list">${saved.map(program => `<li><a class="text-link" href="${href('universities', program.id)}">${l(program.title)}</a></li>`).join('')}</ul>` :
          `<p>${t('noSaved')}</p>${link('universities', 'discover')}`}
      </section>
    </div>`}`;
}

function missingPage() {
  return `${heading(t('missingPage'))}${link('home', 'home', 'button primary')}`;
}

function pageContent() {
  const lesson = (route.page === 'quiz' ? allTests : lessons).find(item => item.id === route.id);
  switch (route.page) {
    case 'home': return home();
    case 'lessons': return route.id ? lessonDetail(lesson) : lessonList('lessons');
    case 'path': return learningPath();
    case 'tests': return lessonList('tests');
    case 'quiz': return quizPage(lesson);
    case 'dictionary': return dictionary();
    case 'syllabus': return studyGuidePage();
    case 'universities': {
      if (!route.id) return views().list();
      if (universities[route.id]) return views().institution(route.id);
      if (faculties[route.id]) return views().faculty(route.id);
      const program = programs.find(item => item.id === route.id);
      return program ? programPage(program) : missingPage();
    }
    case 'panel': return panel();
    default: return missingPage();
  }
}

function render() {
  document.documentElement.lang = lang;
  document.querySelector('.skip').textContent = t('skip');
  document.querySelector('meta[name="description"]').content = t('description');
  renderHeader();
  const homeIntro = !hasRendered && route.page === 'home';
  hasRendered = true;
  main.innerHTML = `<div class="page-enter${homeIntro ? ' home-intro' : ''}">${pageContent()}</div>`;
  document.title = route.page === 'home' ? 'SezAc · Sezar Academia' : `${main.querySelector('h1').textContent} · SezAc`;
  footer.innerHTML = `<div class="shell footer-inner"><a class="brand footer-brand" href="#/" aria-label="SezAc — ${t('home')}">
    <img src="./assets/logo.svg" width="31" height="31" alt=""><span>SezAc<span>.</span></span></a><span>${t('about')}</span></div>`;
}

function announce(value) {
  status.textContent = value;
}

function focusMain(target = 'main') {
  const element = target === 'main' ? main : main.querySelector(target);
  if (!element) return;
  element.setAttribute('tabindex', '-1');
  element.focus({ preventScroll: true });
}

function refreshResults() {
  const results = main.querySelector('#results');
  if (!results) return;
  const content = route.page === 'dictionary' ? dictionaryResults() :
    route.page === 'universities' ? views().results() : lessonResults(route.page);
  results.innerHTML = content;
  const reset = main.querySelector('[data-action="reset-filters"]');
  if (reset) reset.hidden = !queries.universities && !Object.values(filters).some(Boolean);
  announce(results.querySelector('.result-count, .empty strong')?.textContent ||
    count(results.querySelectorAll('.tile').length, route.page === 'tests' ? 'testCount' : 'lessonCount'));
}

function routeChanged() {
  route = parseRoute(location.hash);
  if (route.page !== 'panel') returnAfterLogin = '';
  mobileOpen = false;
  feedback = '';
  render();
  maybeInitAuth();
  window.scrollTo(0, 0);
  if (comparisonFocus && route.page === 'universities' && !route.id) {
    comparisonFocus = false;
    focusMain('#comparison-heading');
    main.querySelector('#comparison-heading')?.scrollIntoView({ block: 'start' });
  } else focusMain();
}

function reRenderAccountPage() {
  if (route.page === 'path') {
    const expanded = [...main.querySelectorAll('[data-path-unit][open]')].map(unit => unit.dataset.pathUnit);
    const active = document.activeElement;
    const focusKey = active?.getAttribute('data-path-practice');
    const focusHref = active?.closest('.path-units') ? active.getAttribute('href') : null;
    render();
    for (const unit of main.querySelectorAll('[data-path-unit]')) {
      if (expanded.includes(unit.dataset.pathUnit)) unit.open = true;
    }
    if (focusKey) main.querySelector(`[data-path-practice="${focusKey}"]`)?.focus({preventScroll:true});
    else if (focusHref) [...main.querySelectorAll('.path-units a')].find(a => a.getAttribute('href') === focusHref)?.focus({preventScroll:true});
  } else if (route.page === 'quiz' && quizzes.get(route.id)?.wrongReview) renderHeader();
  else if (route.page === 'panel' || route.page === 'quiz' || (route.page === 'universities' && route.id)) render();
  else renderHeader();
}

async function loadStudent() {
  if (!user) return;
  const request = ++requestNumber;
  dataState = 'dataLoading';
  reRenderAccountPage();
  try {
    const data = await readStudent(user.id);
    if (request !== requestNumber) return;
    student = data;
    dataState = '';
  } catch {
    if (request !== requestNumber) return;
    dataState = 'dataError';
  }
  reRenderAccountPage();
}

function setUser(next) {
  if (user?.id === next?.id) return;
  requestNumber++;
  // End the prior identity's local practice evidence. Authenticated answers
  // cannot appear for another user. A guest may continue an unfinished quiz
  // after sign-in, but completed anonymous scores aren't account results.
  clearPreviousPractice(practiceSession, user?.id, next?.id);
  if (user) quizzes.clear();
  else for (const [id, quiz] of quizzes) if (quiz.result) quizzes.delete(id);
  student = { attempts: [], saved: new Set() };
  dataState = '';
  user = next;
  reRenderAccountPage();
  if (user) void loadStudent();
}

function initAuth() {
  if (authInitialization) return authInitialization;
  authStarted = true;
  authState = 'authLoading';
  reRenderAccountPage();
  authInitialization = (async () => {
    try {
      await openAccount(next => {
        authState = '';
        setUser(next);
        reRenderAccountPage();
      }, () => {
        authState = 'authError';
        setUser(null);
        reRenderAccountPage();
      }, () => { authState = 'authLoading'; reRenderAccountPage(); });
      if (authState === 'authLoading') authState = '';
    } catch {
      authState = 'authError';
      setUser(null);
    }
    if (parseRoute(location.hash).page !== route.page || parseRoute(location.hash).id !== route.id) routeChanged();
    else reRenderAccountPage();
  })().finally(() => { authInitialization = undefined; });
  return authInitialization;
}
function maybeInitAuth() {
  if (!authStarted && needsAccount(route.page)) void initAuth();
}

async function persistQuiz(lesson, result) {
  if (!user || user.id !== result.owner || result.saving || result.saved) return;
  result.saving = true;
  result.error = false;
  const onResult = () => route.page === 'quiz' && route.id === lesson.id &&
    quizzes.get(lesson.id)?.result === result && !quizzes.get(lesson.id)?.wrongReview;
  if (onResult()) render();
  try {
    await recordAttempt(user.id, lesson, result);
    result.saved = true;
    void loadStudent();
  } catch {
    result.error = true;
  } finally {
    result.saving = false;
    if (onResult()) render();
  }
}

async function sessionAction(name) {
  if (authBusy) return;
  authBusy = true;
  render();
  try {
    if (name === 'sign-in') {
      if (authState === 'authError') await initAuth();
      if (authState) throw new Error('Auth unavailable');
      await googleSignIn(returnAfterLogin);
    } else {
      await signOut();
      setUser(null);
      feedback = 'signedOut';
    }
  } catch {
    if (name === 'sign-in') authState = 'authError';
    else feedback = 'authError';
  } finally {
    authBusy = false;
    reRenderAccountPage();
  }
}

async function bookmark() {
  const id = route.id;
  if (!user || bookmarkBusy) return;
  const owner = user.id;
  const save = !student.saved.has(id);
  bookmarkBusy = true;
  feedback = '';
  render();
  try {
    await setBookmark(owner, id, save);
    if (user?.id !== owner) return;
    if (save) student.saved.add(id);
    else student.saved.delete(id);
    if (route.id === id) feedback = save ? 'saved' : 'removed';
    else if (route.page === 'panel') void loadStudent();
  } catch {
    if (route.id === id && user?.id === owner) feedback = 'dataError';
  } finally {
    bookmarkBusy = false;
    if (route.page === 'panel' || route.id === id) render();
  }
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('button, a');
  if (!trigger) return;
  if (trigger.matches('.skip')) {
    event.preventDefault();
    focusMain();
    return;
  }
  if (trigger.matches('a') && trigger.getAttribute('href') === location.hash && mobileOpen) {
    mobileOpen = false;
    renderHeader();
    focusMain();
  }
  const { language, subject, direction: selectedDirection, action: name, catalogMode: mode, catalogPage: page, catalogUniversity, compareProgram } = trigger.dataset;
  if (trigger.dataset.pathPractice) {
    const lessonId = trigger.dataset.pathPractice;
    const lesson = lessons.find(item => item.id === lessonId);
    if (!lesson) return;
    const previous = quizzes.get(lessonId)?.result;
    // Keep a result with pending/failed account saving available rather than
    // silently deleting the student's chance to retry the save.
    if (previous && !previous.saving && !previous.error) quizzes.delete(lessonId);
    location.hash = href('quiz',lessonId);
  } else if (compareProgram) {
    const previous = comparison;
    const sourceRegion = trigger.closest('#comparison') ? '#comparison' : route.id ? '.catalog-facts' : '#results';
    comparison = toggleComparison(programs, comparison, compareProgram);
    if (comparison.length < 2) comparisonOpen = false;
    if (route.id) render();
    else {
      const area = main.querySelector('#comparison');
      if (area) area.innerHTML = views().comparisonBox();
      refreshResults();
    }
    const target = main.querySelector(`${sourceRegion} [data-compare-program="${compareProgram}"]`);
    if (target) target.focus({ preventScroll: true });
    else if (main.querySelector('#comparison-heading')) focusMain('#comparison-heading');
    else (main.querySelector('[data-query="universities"]') || main.querySelector('.catalog-facts [data-compare-program]'))?.focus({ preventScroll: true });
    announce(`${t(comparison.includes(compareProgram) ? 'compareAdded' : previous.includes(compareProgram) ? 'compareRemoved' : 'compareLimit')} · ${comparison.length}/3`);
  } else if (name === 'compare-clear') {
    comparison = [];
    comparisonOpen = false;
    if (route.id) {
      render();
      main.querySelector('[data-compare-program]')?.focus();
    } else {
      const area = main.querySelector('#comparison');
      if (area) area.innerHTML = views().comparisonBox();
      refreshResults();
      main.querySelector('[data-query="universities"]')?.focus();
    }
    announce(t('compareCleared'));
  } else if (name === 'compare-open') {
    if (comparison.length < 2) return;
    if (route.id) {
      catalogMode = 'programs';
      filters = normalizeCatalogFilters(programs, filters, catalogMode);
      comparisonOpen = true;
      comparisonFocus = true;
      location.hash = '#/universities';
    } else {
      comparisonOpen = !comparisonOpen;
      const area = main.querySelector('#comparison');
      if (area) area.innerHTML = views().comparisonBox();
      main.querySelector('[data-action="compare-open"]')?.focus();
    }
  } else if (catalogUniversity) {
    filters = { university: catalogUniversity };
    queries.universities = '';
    catalogMode = 'programs';
    catalogPage = 0;
    location.hash = '#/universities';
  } else if (mode) {
    catalogMode = mode;
    filters = normalizeCatalogFilters(programs, filters, mode);
    catalogPage = 0;
    render();
    main.querySelector(`[data-catalog-mode="${mode}"]`).focus();
    announce(main.querySelector('.result-count, .empty strong')?.textContent || '');
  } else if (page !== undefined) {
    catalogPage = Math.max(0, Number(page));
    refreshResults();
    focusMain('.result-count');
    main.querySelector('#results')?.scrollIntoView({ block: 'start' });
  } else if (language) {
    lang = language;
    localStorage.setItem('sezac-language', lang);
    render();
    header.querySelector(`[data-language="${lang}"]`).focus();
  } else if (subject !== undefined) {
    subjects[route.page] = subject;
    for (const chip of main.querySelectorAll('[data-subject]')) chip.setAttribute('aria-pressed', String(chip.dataset.subject === subject));
    const currentSubject = main.querySelector('[data-current-subject]');
    if (currentSubject) currentSubject.textContent = t(subject || 'all');
    const disclosure = trigger.closest('.lesson-filter-disclosure');
    if (disclosure) {
      disclosure.open = false;
      disclosure.querySelector('summary')?.focus();
    }
    refreshResults();
  } else if (selectedDirection) {
    if (selectedDirection === direction) return;
    direction = selectedDirection;
    queries.dictionary = '';
    main.querySelector('[data-query="dictionary"]').value = '';
    for (const chip of main.querySelectorAll('[data-direction]')) chip.setAttribute('aria-pressed', String(chip === trigger));
    refreshResults();
  } else if (name === 'menu') {
    mobileOpen = !mobileOpen;
    renderHeader();
    header.querySelector('.mobile-toggle').focus();
  } else if (name === 'reset-filters') {
    filters = {};
    queries.universities = '';
    catalogPage = 0;
    render();
    main.querySelector('[data-query="universities"]').focus();
    announce(main.querySelector('.result-count, .empty strong')?.textContent || '');
  } else if (name === 'wrong-review-start' || name === 'wrong-review-exit') {
    const lesson = allTests.find(item => item.id === route.id);
    const quiz = lesson ? quizzes.get(lesson.id) : null;
    if (!quiz?.result) return;
    quiz.wrongReview = name === 'wrong-review-start' ? startWrongReview(lesson.questions, quiz.answers, quiz.result.id) : null;
    render();
    focusMain('h1');
    window.scrollTo(0, 0);
  } else if (name === 'quiz-back' || name === 'quiz-retry' || name === 'save-attempt') {
    const lesson = (route.page === 'quiz' ? allTests : lessons).find(item => item.id === route.id);
    if (name === 'save-attempt') return void persistQuiz(lesson, getQuiz(lesson).result);
    if (name === 'quiz-retry') {
      const result = getQuiz(lesson).result;
      if (result?.saving || (result?.error && user?.id === result.owner)) return;
      quizzes.delete(lesson.id);
    }
    else {
      const quiz = getQuiz(lesson);
      quiz.step--;
      quiz.validation = false;
    }
    render();
    focusMain('legend');
    window.scrollTo(0, 0);
  } else if (name === 'sign-in' || name === 'sign-out') void sessionAction(name);
  else if (name === 'reload-data') void loadStudent();
  else if (name === 'bookmark') void bookmark();
  else if (name === 'bookmark-sign-in') {
    returnAfterLogin = location.hash;
    location.hash = '#/panel';
  }
});

main.addEventListener('input', event => {
  const key = event.target.dataset.query;
  if (!key) return;
  queries[key] = event.target.value;
  if (key === 'universities') {
    catalogPage = 0;
  }
  refreshResults();
});

main.addEventListener('change', event => {
  const { filter } = event.target.dataset;
  if (filter) {
    filters = normalizeCatalogFilters(programs, { ...filters, [filter]: event.target.value }, catalogMode);
    catalogPage = 0;
    if (filter === 'university' || filter === 'faculty') {
      render();
      (main.querySelector(`[data-filter="${filter}"]`) || main.querySelector('[data-filter="university"]'))?.focus();
      announce(main.querySelector('.result-count, .empty strong')?.textContent || '');
    } else {
      refreshResults();
    }
  }
  if (event.target.name === 'review-answer') {
    const lesson = allTests.find(item => item.id === route.id);
    const quiz = lesson ? quizzes.get(lesson.id) : null;
    if (!quiz?.wrongReview) return;
    quiz.wrongReview = chooseWrongReview(quiz.wrongReview, Number(event.target.value), lesson.questions);
    const submit = main.querySelector('#wrong-review-form button[type=submit]');
    if (submit) submit.disabled = quiz.wrongReview.selected === null;
  }
  if (event.target.name === 'answer') {
    const quiz = quizzes.get(route.id);
    quiz.answers[quiz.step] = Number(event.target.value);
    quiz.validation = false;
    main.querySelector('#quiz-validation')?.remove();
    main.querySelector('fieldset').removeAttribute('aria-describedby');
  }
});

main.addEventListener('submit', event => {
  if (event.target.id === 'wrong-review-form') {
    event.preventDefault();
    const lesson = allTests.find(item => item.id === route.id);
    const quiz = lesson ? quizzes.get(lesson.id) : null;
    if (!quiz?.result || quiz.wrongReview?.resultId !== quiz.result.id) return;
    const before = quiz.wrongReview;
    quiz.wrongReview = before.checked ? advanceWrongReview(before) : checkWrongReview(before);
    if (quiz.wrongReview === before) return;
    render();
    focusMain(quiz.wrongReview.complete ? 'h1' : quiz.wrongReview.checked ? '#wrong-review-feedback-title' : 'legend');
    return;
  }
  if (event.target.id !== 'quiz-form') return;
  event.preventDefault();
  const lesson = (route.page === 'quiz' ? allTests : lessons).find(item => item.id === route.id);
  const quiz = getQuiz(lesson);
  if (quiz.answers[quiz.step] === undefined) {
    quiz.validation = true;
    render();
    focusMain('legend');
    return;
  }
  if (quiz.step + 1 < lesson.questions.length) {
    quiz.step++;
    render();
    focusMain('legend');
  } else {
    quiz.result = { id: crypto.randomUUID(), score: score(lesson.questions, quiz.answers), owner: user?.id };
    rememberPractice(practiceSession, user?.id, lesson, quiz.result, new Date().toISOString());
    render();
    void persistQuiz(lesson, quiz.result);
    window.scrollTo(0, 0);
    focusMain('h1');
  }
});

window.addEventListener('hashchange', routeChanged);
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileOpen) {
    mobileOpen = false;
    renderHeader();
    header.querySelector('.mobile-toggle').focus();
  }
});

render();
startSignature(signatureArrival);
maybeInitAuth();
