import { useState } from 'react';
import { scoreKern } from '../../game/scoring';
import type { KernRound } from '../../game/types';
import { RoundFrame } from '../RoundFrame';
import { Word } from '../Word';

interface KernRoundViewProps {
  round: KernRound;
  index: number;
  isLast: boolean;
  onDone: (score: number) => void;
}

export function KernRoundView({ round, index, isLast, onDone }: KernRoundViewProps) {
  const [offsets, setOffsets] = useState<readonly number[]>(round.start);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const setOffset = (target: number, value: number) => {
    setOffsets((current) => current.map((offset, position) => (position === target ? value : offset)));
  };

  const reveal = () => {
    setScore(scoreKern(offsets, round));
    setSubmitted(true);
  };

  const selectedOffset = selected === null ? 0 : offsets[selected] ?? 0;

  return (
    <RoundFrame
      round={round}
      index={index}
      submitted={submitted}
      score={score}
      onReveal={reveal}
      onNext={() => onDone(score)}
      isLast={isLast}
      hint={
        <>
          <span className="kbd">drag</span> any letter
          <span className="hint-sep">·</span>
          <span className="kbd">←</span>
          <span className="kbd">→</span> to nudge
        </>
      }
      comparison={
        <div className="compare">
          <div className="compare__row">
            <span className="label">Yours</span>
            <Word word={round.word} font={round.font} offsets={offsets} size="34px" />
          </div>
          <div className="compare__row compare__row--target">
            <span className="label">Club</span>
            <Word word={round.word} font={round.font} offsets={[0, ...round.ideal]} size="34px" />
          </div>
        </div>
      }
    >
      <div className="kern">
        <Word
          word={round.word}
          font={round.font}
          offsets={offsets}
          size="clamp(52px, 14vw, 136px)"
          className="kern__word"
          onSetOffset={setOffset}
          selected={selected}
          onSelect={setSelected}
        />
        <div className="kern__rule" aria-hidden="true" />
        <div className="kern__readout" aria-live="polite">
          {selected === null ? (
            <span className="label">Select a letter to begin</span>
          ) : (
            <span className="label">
              Letter {String(round.word[selected])} · <b className="num">{selectedOffset.toFixed(3)}</b> em
            </span>
          )}
        </div>
      </div>
    </RoundFrame>
  );
}
