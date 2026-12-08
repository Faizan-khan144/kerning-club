import type { KernRound } from './types';

export const TOLERANCE = {
  kern: 0.055,
  track: 0.032,
  lead: 0.17,
  weight: 140,
} as const;

/** 100 when exact, 0 at the edge of tolerance, linear in between. */
export function scoreDistance(value: number, target: number, tolerance: number): number {
  const error = Math.min(1, Math.abs(value - target) / tolerance);
  return Math.round(100 * (1 - error));
}

export function scoreKern(offsets: readonly number[], round: KernRound): number {
  if (round.ideal.length === 0) return 0;
  // offsets[0] is the fixed first letter; gap i lives at offsets[i + 1].
  const total = round.ideal.reduce(
    (sum, target, index) =>
      sum + scoreDistance(offsets[index + 1] ?? 0, target, TOLERANCE.kern),
    0,
  );
  return Math.round(total / round.ideal.length);
}

export function scorePair(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((100 * correct) / total);
}

export function gradeFor(score: number): { title: string; note: string } {
  if (score >= 93) {
    return { title: 'Master compositor', note: 'The club has nothing to teach you today.' };
  }
  if (score >= 82) {
    return { title: 'Optician', note: 'Your eye is calibrated. A hair off in one place.' };
  }
  if (score >= 68) {
    return { title: 'Typesetter', note: 'Solid hand. Two gaps still breathe a little too much.' };
  }
  if (score >= 50) {
    return { title: 'Apprentice', note: 'You can see it. Now teach your hand to stop early.' };
  }
  if (score >= 30) {
    return { title: 'Hobbyist', note: 'The letters are telling you something. Listen closer.' };
  }
  return { title: 'Rookie', note: 'Everybody starts here. Tomorrow the eye is a little sharper.' };
}

/** Wordle-style spoiler-free row. */
export function resultSquares(rounds: readonly number[]): string {
  return rounds
    .map((score) => (score >= 85 ? '🟧' : score >= 55 ? '🟨' : '⬜'))
    .join('');
}

export function roundVerdict(score: number): string {
  if (score >= 90) return 'Club standard.';
  if (score >= 70) return 'Close — one gap still gapes.';
  if (score >= 45) return 'Halfway. Trust the counters, not the box.';
  return 'Off by a mile. Look again.';
}
