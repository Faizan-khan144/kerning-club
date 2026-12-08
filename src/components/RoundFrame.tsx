import { useEffect, type ReactNode } from 'react';
import { ROUND_META } from '../game/content';
import { roundVerdict } from '../game/scoring';
import { FONTS, type Round } from '../game/types';

interface RoundFrameProps {
  round: Round;
  index: number;
  submitted: boolean;
  score: number;
  onNext: () => void;
  onReveal?: () => void;
  isLast: boolean;
  hint?: ReactNode;
  comparison?: ReactNode;
  children: ReactNode;
}

const pad = (value: number) => String(value).padStart(2, '0');

export function RoundFrame({
  round,
  index,
  submitted,
  score,
  onNext,
  onReveal,
  isLast,
  hint,
  comparison,
  children,
}: RoundFrameProps) {
  const meta = ROUND_META[round.kind];
  const font = round.kind === 'pair' ? round.trials[0]?.font ?? 'geist' : round.font;

  useEffect(() => {
    if (!onReveal || submitted) return;
    const handle = (event: KeyboardEvent) => {
      if (event.key !== 'Enter') return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'BUTTON' || tag === 'TEXTAREA') return;
      event.preventDefault();
      onReveal();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [onReveal, submitted]);

  return (
    <section className="round" aria-labelledby={`round-title-${index}`}>
      <header className="round__head">
        <div className="round__kicker">
          <span className="label">
            Round {pad(index + 1)} <span className="round__of">/ 05</span>
          </span>
          <span className="label round__font">{FONTS[font].name}</span>
        </div>
        <h2 className="display round__title" id={`round-title-${index}`}>
          {meta.title}
        </h2>
        <p className="round__instruction">{meta.instruction}</p>
      </header>

      <div className="round__stage">{children}</div>

      <footer className={`round__foot${submitted ? ' is-revealed' : ''}`}>
        {submitted ? (
          <div className="verdict">
            <div className="verdict__score">
              <b className="num">{score}</b>
              <span className="verdict__of">/100</span>
            </div>
            <div className="verdict__body">
              <p className="verdict__line">{roundVerdict(score)}</p>
              {comparison}
            </div>
            <button className="btn verdict__next" type="button" onClick={onNext}>
              {isLast ? 'See result' : 'Next round'}
              <span className="btn__arrow">{isLast ? '↗' : '→'}</span>
            </button>
          </div>
        ) : (
          <>
            <p className="round__hint">{hint}</p>
            {onReveal ? (
              <button className="btn" type="button" onClick={onReveal}>
                Reveal
                <span className="btn__arrow">↵</span>
              </button>
            ) : null}
          </>
        )}
      </footer>
    </section>
  );
}
