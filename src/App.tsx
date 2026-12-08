import { useEffect, useState } from 'react';
import { Home } from './components/Home';
import { Play } from './components/Play';
import { Result } from './components/Result';
import { SiteHeader } from './components/SiteHeader';
import { buildDay } from './game/day';
import { bestScore, currentStreak, readStore, saveDay, type Store } from './game/storage';
import type { DayResult } from './game/types';

type Screen = 'home' | 'play' | 'result';

export default function App() {
  const [day] = useState(() => buildDay(new Date()));
  const [store, setStore] = useState<Store>(readStore);
  const [screen, setScreen] = useState<Screen>('home');
  const [result, setResult] = useState<DayResult | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const streak = currentStreak(store, day.date);
  const best = bestScore(store);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const titles: Record<Screen, string> = {
      home: 'Kerning Club — a daily typography drill',
      play: `Round set № ${day.issue} — Kerning Club`,
      result: result ? `${result.score}/100 — Kerning Club` : 'Kerning Club',
    };
    document.title = titles[screen];
  }, [screen, day.issue, result]);

  const start = () => {
    setResult(null);
    setScreen('play');
  };

  const finish = (value: DayResult) => {
    setStore((current) => saveDay(current, day.date, value));
    setResult(value);
    setScreen('result');
  };

  return (
    <div className="app">
      <div className="grain" aria-hidden="true" />

      {screen === 'home' ? (
        <>
          <SiteHeader issue={day.issue} streak={streak} onPlay={start} />

          <Home day={day} store={store} onPlay={start} />

          <footer className="site-foot">
            <div className="page site-foot__top">
              <div className="site-foot__lead">
                <span className="brand">
                  Kerning <em>Club</em>
                  <span className="brand__dot">.</span>
                </span>
                <p>An optical training ground. Five rounds a day, no accounts, no noise.</p>
              </div>

              <nav className="site-foot__nav" aria-label="Footer">
                <a href="#drill">The five rounds</a>
                <a href="#try">Try round one</a>
                <a href="#scoring">How scoring works</a>
                <a href="#faq">Questions</a>
              </nav>

              <div className="site-foot__meta">
                <p>Built with React + TypeScript</p>
                <p>Geist, Geist Mono, Playfair Display, Space Grotesk</p>
                <p>No tracking · localStorage only</p>
              </div>
            </div>

            <div className="page site-foot__base">
              <p>Kerning Club · 2026</p>
              <p>Set № {day.issue} · prints at midnight, local time</p>
            </div>
          </footer>
        </>
      ) : null}

      {screen === 'play' ? (
        <Play day={day} streak={streak} onExit={() => setScreen('home')} onFinish={finish} />
      ) : null}

      {screen === 'result' && result ? (
        <Result
          day={day}
          result={result}
          streak={streak}
          best={best}
          onReplay={start}
          onHome={() => setScreen('home')}
          onToast={setToast}
        />
      ) : null}

      <div className={`toast${toast ? ' is-on' : ''}`} role="status" aria-live="polite">
        {toast ?? ''}
      </div>
    </div>
  );
}
