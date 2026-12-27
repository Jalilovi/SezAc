// Direct topic practice provides only evidence of the latest recorded attempt.
// Review quizzes span multiple topics; their aggregate score cannot establish
// which individual lesson was answered correctly.
export function learningProgress(lessons, attempts) {
  const byLesson = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const recent = new Map();
  for (const attempt of attempts) {
    const lesson = byLesson.get(attempt?.lesson_id);
    const at = Date.parse(attempt?.created_at);
    if (!lesson || !Number.isFinite(at) || !Number.isInteger(attempt.score) ||
      !Number.isInteger(attempt.total) || attempt.total !== lesson.questions.length ||
      attempt.total <= 0 || attempt.score < 0 || attempt.score > attempt.total) continue;
    const previous = recent.get(lesson.id);
    if (!previous || at >= previous.at) recent.set(lesson.id, { score: attempt.score, total: attempt.total, at });
  }
  const topics = lessons.map(lesson => {
    const latest = recent.get(lesson.id);
    return { lesson, latest, state: !latest ? 'notRecorded' : latest.score === latest.total ? 'allCorrect' : 'needsReview' };
  });
  const units = [];
  for (const topic of topics) {
    let unit = units.find(item => item.subject === topic.lesson.subject);
    if (!unit) units.push(unit = { subject: topic.lesson.subject, topics: [] });
    unit.topics.push(topic);
  }
  function tally(list) {
    const allCorrect = list.filter(topic => topic.state === 'allCorrect').length;
    const needsReview = list.filter(topic => topic.state === 'needsReview').length;
    return { total: list.length, attempted: allCorrect + needsReview, allCorrect, needsReview };
  }
  for (const unit of units) Object.assign(unit, tally(unit.topics));
  const review = topics.filter(topic => topic.state === 'needsReview').sort((a,b) => b.latest.at - a.latest.at);
  const next = review[0] || topics.find(topic => topic.state === 'notRecorded') || null;
  return { ...tally(topics), units, next };
}

// Keep session evidence separate by current account identity. Nothing here
// creates database rows, upgrades guest results into an account, or persists
// private data to localStorage.
export function learningEvidence(accountId, serverAttempts, sessionResults) {
  return [...(accountId ? serverAttempts : []), ...(sessionResults.get(accountId ?? null)?.values() || [])];
}

export function rememberPractice(sessionResults, accountId, lesson, result, at) {
  if (lesson.topics) return;
  const key = accountId ?? null;
  const own = sessionResults.get(key) || new Map();
  own.set(lesson.id, { id: result.id, lesson_id: lesson.id, score: result.score, total: lesson.questions.length, created_at: at });
  sessionResults.set(key, own);
}

export function clearPreviousPractice(sessionResults, previousAccountId, nextAccountId) {
  const previous = previousAccountId ?? null;
  const next = nextAccountId ?? null;
  if (previous !== next) sessionResults.delete(previous);
}
