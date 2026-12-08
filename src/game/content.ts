import type { FontKey, RoundKind } from './types';

export interface KernSpec {
  word: string;
  font: FontKey;
  /** Optical offset per gap in em — the club's target. */
  ideal: number[];
}

/**
 * Curated words whose gaps actually need attention. Offsets are optical: the
 * target is what a compositor would set after nudging, not the raw advance.
 */
export const KERN_SPECS: readonly KernSpec[] = [
  { word: 'WAVE', font: 'grotesk', ideal: [-0.014, -0.064, -0.032] },
  { word: 'TYPO', font: 'instrument', ideal: [-0.088, -0.028, -0.008] },
  { word: 'YALE', font: 'playfair', ideal: [-0.062, -0.02, -0.022] },
  { word: 'OHIO', font: 'geist', ideal: [-0.024, -0.002, -0.012] },
  { word: 'LATE', font: 'grotesk', ideal: [-0.03, -0.026, -0.02] },
  { word: 'POV', font: 'instrument', ideal: [-0.018, -0.056] },
  { word: 'KERN', font: 'geist', ideal: [-0.012, -0.022, -0.03] },
  { word: 'TOWER', font: 'geist', ideal: [-0.062, -0.014, -0.016, -0.03] },
  { word: 'AVO', font: 'playfair', ideal: [-0.072, -0.054] },
  { word: 'TEAM', font: 'grotesk', ideal: [-0.03, -0.018, -0.014] },
  { word: 'BAY', font: 'instrument', ideal: [-0.02, -0.058] },
];

export const TRACK_WORDS: readonly { word: string; font: FontKey }[] = [
  { word: 'AUDIT', font: 'geist' },
  { word: 'SPACE', font: 'grotesk' },
  { word: 'OPTIC', font: 'instrument' },
  { word: 'GRID', font: 'grotesk' },
  { word: 'TYPE', font: 'geist' },
  { word: 'CLUB', font: 'instrument' },
  { word: 'PROOF', font: 'playfair' },
];

export const LEAD_SENTENCES: readonly { text: string; font: FontKey }[] = [
  {
    text: 'The space between the lines is a decision, not a default. Set it like you mean it.',
    font: 'playfair',
  },
  {
    text: 'Good typography stays invisible until the moment it is wrong, and then it is all you can see.',
    font: 'geist',
  },
  {
    text: 'Measure twice, set once. The eye forgives a lot, but it never forgives a crowded column.',
    font: 'instrument',
  },
];

export const WEIGHT_WORDS: readonly { word: string; font: FontKey }[] = [
  { word: 'RHYTHM', font: 'playfair' },
  { word: 'WEIGHT', font: 'grotesk' },
  { word: 'GAUGE', font: 'playfair' },
  { word: 'STROKE', font: 'grotesk' },
];

export interface RoundMeta {
  name: string;
  title: string;
  instruction: string;
  blurb: string;
}

export const ROUND_META: Record<RoundKind, RoundMeta> = {
  kern: {
    name: 'Kern',
    title: 'Kern the word.',
    instruction: 'Drag a letter, or focus it and nudge with ← →.',
    blurb: 'Close the distance between letters.',
  },
  track: {
    name: 'Track',
    title: 'Let it breathe.',
    instruction: 'Slide the tracking until the word sits evenly.',
    blurb: 'Loosen a word until it holds together.',
  },
  lead: {
    name: 'Lead',
    title: 'Set the leading.',
    instruction: 'Slide the leading until the paragraph reads as a column.',
    blurb: 'Set the space between lines.',
  },
  pair: {
    name: 'Pair',
    title: 'Trust your eye.',
    instruction: 'Pick the pair that is spaced correctly.',
    blurb: 'Spot the better-spaced pair.',
  },
  weight: {
    name: 'Weight',
    title: 'Match the weight.',
    instruction: 'Slide until the stroke matches the specimen above.',
    blurb: 'Match the stroke of the specimen.',
  },
};
