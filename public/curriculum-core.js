import { pair } from './i18n.js';

const palette = {
  math: ['equation', 'green'], physics: ['speed', 'blue'], chemistry: ['droplet', 'blue'],
  biology: ['layers', 'green'], geography: ['globe', 'blue'], history: ['book', 'gold'],
  civics: ['campus', 'violet'], literature: ['book', 'violet'], georgian: ['translate', 'green'],
  english: ['translate', 'blue'], art: ['triangle', 'gold'], reasoning: ['test', 'violet']
};

const bilingual = text => {
  const [az, ka] = text.split(' ~ ');
  return pair(az, ka || az);
};

// Each chapter has a title, aim, two teaching paragraphs, worked example and a study tip.
// Each question gives the correct answer first in source, followed by two distractors and feedback.
export function chapters(subject, text) {
  const [icon, color] = palette[subject];
  return text.trim().split(/\n\s*\n/).map(chapter => {
    const [id, title, summary, first, second, example, tip, ...practice] = chapter.trim().split('\n');
    const questions = practice.map((line, index) => {
      const [prompt, correct, secondChoice, thirdChoice, explanation] = line.split(' | ').map(bilingual);
      const options = [secondChoice, thirdChoice];
      const answer = (id.length + index * 2) % 3;
      options.splice(answer, 0, correct);
      return { prompt, options, answer, explanation };
    });
    return {
      id, subject, icon, color, minutes: 7, title: bilingual(title), summary: bilingual(summary),
      notes: [bilingual(first), bilingual(second)], example: bilingual(example), tip: bilingual(tip), questions
    };
  });
}
