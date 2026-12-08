import { KERN_SPECS, LEAD_SENTENCES, TRACK_WORDS, WEIGHT_WORDS } from './content';
import { between, hashString, mulberry32, pick, round2, round3, shuffle } from './random';
import type {
  DaySet,
  KernRound,
  LeadRound,
  PairRound,
  PairTrial,
  TrackRound,
  WeightRound,
} from './types';

const EPOCH = Date.UTC(2026, 0, 1);
const DAY_MS = 86_400_000;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Issue number: one per local calendar day since the club opened. */
export function dayNumber(date: Date): number {
  const stamp = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.max(1, Math.floor((stamp - EPOCH) / DAY_MS) + 1);
}

export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function dateLabel(date: Date): string {
  return `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

function buildKern(random: () => number): KernRound {
  const spec = pick(random, KERN_SPECS);
  const start = [0, ...spec.ideal.map((value) => {
    const direction = random() < 0.5 ? -1 : 1;
    const jitter = between(random, 0.03, 0.085) * direction;
    return round3(Math.max(-0.1, Math.min(0.12, value + jitter)));
  })];

  return {
    kind: 'kern',
    font: spec.font,
    word: spec.word,
    ideal: [...spec.ideal],
    start,
  };
}

function buildTrack(random: () => number): TrackRound {
  const spec = pick(random, TRACK_WORDS);
  return {
    kind: 'track',
    font: spec.font,
    word: spec.word,
    start: 0,
    target: round3(between(random, 0.03, 0.115)),
    min: -0.02,
    max: 0.2,
  };
}

function buildLead(random: () => number): LeadRound {
  const spec = pick(random, LEAD_SENTENCES);
  return {
    kind: 'lead',
    font: spec.font,
    sentence: spec.text,
    start: 0.98,
    target: round2(between(random, 1.16, 1.68)),
    min: 0.9,
    max: 2.05,
  };
}

function buildWeight(random: () => number): WeightRound {
  const spec = pick(random, WEIGHT_WORDS);
  const weights = [400, 500, 600, 700, 800, 900];
  return {
    kind: 'weight',
    font: spec.font,
    word: spec.word,
    start: 300,
    target: pick(random, weights),
    min: 300,
    max: 900,
  };
}

function buildPair(random: () => number): PairRound {
  const specs = shuffle(
    random,
    KERN_SPECS.filter((spec) => spec.word.length <= 5),
  ).slice(0, 3);

  const trials: PairTrial[] = specs.map((spec) => ({
    font: spec.font,
    word: spec.word,
    good: random() < 0.5 ? 'a' : 'b',
    goodOffsets: [0, ...spec.ideal],
    badOffsets: [0, ...spec.ideal.map((value, index) =>
      round3(value + (index % 2 === 0 ? -1 : 1) * between(random, 0.06, 0.1)),
    )],
  }));

  return { kind: 'pair', trials };
}

/** The whole daily set, derived from the issue number alone. */
export function buildDay(date: Date = new Date()): DaySet {
  const issue = dayNumber(date);
  const seed = hashString(`kerning-club:${issue}`);
  const random = mulberry32(seed);

  return {
    issue,
    date,
    seed,
    rounds: [buildKern(random), buildTrack(random), buildLead(random), buildPair(random), buildWeight(random)],
  };
}
