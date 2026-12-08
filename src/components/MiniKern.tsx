import { useState } from 'react';
import { KERN_SPECS } from '../game/content';
import { scoreKern } from '../game/scoring';
import type { KernRound } from '../game/types';
import { Word } from './Word';

const SPEC = KERN_SPECS[0]!;
const START = [0, -0.016, -0.122, 0.02];
const PREVIEW: KernRound = {
  kind: 'kern',
  font: SPEC.font,
  word: SPEC.word,
  ideal: [...SPEC.ideal],
  start: START,
};
const CLUB = [0, ...SPEC.ideal];

interface MiniKernProps {
  onPlay: () => void;
}

/** A real, playable slice of round one, right on the landing page. */
export function MiniKern({ onPlay }: MiniKernProps) {
  const [offsets, setOffsets] = useState<readonly number[]>(START);
  const [showTarget, setShowTarget] = useState(false);
  const score = scoreKern(offsets, PREVIEW);

  const setOffset = (index: number, value: number) => {
    setOffsets((current) => current.map((offset, position) => (position === index ? value : offset)));
  };

  return (
    <div className="mini panel" data-reveal>
      <div className="mini__head">
        <span className="pill">
          <span className="pill__dot" />
          Live demo
        </span>
        <span className="label">Round 01 · Kern</span>
      </div>

      <div className="mini__stage">
        <Word
          word={PREVIEW.word}
          font={PREVIEW.font}
          offsets={offsets}
          size="clamp(52px, 9vw, 104px)"
          onSetOffset={setOffset}
          className="mini__word"
        />
        <div className="mini__rule" aria-hidden="true" />
        <p className="mini__hint">
          {score >= 95 ? 'Club standard. Nothing to fix.' : 'Drag a letter — or focus one and use ← →'}
        </p>
      </div>

      <div className="mini__meter">
        <div className="mini__meter-head">
          <span className="label">Your spacing</span>
          <span className="mini__score">
            <b className="num" aria-live="polite">
              {score}
            </b>
            <span className="mini__of">/100</span>
          </span>
        </div>
        <div className="mini__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${score / 100})` }} />
        </div>
      </div>

      <div className={`mini__target${showTarget ? ' is-on' : ''}`} aria-hidden={!showTarget}>
        <span className="label">Club</span>
        <Word word={PREVIEW.word} font={PREVIEW.font} offsets={CLUB} size="30px" decorative />
      </div>

      <div className="mini__foot">
        <div className="mini__actions">
          <button className="btn btn--quiet" type="button" onClick={() => setOffsets(START)}>
            Reset
          </button>
          <button
            className="btn btn--ghost"
            type="button"
            aria-pressed={showTarget}
            onClick={() => setShowTarget((value) => !value)}
          >
            {showTarget ? 'Hide target' : 'Show target'}
          </button>
        </div>
        <button className="btn" type="button" onClick={onPlay}>
          Play the full set
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
