import { useEffect, useRef, useState } from 'react';

interface SiteHeaderProps {
  issue: number;
  streak: number;
  onPlay: () => void;
}

const LINKS = [
  { href: '#drill', label: 'Rounds', index: '01' },
  { href: '#try', label: 'Try it', index: '02' },
  { href: '#scoring', label: 'Scoring', index: '03' },
  { href: '#faq', label: 'FAQ', index: '04' },
] as const;

const TICKER = [
  'Five rounds · one set a day',
  'Same set for everyone',
  'Scored out of one hundred',
  'No account · no ads · no noise',
];

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function untilMidnight(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Floating club nav: a live ticker that collapses on scroll, a sliding
 * section indicator and a full-screen menu on small screens.
 */
export function SiteHeader({ issue, streak, onPlay }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState(untilMidnight);
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, on: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(untilMidnight()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((link) => document.querySelector(link.href)).filter(
      (node): node is Element => node !== null,
    );

    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const link = nav.querySelector<HTMLElement>(`a[href="${active}"]`);
      if (!link) {
        setIndicator((current) => ({ ...current, on: false }));
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const rect = link.getBoundingClientRect();
      setIndicator({ left: rect.left - navRect.left, width: rect.width, on: true });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="head-ticker" aria-hidden="true">
        <div className="page head-ticker__inner">
          <span className="head-ticker__live">
            <i />
            Live
          </span>
          <div className="head-ticker__window">
            <div className="head-ticker__track">
              {[0, 1].map((pass) => (
                <span className="head-ticker__run" key={pass}>
                  {TICKER.map((item) => (
                    <span className="head-ticker__item" key={`${pass}-${item}`}>
                      {item}
                      <i />
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
          <span className="head-ticker__clock mono">
            Next set in <b>{clock}</b>
          </span>
        </div>
      </div>

      <div className="page site-head__inner">
        <a className="brand" href="#top" aria-label="Kerning Club, back to the top">
          Kerning&nbsp;<em>Club</em>
          <span className="brand__dot">.</span>
        </a>

        <nav className="head-nav" aria-label="Sections" ref={navRef}>
          <span
            className={`head-nav__indicator${indicator.on ? ' is-on' : ''}`}
            style={{ left: indicator.left, width: indicator.width }}
            aria-hidden="true"
          />
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'is-active' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="head-right">
          <span className="head-issue" title={`Issue № ${issue}`}>
            <i aria-hidden="true" />
            <span className="head-issue__text">
              Issue <b>№ {issue}</b>
            </span>
            {streak > 0 ? <b className="head-streak">{String(streak).padStart(2, '0')}d</b> : null}
          </span>

          <button className="btn head-cta" type="button" onClick={onPlay}>
            Play
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </button>

          <button
            className="head-burger"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`head-menu${open ? ' is-open' : ''}`} id="site-menu" aria-hidden={!open} inert={!open}>
        <nav className="head-menu__nav page" aria-label="Menu">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              style={{ animationDelay: `${80 + index * 60}ms` }}
              onClick={() => setOpen(false)}
            >
              <span className="head-menu__index mono">{link.index}</span>
              <span className="head-menu__label">{link.label}</span>
              <span className="head-menu__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>

        <div className="head-menu__foot page">
          <p className="label">One set a day · same set for everyone</p>
          <button
            className="btn"
            type="button"
            onClick={() => {
              setOpen(false);
              onPlay();
            }}
          >
            Play today’s set
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
