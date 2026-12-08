import { useEffect, useRef, useState } from 'react';
import { scoreDistance } from '../game/scoring';
import { Word } from './Word';

const TARGET = -0.055;
const TOLERANCE = 0.055;
const START = 0.13;

const clampGap = (value: number) => Math.max(-0.18, Math.min(0.2, Math.round(value * 1000) / 1000));

/**
 * The club's whole idea in one control: A and V, badly spaced, waiting for a
 * thumb. It demos the trick once on load, then gets out of the way.
 */
export function HeroPair() {
  const [gap, setGap] = useState(START);
  const [touched, setTouched] = useState(false);
  const [showTarget, setShowTarget] = useState(false);
  const touchedRef = useRef(false);
  const frame = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = performance.now();
    const duration = 4200;
    const out = -0.048;

    const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);
    const easeInOut = (value: number) =>
      value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);

      if (!touchedRef.current) {
        if (progress < 0.42) {
          // Loose, then tuck in — the club's spacing, shown once.
          const local = easeOut(progress / 0.42);
          setGap(clampGap(START + (out - START) * local));
        } else if (progress < 0.64) {
          setGap(clampGap(out));
        } else {
          // Ease back out so the visitor has something to fix.
          const local = easeInOut((progress - 0.64) / 0.36);
          setGap(clampGap(out + (START - out) * local));
        }
      }

      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else if (!touchedRef.current) {
        setGap(START);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const handleSet = (index: number, value: number) => {
    if (index !== 1) return;
    touchedRef.current = true;
    setTouched(true);
    setGap(clampGap(value));
  };

  const score = scoreDistance(gap, TARGET, TOLERANCE);

  return (
    <aside className="hero-lab" data-reveal style={{ transitionDelay: '300ms' }}>
      <div className="hero-lab__head">
        <span className="pill">
          <span className="pill__dot" />
          Live kern pair
        </span>
        <span className="label hero-lab__font">Playfair Display · 240 pt</span>
      </div>

      <div className="hero-lab__stage">
        <span className="hero-lab__guide hero-lab__guide--cap" aria-hidden="true" />
        <span className="hero-lab__guide hero-lab__guide--base" aria-hidden="true" />
        <span className="hero-lab__bracket" aria-hidden="true">
          <i />
          <b className="num">{gap.toFixed(3)} em</b>
          <i />
        </span>

        <div className="hero-lab__word">
          <Word
            word="AV"
            font="playfair"
            offsets={[0, gap]}
            size="clamp(118px, 15vw, 216px)"
            onSetOffset={handleSet}
            className="hero-lab__pair"
          />
        </div>

        <span className="hero-lab__drag" aria-hidden="true">
          drag the V
        </span>

        <div className={`hero-lab__target${showTarget ? ' is-on' : ''}`} aria-hidden={!showTarget}>
          <span className="label">Club</span>
          <Word word="AV" font="playfair" offsets={[0, TARGET]} size="34px" decorative />
        </div>
      </div>

      <div className="hero-lab__foot">
        <div className="hero-lab__read">
          <span className="label">Optical score</span>
          <span className="hero-lab__score">
            <b className="num" aria-live="polite">
              {touched ? score : '—'}
            </b>
            <span className="hero-lab__of">/100</span>
          </span>
        </div>

        <button
          className="btn btn--ghost hero-lab__reveal"
          type="button"
          aria-pressed={showTarget}
          onClick={() => setShowTarget((value) => !value)}
        >
          {showTarget ? 'Hide club spacing' : 'Reveal club spacing'}
        </button>
      </div>

      <p className="hero-lab__hint">
        {touched
          ? score >= 90
            ? 'Tight, confident, correct.'
            : 'Keep going — the V wants to tuck under the A.'
          : 'Drag the V, or focus it and use ← →.'}
      </p>
    </aside>
  );
}
