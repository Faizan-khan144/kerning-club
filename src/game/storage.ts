import { dayKey } from './day';
import type { DayResult } from './types';

const STORAGE_KEY = 'kerning-club/v1';

export interface DayRecord {
  score: number;
  rounds: number[];
  savedAt: number;
}

export interface Store {
  days: Record<string, DayRecord>;
}

const EMPTY: Store = { days: {} };

export function readStore(): Store {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!isStore(parsed)) return EMPTY;
    return parsed;
  } catch {
    return EMPTY;
  }
}

function isStore(value: unknown): value is Store {
  if (typeof value !== 'object' || value === null) return false;
  const days = (value as { days?: unknown }).days;
  if (typeof days !== 'object' || days === null) return false;
  return Object.values(days).every((day) => {
    if (typeof day !== 'object' || day === null) return false;
    const record = day as Partial<DayRecord>;
    return (
      typeof record.score === 'number' &&
      Array.isArray(record.rounds) &&
      record.rounds.every((entry) => typeof entry === 'number')
    );
  });
}

/** Saves only when the new run beats the stored one, then returns the store. */
export function saveDay(store: Store, date: Date, result: DayResult): Store {
  const key = dayKey(date);
  const previous = store.days[key];
  if (previous && previous.score >= result.score) return store;

  const next: Store = {
    days: {
      ...store.days,
      [key]: { score: result.score, rounds: result.rounds, savedAt: Date.now() },
    },
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode: keep the score for this session only.
  }
  return next;
}

export function todayRecord(store: Store, date: Date): DayRecord | undefined {
  return store.days[dayKey(date)];
}

export function bestScore(store: Store): number {
  return Object.values(store.days).reduce((best, day) => Math.max(best, day.score), 0);
}

export function playCount(store: Store): number {
  return Object.keys(store.days).length;
}

/** Consecutive days played, ending today (or yesterday, before today's run). */
export function currentStreak(store: Store, today: Date): number {
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!store.days[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (store.days[dayKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
