import { useEffect, useRef, useState } from 'react';
import { scorePair } from '../../game/scoring';
import type { PairRound } from '../../game/types';
import { RoundFrame } from '../RoundFrame';
import { Word } from '../Word';

interface PairRoundViewProps {
  round: PairRound;
  index: number;
  isLast: boolean;
  onDone: (score: number) => void;
}

const FEEDBACK_MS = 760;
type Side = 'a' | 'b';

export function PairRoundView({ round, index, isLast, onDone }: PairRoundViewProps) {
  const [trialIndex, setTrialIndex] = useState(0);
  const [picked, setPicked] = useState<Side | null>(null);
  const [correct, setCorrect] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const trial = round.trials[trialIndex];
  if (!trial) return null;

  const choose = (side: Side) => {
    if (picked !== null || submitted) return;
    setPicked(side);

    const nextCorrect = correct + (side === trial.good ? 1 : 0);
    if (side === trial.good) setCorrect(nextCorrect);

    timer.current = window.setTimeout(() => {
      if (trialIndex + 1 >= round.trials.length) {
        setScore(scorePair(nextCorrect, round.trials.length));
        setSubmitted(true);
      } else {
        setTrialIndex(trialIndex + 1);
        setPicked(null);
      }
    }, FEEDBACK_MS);
  };

  const offsetsFor = (side: Side) => (side === trial.good ? trial.goodOffsets : trial.badOffsets);

  return (
    <RoundFrame
      round={round}
      index={index}
      submitted={submitted}
      score={score}
      onNext={() => onDone(score)}
      isLast={isLast}
      hint={
        <>
          pick <span className="kbd">A</span> or <span className="kbd">B</span>
          <span className="hint-sep">·</span>
          three pairs, no going back
        </>
      }
      comparison={
        <p className="pair__tally">
          You found <b className="num">{correct}</b> of <b className="num">{round.trials.length}</b> correctly
          spaced pairs.
        </p>
      }
    >
      <div className="pair">
        <div className="pair__meta">
          <span className="label">
            Pair {trialIndex + 1} / {round.trials.length}
          </span>
          <span className="pair__dots" aria-hidden="true">
            {round.trials.map((_, dot) => (
              <i
                key={dot}
                className={`${dot < trialIndex ? 'is-done' : ''}${dot === trialIndex ? ' is-now' : ''}`}
              />
            ))}
          </span>
        </div>

        <div className="pair__grid">
          {(['a', 'b'] as const).map((side) => {
            const state =
              picked === null ? 'idle' : side === trial.good ? 'correct' : picked === side ? 'wrong' : 'settled';

            return (
              <button
                key={side}
                type="button"
                className={`pair__card is-${state}`}
                onClick={() => choose(side)}
                disabled={picked !== null}
                aria-label={`Option ${side.toUpperCase()}, ${trial.word}`}
              >
                <span className="pair__tag mono">{side.toUpperCase()}</span>
                <Word
                  word={trial.word}
                  font={trial.font}
                  offsets={offsetsFor(side)}
                  size="clamp(34px, 6.5vw, 62px)"
                  decorative
                />
                <span className="pair__mark" aria-hidden="true">
                  {picked === null ? '' : side === trial.good ? 'Correct' : picked === side ? 'Off' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </RoundFrame>
  );
}
