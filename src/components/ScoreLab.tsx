import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const TARGET = 50;
const TOLERANCE = 21;

function scoreFor(value: number): number {
  const error = Math.min(1, Math.abs(value - TARGET) / TOLERANCE);
  return Math.round(100 * (1 - error));
}

function verdictFor(score: number): string {
  if (score >= 92) return 'Dead on. This is what the club calls “optical”.';
  if (score >= 70) return 'Inside the band — the eye forgives a hair.';
  if (score >= 40) return 'Drifting. The gap is starting to read as a mistake.';
  if (score > 0) return 'Edge of tolerance. Nothing left to save.';
  return 'Outside the band. On the page, this is a hole.';
}

/** A live tolerance-band demo: drag, watch the score fall off. */
export function ScoreLab() {
  const [value, setValue] = useState(38);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const score = scoreFor(value);

  return (
    <section className="scoring page" id="scoring" aria-labelledby="scoring-title">
      <div className="scoring__grid">
        <div className="scoring__copy" data-reveal>
          <p className="label">How it is scored</p>
          <h2 className="section-title display" id="scoring-title">
            A score is just a <em>distance.</em>
          </h2>
          <p className="section-copy">
            Every round has an optical target and a tolerance band around it. Land on the target and
            the round is worth 100. Slide to the edge of the band and it is worth nothing. Everything
            between is a straight line.
          </p>

          <ul className="scoring__rules">
            <li>
              <span className="num">01</span>
              <span>
                <b>No dice.</b> The same five rounds every day, in a seeded order — everyone sees
                the same set.
              </span>
            </li>
            <li>
              <span className="num">02</span>
              <span>
                <b>No half marks.</b> Five rounds, each out of 100, averaged into one number.
              </span>
            </li>
            <li>
              <span className="num">03</span>
              <span>
                <b>No replays that count.</b> A better run replaces the day; a worse one is ignored.
              </span>
            </li>
          </ul>
        </div>

        <div className="lab panel" data-reveal style={{ transitionDelay: '90ms' }} ref={ref}>
          <div className="lab__head">
            <span className="pill">
              <span className="pill__dot" />
              Live tolerance band
            </span>
            <span className="lab__score">
              <b className={`num${score >= 92 ? ' is-perfect' : ''}`}>{score}</b>
              <span className="lab__of">/100</span>
            </span>
          </div>

          <div className={`lab__track${inView ? ' is-in' : ''}`}>
            <span
              className="lab__band"
              style={{
                left: `${((TARGET - TOLERANCE) / 100) * 100}%`,
                width: `${((TOLERANCE * 2) / 100) * 100}%`,
              }}
              aria-hidden="true"
            />
            <span className="lab__target" style={{ left: `${TARGET}%` }} aria-hidden="true">
              <i />
              <b>Target</b>
            </span>
            <span className="lab__fill" style={{ width: `${value}%` }} aria-hidden="true" />
            <input
              className="lab__input"
              type="range"
              min={0}
              max={100}
              step={1}
              value={value}
              aria-label="Test a setting's distance from the optical target"
              aria-valuetext={`${score} out of 100`}
              onChange={(event) => setValue(Number(event.target.value))}
            />
            <span className="lab__thumb" style={{ left: `${value}%` }} aria-hidden="true" />
          </div>

          <div className="lab__scale">
            <span>too tight</span>
            <span>optical target</span>
            <span>too loose</span>
          </div>

          <p className="lab__verdict" aria-live="polite">
            {verdictFor(score)}
          </p>

          <div className="lab__legend">
            <span>
              <i className="lab__key lab__key--band" aria-hidden="true" /> tolerance
            </span>
            <span>
              <i className="lab__key lab__key--target" aria-hidden="true" /> target
            </span>
            <span className="mono">drag to test</span>
          </div>
        </div>
      </div>
    </section>
  );
}
