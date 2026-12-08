export type FontKey = 'instrument' | 'geist' | 'grotesk' | 'playfair';

export interface FontDef {
  key: FontKey;
  name: string;
  stack: string;
}

export const FONTS: Record<FontKey, FontDef> = {
  instrument: {
    key: 'instrument',
    name: 'Instrument Serif',
    stack: "'Instrument Serif', Georgia, serif",
  },
  geist: {
    key: 'geist',
    name: 'Geist',
    stack: "'Geist', 'Helvetica Neue', Arial, sans-serif",
  },
  grotesk: {
    key: 'grotesk',
    name: 'Space Grotesk',
    stack: "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif",
  },
  playfair: {
    key: 'playfair',
    name: 'Playfair Display',
    stack: "'Playfair Display', Georgia, serif",
  },
};

export type RoundKind = 'kern' | 'track' | 'lead' | 'pair' | 'weight';

export interface KernRound {
  kind: 'kern';
  font: FontKey;
  word: string;
  /** Ideal offset per gap in em (gap i sits between letter i and i + 1). */
  ideal: number[];
  /** Offset per letter in em — index 0 is the fixed anchor. Deliberately off. */
  start: number[];
}

export interface TrackRound {
  kind: 'track';
  font: FontKey;
  word: string;
  target: number;
  start: number;
  min: number;
  max: number;
}

export interface LeadRound {
  kind: 'lead';
  font: FontKey;
  sentence: string;
  target: number;
  start: number;
  min: number;
  max: number;
}

export interface WeightRound {
  kind: 'weight';
  font: FontKey;
  word: string;
  target: number;
  start: number;
  min: number;
  max: number;
}

export interface PairTrial {
  font: FontKey;
  word: string;
  good: 'a' | 'b';
  goodOffsets: number[];
  badOffsets: number[];
}

export interface PairRound {
  kind: 'pair';
  trials: PairTrial[];
}

export type Round = KernRound | TrackRound | LeadRound | WeightRound | PairRound;

export interface DaySet {
  issue: number;
  date: Date;
  seed: number;
  rounds: Round[];
}

export interface RoundScore {
  kind: RoundKind;
  score: number;
}

export interface DayResult {
  score: number;
  rounds: number[];
  kinds: RoundKind[];
}
