import { useEffect, useState } from 'react';

interface StickyPlayProps {
  issue: number;
  onPlay: () => void;
}

/** Slides in once the hero is behind you, so the set is always one tap away. */
export function StickyPlay({ issue, onPlay }: StickyPlayProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const footer = document.querySelector<HTMLElement>('.site-foot');
      const pastHero = window.scrollY > window.innerHeight * 0.82;
      const atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 90 : false;
      setShow(pastHero && !atFooter);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={`sticky-play${show ? ' is-on' : ''}`} aria-hidden={!show}>
      <div className="page sticky-play__inner">
        <span className="pill sticky-play__issue">
          <span className="pill__dot" />
          Issue № <b>{issue}</b>
        </span>
        <span className="sticky-play__copy">5 rounds · ≈ 2 min · scored /100</span>
        <button className="btn sticky-play__btn" type="button" tabIndex={show ? 0 : -1} onClick={onPlay}>
          Play today’s set
          <span className="btn__arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
