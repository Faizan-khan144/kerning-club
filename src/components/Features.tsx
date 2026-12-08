import { useSpotlight } from '../hooks/useSpotlight';

type IconName = 'calendar' | 'ruler' | 'share' | 'keyboard' | 'lock' | 'type';

const FEATURES: { title: string; copy: string; icon: IconName }[] = [
  {
    icon: 'calendar',
    title: 'One set a day',
    copy: 'A new issue prints at midnight, local time. Same five rounds for everyone, no grind, no endless mode.',
  },
  {
    icon: 'ruler',
    title: 'Scored honestly',
    copy: 'Every answer sits on a tolerance band. Hit the optical target for 100, drift to the edge for nothing.',
  },
  {
    icon: 'share',
    title: 'Share in one tap',
    copy: 'A 1200×630 card in the club’s type, generated in the browser. No watermark, no login wall.',
  },
  {
    icon: 'keyboard',
    title: 'Keyboard-first',
    copy: 'Arrow keys nudge letters, Shift makes bigger steps, Enter reveals. Play the whole set without a mouse.',
  },
  {
    icon: 'lock',
    title: 'Nothing to sign up for',
    copy: 'Scores and streaks live in localStorage. No account, no email, no analytics script following you around.',
  },
  {
    icon: 'type',
    title: 'Real type, self-hosted',
    copy: 'Five open-source families ship with the page. No font CDN, no layout shift, no tracking pixels.',
  },
];

function Icon({ name }: { name: IconName }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (name) {
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 11h18" />
        </svg>
      );
    case 'ruler':
      return (
        <svg {...props}>
          <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
          <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
        </svg>
      );
    case 'share':
      return (
        <svg {...props}>
          <path d="M12 3v12M8 7l4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M10 14h4" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M4 6h16M12 6v13M8 19h8" />
        </svg>
      );
  }
}

export function Features() {
  const spotlight = useSpotlight();

  return (
    <div className="features__grid">
      {FEATURES.map((feature, index) => (
        <article
          className="feature panel"
          key={feature.title}
          data-reveal
          style={{ transitionDelay: `${(index % 3) * 70}ms` }}
          onPointerMove={spotlight}
        >
          <span className="feature__icon">
            <Icon name={feature.icon} />
          </span>
          <h3 className="feature__title">{feature.title}</h3>
          <p className="feature__copy">{feature.copy}</p>
        </article>
      ))}
    </div>
  );
}
