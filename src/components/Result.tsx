import { useState } from 'react';
import { ROUND_META } from '../game/content';
import { dateLabel } from '../game/day';
import { gradeFor } from '../game/scoring';
import type { DayResult, DaySet } from '../game/types';
import { copyText, saveShareCard, shareText } from '../lib/share';
import { ScoreRing } from './ScoreRing';

interface ResultProps {
  day: DaySet;
  result: DayResult;
  streak: number;
  best: number;
  onReplay: () => void;
  onHome: () => void;
  onToast: (message: string) => void;
}

export function Result({ day, result, streak, best, onReplay, onHome, onToast }: ResultProps) {
  const grade = gradeFor(result.score);
  const [busy, setBusy] = useState(false);

  const handleCard = async () => {
    setBusy(true);
    try {
      await saveShareCard(day, result, streak);
      onToast('Share card saved');
    } catch {
      onToast('Could not draw the card');
    } finally {
      setBusy(false);
    }
  };

  const handleCopy = async () => {
    const copied = await copyText(shareText(day, result, streak));
    onToast(copied ? 'Result copied to clipboard' : 'Clipboard is blocked');
  };

  return (
    <div className="result">
      <header className="result__bar">
        <div className="page result__bar-inner">
          <span className="result__brand">
            Kerning <em>Club</em>
            <span className="brand__dot">.</span>
          </span>
          <span className="label result__bar-issue">
            Issue № {day.issue} · {dateLabel(day.date)}
          </span>
          <button className="result__close" type="button" onClick={onHome}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
      </header>

      <main className="result__main page">
        <article className="cert panel" data-reveal aria-labelledby="cert-title">
          <div className="cert__top">
            <span className="pill">
              <span className="pill__dot" />
              Certificate of attention
            </span>
            <span className="label cert__set">Set № {day.issue}</span>
          </div>

          <div className="cert__hero">
            <ScoreRing score={result.score} />

            <div className="cert__copy">
              <h2 className="display cert__grade" id="cert-title">
                {grade.title}
              </h2>
              <p className="cert__note">{grade.note}</p>

              <div className="cert__meta">
                <span className="mono">
                  Streak <b>{streak}</b>
                </span>
                <span className="mono">
                  Best <b>{best}</b>
                </span>
                <span className="mono">5 rounds</span>
              </div>
            </div>
          </div>

          <div className="cert__rounds">
            {result.rounds.map((score, index) => {
              const kind = result.kinds[index];
              return (
                <div className="rscore" key={`${kind}-${index}`}>
                  <span className="label">{kind ? ROUND_META[kind].name : `R${index + 1}`}</span>
                  <b className="num">{score}</b>
                  <span className="rscore__bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${score / 100})` }} />
                  </span>
                </div>
              );
            })}
          </div>

          <div className="cert__actions">
            <button className="btn" type="button" onClick={handleCard} disabled={busy}>
              {busy ? 'Drawing…' : 'Save share card'}
              <span className="btn__arrow" aria-hidden="true">
                ↓
              </span>
            </button>
            <button className="btn btn--ghost" type="button" onClick={handleCopy}>
              Copy result
              <span className="btn__arrow" aria-hidden="true">
                ⧉
              </span>
            </button>
            <button className="btn btn--quiet" type="button" onClick={onReplay}>
              Play again
            </button>
            <button className="btn btn--quiet" type="button" onClick={onHome}>
              Back home
            </button>
          </div>
        </article>

        <p className="result__note mono">
          Replaying never lowers your best · the next set prints at midnight
        </p>
      </main>
    </div>
  );
}
