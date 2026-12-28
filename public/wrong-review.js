// Supplemental recall practice. It intentionally cannot create or replace a
// full-topic attempt, since it reuses questions from an already seen result.
export function missedIndexes(questions, answers) {
  return questions.flatMap((question, index) => answers[index] !== question.answer ? [index] : []);
}

export function startWrongReview(questions, answers, resultId) {
  if (typeof resultId !== 'string' || !resultId) return null;
  const indexes = missedIndexes(questions, answers);
  return indexes.length ? { resultId, indexes, step: 0, selected: null, checked: false, answers: [], complete: false } : null;
}

export function chooseWrongReview(state, choice, questions) {
  const question = questions[state?.indexes[state?.step]];
  if (!question || state.complete || state.checked || !Number.isInteger(choice) ||
      choice < 0 || choice >= question.options.length) return state;
  return { ...state, selected: choice };
}

export function checkWrongReview(state) {
  if (!state || state.complete || state.checked || state.selected === null) return state;
  return { ...state, checked: true, answers: [...state.answers, state.selected] };
}

export function advanceWrongReview(state) {
  if (!state || state.complete || !state.checked) return state;
  if (state.step + 1 === state.indexes.length) return { ...state, complete: true };
  return { ...state, step: state.step + 1, selected: null, checked: false };
}

export function wrongReviewScore(state, questions) {
  return state.indexes.reduce((sum, index, step) => sum + Number(questions[index].answer === state.answers[step]), 0);
}
