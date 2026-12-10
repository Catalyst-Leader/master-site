// Pure helpers for the Team Health Diagnostic (no I/O, easy to test).

export const NUM_QUESTIONS = 15;
export const MIN_RESPONSES = 3; // results stay hidden until at least this many people answer

export function validAnswers(a) {
  return (
    Array.isArray(a) &&
    a.length === NUM_QUESTIONS &&
    a.every((n) => Number.isInteger(n) && n >= 1 && n <= 5)
  );
}

// [heart, relationships, systems] — each 5..25
export function pillarSums(answers) {
  return [0, 1, 2].map((p) =>
    answers.slice(p * 5, p * 5 + 5).reduce((s, n) => s + n, 0)
  );
}

const round1 = (n) => Math.round(n * 10) / 10;

export function aggregate(responses, leaderAnswers) {
  const count = responses.length;
  const leader = validAnswers(leaderAnswers)
    ? { answers: leaderAnswers, pillars: pillarSums(leaderAnswers) }
    : null;

  if (count < MIN_RESPONSES) {
    return { count, min: MIN_RESPONSES, leader, team: null };
  }

  const sums = responses.map((r) => pillarSums(r.answers));
  const teamPillars = [0, 1, 2].map((p) =>
    round1(sums.reduce((s, row) => s + row[p], 0) / count)
  );
  const teamQuestions = Array.from({ length: NUM_QUESTIONS }, (_, q) =>
    round1(responses.reduce((s, r) => s + r.answers[q], 0) / count)
  );
  return {
    count,
    min: MIN_RESPONSES,
    leader,
    team: { pillars: teamPillars, questions: teamQuestions },
  };
}
