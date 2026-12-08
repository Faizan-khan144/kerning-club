interface MarqueeProps {
  words?: readonly string[];
  reverse?: boolean;
  outline?: boolean;
}

const DEFAULT_WORDS = ['Kern', 'Track', 'Lead', 'Pair', 'Weight', 'Score', 'Repeat'];

/** Slow editorial ticker. Duplicated so the loop is seamless. */
export function Marquee({ words = DEFAULT_WORDS, reverse = false, outline = false }: MarqueeProps) {
  return (
    <div
      className={`marquee${reverse ? ' marquee--reverse' : ''}${outline ? ' marquee--outline' : ''}`}
      aria-hidden="true"
    >
      <div className="marquee__track">
        {[0, 1, 2].map((pass) => (
          <div className="marquee__run" key={pass}>
            {words.map((word) => (
              <span className="marquee__item" key={`${pass}-${word}`}>
                {word}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
