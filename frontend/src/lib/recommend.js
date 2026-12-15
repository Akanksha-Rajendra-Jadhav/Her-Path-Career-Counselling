import { QUESTIONS } from '../data/questions.js';
import { CAREERS } from '../data/careers.js';

// answers: array of 12 integers (1-5), in question order.
export function scoreAnswers(answers) {
  const raw = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  QUESTIONS.forEach((q, i) => { raw[q.type] += Number(answers[i]); });
  const scores = {};
  Object.keys(raw).forEach((t) => { scores[t] = Math.round(((raw[t] - 2) / 8) * 100); }); // 0-100
  return scores;
}

// Weighted match: best-fit type counts 3x, second 2x, third 1x.
export function recommend(scores) {
  return CAREERS.map((c) => {
    const m = (3 * scores[c.codes[0]] + 2 * scores[c.codes[1]] + 1 * scores[c.codes[2]]) / 6;
    return { careerId: c.id, match: Math.round(m) };
  }).sort((a, b) => b.match - a.match);
}
