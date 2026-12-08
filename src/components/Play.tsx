import { useState } from 'react';
import { ROUND_META } from '../game/content';
import type { DayResult, DaySet } from '../game/types';
import { KernRoundView } from './rounds/KernRoundView';
import { PairRoundView } from './rounds/PairRoundView';
import { LeadRoundView, TrackRoundView, WeightRoundView } from './rounds/SliderRounds';

interface PlayProps {
  day: DaySet;
  streak: number;
  onExit: () => void;
  onFinish: (result: DayResult) => void;
}

export function Play({ day, streak, onExit, onFinish }: PlayProps) {
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const round = day.rounds[index];
  const isLast = index === day.rounds.length - 1;
  const points = scores.reduce((total, score) => total + score, 0);

  if (!round) return null;

  const handleDone = (score: number) => {
    const next = [...scores, score];
    if (isLast) {
      const percent = Math.round(next.reduce((total, value) => total + value, 0) / next.length);
      onFinish({ score: percent, rounds: next, kinds: day.rounds.map((entry) => entry.kind) });
      return;
    }
    setScores(next);
    setIndex(index + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="play">
      <header className="play-bar">
        <div className="page play-bar__inner">
          <button className="play-bar__exit" type="button" onClick={onExit}>
            <span aria-hidden="true">←</span> Exit
          </button>

          <ol
            className="play-bar__steps"
            aria-label={`Round ${index + 1} of ${day.rounds.length}`}
          >
            {day.rounds.map((entry, position) => (
              <li
                key={`${entry.kind}-${position}`}
                className={`step${position < index ? ' is-done' : ''}${
                  position === index ? ' is-current' : ''
                }`}
              >
                <span className="step__bar">
                  <span
                    className="step__fill"
                    style={{ transform: `scaleX(${position < index ? 1 : 0})` }}
                  />
                </span>
                <span className="step__name">{ROUND_META[entry.kind].name}</span>
              </li>
            ))}
          </ol>

          <div className="play-bar__score">
            <span className="label">Score</span>
            <b className="num">{String(points).padStart(3, '0')}</b>
            <span className="play-bar__of">/ 500</span>
          </div>
        </div>
      </header>

      <main className="play__main">
        <div className="page">
          <div className="play__round" key={index}>
            {round.kind === 'kern' ? (
              <KernRoundView round={round} index={index} isLast={isLast} onDone={handleDone} />
            ) : null}
            {round.kind === 'track' ? (
              <TrackRoundView round={round} index={index} isLast={isLast} onDone={handleDone} />
            ) : null}
            {round.kind === 'lead' ? (
              <LeadRoundView round={round} index={index} isLast={isLast} onDone={handleDone} />
            ) : null}
            {round.kind === 'pair' ? (
              <PairRoundView round={round} index={index} isLast={isLast} onDone={handleDone} />
            ) : null}
            {round.kind === 'weight' ? (
              <WeightRoundView round={round} index={index} isLast={isLast} onDone={handleDone} />
            ) : null}
          </div>
        </div>
      </main>

      <footer className="play-foot">
        <div className="page play-foot__inner">
          <span className="mono">
            Issue № {day.issue} · the set changes at midnight, local time
          </span>
          <span className="mono">{streak > 0 ? `${streak}-day streak on the line` : 'A new streak starts today'}</span>
        </div>
      </footer>
    </div>
  );
}
