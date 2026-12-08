import { useState } from 'react';
import { scoreDistance, TOLERANCE } from '../../game/scoring';
import { FONTS, type LeadRound, type TrackRound, type WeightRound } from '../../game/types';
import { Dial } from '../Dial';
import { RoundFrame } from '../RoundFrame';
import { Word } from '../Word';

interface BaseProps<T> {
  round: T;
  index: number;
  isLast: boolean;
  onDone: (score: number) => void;
}

export function TrackRoundView({ round, index, isLast, onDone }: BaseProps<TrackRound>) {
  const [value, setValue] = useState(round.start);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const reveal = () => {
    setScore(scoreDistance(value, round.target, TOLERANCE.track));
    setSubmitted(true);
  };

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
          <span className="kbd">drag</span> the dial
          <span className="hint-sep">·</span>
          <span className="kbd">←</span>
          <span className="kbd">→</span> for fine steps
        </>
      }
      comparison={
        <div className="compare">
          <div className="compare__row">
            <span className="label">Yours</span>
            <Word word={round.word} font={round.font} tracking={value} size="30px" />
          </div>
          <div className="compare__row compare__row--target">
            <span className="label">Club</span>
            <Word word={round.word} font={round.font} tracking={round.target} size="30px" />
          </div>
        </div>
      }
    >
      <div className="slider-stage">
        <div className="slider-stage__specimen">
          <Word word={round.word} font={round.font} tracking={value} size="clamp(40px, 9vw, 92px)" />
        </div>
        <Dial
          label="Letter-spacing"
          value={value}
          min={round.min}
          max={round.max}
          step={0.001}
          display={value.toFixed(3)}
          unit="em"
          onChange={setValue}
        />
      </div>
    </RoundFrame>
  );
}

export function LeadRoundView({ round, index, isLast, onDone }: BaseProps<LeadRound>) {
  const [value, setValue] = useState(round.start);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const reveal = () => {
    setScore(scoreDistance(value, round.target, TOLERANCE.lead));
    setSubmitted(true);
  };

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
          <span className="kbd">drag</span> the dial
          <span className="hint-sep">·</span>
          read it as a column, not a list
        </>
      }
      comparison={
        <div className="compare compare--stack">
          <div className="lead-sample">
            <span className="label">Yours · {value.toFixed(2)}</span>
            <p style={{ fontFamily: FONTS[round.font].stack, lineHeight: value }}>
              The space between the lines is a decision.
            </p>
          </div>
          <div className="lead-sample">
            <span className="label">Club · {round.target.toFixed(2)}</span>
            <p style={{ fontFamily: FONTS[round.font].stack, lineHeight: round.target }}>
              The space between the lines is a decision.
            </p>
          </div>
        </div>
      }
    >
      <div className="lead-stage">
        <div
          className="lead-stage__text"
          style={{ fontFamily: FONTS[round.font].stack, lineHeight: value }}
        >
          {round.sentence}
        </div>
      </div>
      <Dial
        label="Leading"
        value={value}
        min={round.min}
        max={round.max}
        step={0.01}
        display={value.toFixed(2)}
        unit="line"
        onChange={setValue}
      />
    </RoundFrame>
  );
}

export function WeightRoundView({ round, index, isLast, onDone }: BaseProps<WeightRound>) {
  const [value, setValue] = useState(round.start);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const reveal = () => {
    setScore(scoreDistance(value, round.target, TOLERANCE.weight));
    setSubmitted(true);
  };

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
          match the <span className="kbd">stroke</span>, not the width
        </>
      }
      comparison={
        <div className="compare">
          <div className="compare__row">
            <span className="label">Yours</span>
            <Word word={round.word} font={round.font} weight={value} size="30px" />
          </div>
          <div className="compare__row compare__row--target">
            <span className="label">Club</span>
            <Word word={round.word} font={round.font} weight={round.target} size="30px" />
          </div>
        </div>
      }
    >
      <div className="weight-stage">
        <div className="weight-stage__specimen">
          <span className="label">Specimen</span>
          <Word word={round.word} font={round.font} weight={round.target} size="32px" />
        </div>
        <div className="weight-stage__live">
          <Word word={round.word} font={round.font} weight={value} size="clamp(40px, 9vw, 92px)" />
        </div>
      </div>
      <Dial
        label="Font weight"
        value={value}
        min={round.min}
        max={round.max}
        step={10}
        display={String(Math.round(value))}
        unit="wght"
        onChange={setValue}
      />
    </RoundFrame>
  );
}
