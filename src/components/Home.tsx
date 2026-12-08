import { useRef, type PointerEvent } from 'react';
import { useReveal } from '../hooks/useReveal';
import { DrillCards } from './DrillCards';
import { Faq } from './Faq';
import { Features } from './Features';
import { HeroPair } from './HeroPair';
import { Marquee } from './Marquee';
import { MiniKern } from './MiniKern';
import { ScoreLab } from './ScoreLab';
import { ScrollProgress, CountUp } from './ScrollProgress';
import { Seal } from './Seal';
import { StickyPlay } from './StickyPlay';
import { WeekStrip } from './WeekStrip';
import { Word } from './Word';
import { ROUND_META } from '../game/content';
import { dateLabel } from '../game/day';
import { bestScore, currentStreak, playCount, todayRecord, type Store } from '../game/storage';
import { FONTS, type DaySet, type KernRound } from '../game/types';

interface HomeProps {
  day: DaySet;
  store: Store;
  onPlay: () => void;
}

const DIFFICULTY = ['Fair', 'Tricky', 'Brutal'] as const;

export function Home({ day, store, onPlay }: HomeProps) {
  useReveal('home');
  const hero = useRef<HTMLElement>(null);
  const kern = day.rounds.find((round): round is KernRound => round.kind === 'kern');
  const record = todayRecord(store, day.date);
  const streak = currentStreak(store, day.date);
  const best = bestScore(store);
  const played = playCount(store);
  const difficulty = DIFFICULTY[day.issue % DIFFICULTY.length] ?? 'Fair';
  const fontName = kern ? FONTS[kern.font].name : '—';

  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    const node = hero.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <main id="top">
      <ScrollProgress />

      <section className="hero" ref={hero} onPointerMove={trackPointer}>
        <div className="page hero__inner">
          <div className="hero__copy">
            <div className="hero__badges" data-reveal>
              <span className="pill">
                <span className="pill__dot" />
                Live · Issue № <b>{day.issue}</b>
              </span>
              <span className="hero__date label">{dateLabel(day.date)}</span>
            </div>

            <h1 className="hero__title">
              <span className="hero__line">
                <span>Read the space</span>
              </span>
              <span className="hero__line">
                <span>
                  between <em>letters.</em>
                </span>
              </span>
            </h1>

            <p className="hero__lede" data-reveal style={{ transitionDelay: '380ms' }}>
              A five-round daily drill for people who care where the letters sit. Close the gaps, set
              the leading, match the weight — and find out what your eye is worth, out of one hundred.
            </p>

            <div className="hero__actions" data-reveal style={{ transitionDelay: '460ms' }}>
              <button className="btn" type="button" onClick={onPlay}>
                {record ? 'Play again' : 'Play today’s set'}
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <a className="btn btn--ghost" href="#drill">
                See the five rounds
                <span className="btn__arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>

            <ul className="hero__features" data-reveal style={{ transitionDelay: '520ms' }}>
              <li>≈ 2 minutes</li>
              <li>No sign-up</li>
              <li>Same set for everyone</li>
            </ul>
          </div>

          <HeroPair />

          <a className="hero__cue" href="#drill">
            <span className="hero__cue-line" aria-hidden="true" />
            <span className="label">Five rounds below</span>
          </a>
        </div>
      </section>

      <section className="specimen page" aria-label="Today’s specimen">
        <div className="specimen__panel panel" data-reveal>
          <Seal label="Kerning Club" className="specimen__seal" />
          <span className="pill specimen__pill">
            <span className="pill__dot" />
            Today’s specimen
          </span>

          <div className="specimen__word">
            {kern ? (
              <Word
                word={kern.word}
                font={kern.font}
                offsets={[0, ...kern.ideal]}
                size="clamp(64px, 11vw, 128px)"
                decorative
              />
            ) : null}
          </div>

          <dl className="specimen__facts">
            <div>
              <dt className="label">Typeface</dt>
              <dd>{fontName}</dd>
            </div>
            <div>
              <dt className="label">Difficulty</dt>
              <dd>{difficulty}</dd>
            </div>
            <div>
              <dt className="label">Rounds</dt>
              <dd className="num">05</dd>
            </div>
            <div>
              <dt className="label">Set</dt>
              <dd className="num">№ {day.issue}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="stats page" aria-label="Your record">
        <div className="stat" data-reveal>
          <span className="label">Streak</span>
          <span className="stat__value">
            <CountUp value={streak} />
            <small>days</small>
          </span>
        </div>
        <div className="stat" data-reveal style={{ transitionDelay: '60ms' }}>
          <span className="label">Today</span>
          <span className="stat__value">
            <b className="num">{record ? String(record.score) : '—'}</b>
            <small>{record ? '/ 100' : 'unplayed'}</small>
          </span>
        </div>
        <div className="stat" data-reveal style={{ transitionDelay: '120ms' }}>
          <span className="label">Personal best</span>
          <span className="stat__value">
            <b className="num">{best > 0 ? String(best) : '—'}</b>
            <small>{best > 0 ? '/ 100' : 'no runs'}</small>
          </span>
        </div>
        <div className="stat" data-reveal style={{ transitionDelay: '180ms' }}>
          <span className="label">Issues played</span>
          <span className="stat__value">
            <CountUp value={played} />
            <small>sets</small>
          </span>
        </div>
      </section>

      <Marquee />

      <section className="numbers page" aria-label="The format">
        <div className="numbers__grid">
          {[
            { value: 5, pad: 2, label: 'Rounds', note: 'Kern · Track · Lead · Pair · Weight' },
            { value: 100, pad: 3, label: 'Points', note: 'Averaged from five round scores' },
            { value: 2, pad: 2, label: 'Minutes', note: 'About the length of a coffee' },
            { value: day.issue, pad: 3, label: 'Issues', note: 'Printed since January 2026' },
          ].map((item, index) => (
            <div
              className="numbers__cell"
              key={item.label}
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span className="label">{item.label}</span>
              <b>
                <CountUp value={item.value} pad={item.pad} />
              </b>
              <span className="numbers__note">{item.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="drill page" id="drill" aria-labelledby="drill-title">
        <header className="section-head" data-reveal>
          <p className="label">The set</p>
          <h2 className="section-title display" id="drill-title">
            Five rounds, <em>no mercy.</em>
          </h2>
          <p className="section-copy">
            Each round isolates one decision a compositor makes by eye. Nothing is decorative: every
            move you make is measured against an optical target.
          </p>
        </header>
        <DrillCards />
      </section>

      <section className="try page" id="try" aria-labelledby="try-title">
        <div className="try__grid">
          <div className="try__copy" data-reveal>
            <p className="label">Hands on</p>
            <h2 className="section-title display" id="try-title">
              Try the <em>first round.</em>
            </h2>
            <p className="section-copy">
              This is the real kern mechanic, running on this page. The club spacing is already set;
              your job is to find it without peeking.
            </p>
            <ul className="try__list">
              <li>
                <span className="num">01</span> Drag any letter after the first.
              </li>
              <li>
                <span className="num">02</span> Arrow keys nudge by 0.002 em; Shift for bigger steps.
              </li>
              <li>
                <span className="num">03</span> Reveal the target only when you’ve committed.
              </li>
            </ul>
          </div>

          <MiniKern onPlay={onPlay} />
        </div>
      </section>

      <ScoreLab />

      <section className="features page" id="features" aria-labelledby="features-title">
        <header className="section-head" data-reveal>
          <p className="label">Why this exists</p>
          <h2 className="section-title display" id="features-title">
            Built like a tool, <em>not a toy.</em>
          </h2>
          <p className="section-copy">
            No dark patterns, no account wall, no 40-megabyte framework. A small, sharp daily
            practice — the way a club should be.
          </p>
        </header>
        <Features />
      </section>

      <section className="record page" id="record" aria-labelledby="record-title">
        <div className="record__grid">
          <div className="record__copy" data-reveal>
            <p className="label">Your record</p>
            <h2 className="section-title display" id="record-title">
              A week of <em>looking closer.</em>
            </h2>
            <p className="section-copy">
              Streaks, bests and every issue you’ve played live in this browser only. Clear the site
              data and the club forgets you — that is the whole privacy policy.
            </p>

            <div className="record__totals">
              <div>
                <span className="label">Best</span>
                <b>{best > 0 ? <CountUp value={best} pad={0} /> : '—'}</b>
              </div>
              <div>
                <span className="label">Played</span>
                <b>
                  <CountUp value={played} />
                </b>
              </div>
              <div>
                <span className="label">Streak</span>
                <b>
                  <CountUp value={streak} />
                </b>
              </div>
            </div>
          </div>

          <div className="record__week panel" data-reveal style={{ transitionDelay: '90ms' }}>
            <div className="record__week-head">
              <span className="label">Last seven days</span>
              <span className="label">{played > 0 ? 'stored locally' : 'start today'}</span>
            </div>
            <WeekStrip store={store} today={day.date} />
            <p className="record__empty">
              {played > 0
                ? 'The squares fill as you play. Only your best run of each day is kept.'
                : 'No runs yet — today’s set would look good in the last square.'}
            </p>
          </div>
        </div>
      </section>

      <Marquee
        words={['Optical', 'Not mathematical', 'The eye signs off', 'One set a day']}
        reverse
        outline
      />

      <section className="creed page" aria-label="Club rules">
        <div className="creed__panel panel" data-reveal>
          <p className="label">From the club rules</p>
          <p className="display creed__line">
            The eye is a muscle. <em>Train it daily.</em>
          </p>
          <div className="creed__foot">
            <p className="creed__note">
              One set a day · same set for everyone · no accounts, no ads, no streak guilt
            </p>
            <button className="btn btn--ghost" type="button" onClick={onPlay}>
              {record ? 'Beat today’s score' : 'Take today’s set'}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="faq-section page" id="faq" aria-labelledby="faq-title">
        <div className="faq-section__grid">
          <div className="faq-section__head" data-reveal>
            <p className="label">Questions</p>
            <h2 className="section-title display" id="faq-title">
              The fine print, <em>in plain type.</em>
            </h2>
            <p className="section-copy">
              Six answers, no marketing. If something is still unclear, the club is small enough that
              the rules fit on one page.
            </p>
          </div>
          <div data-reveal style={{ transitionDelay: '80ms' }}>
            <Faq />
          </div>
        </div>
      </section>

      <section className="cta page" aria-labelledby="cta-title">
        <div className="cta__panel panel" data-reveal>
          <div className="cta__ghost" aria-hidden="true">
            KC
          </div>
          <p className="label">
            Issue № {day.issue} · {dateLabel(day.date)}
          </p>
          <h2 className="display cta__title" id="cta-title">
            Today’s set is <em>waiting.</em>
          </h2>
          <p className="cta__copy">
            Five rounds, two minutes, one number. The streak starts with showing up.
          </p>
          <div className="cta__actions">
            <button className="btn" type="button" onClick={onPlay}>
              {record ? 'Play again' : 'Play today’s set'}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </button>
            <span className="mono cta__meta">No sign-up · free · {ROUND_META.kern.name} first</span>
          </div>
        </div>
      </section>

      <StickyPlay issue={day.issue} onPlay={onPlay} />
    </main>
  );
}
