import { useSpotlight } from '../hooks/useSpotlight';

const DRILLS = [
  {
    number: '01',
    name: 'Kern',
    copy: 'Drag the gaps shut. The target is optical, not mathematical — the eye signs off, not the grid.',
    art: 'kern',
  },
  {
    number: '02',
    name: 'Track',
    copy: 'Loosen a word until it holds together. Too tight and it crowds; too loose and it falls apart.',
    art: 'track',
  },
  {
    number: '03',
    name: 'Lead',
    copy: 'Set the leading until the paragraph reads as a column. Lines are a rhythm, not a list.',
    art: 'lead',
  },
  {
    number: '04',
    name: 'Pair',
    copy: 'Two settings, one is right. Pick the pair with the better spacing before the clock in your head runs out.',
    art: 'pair',
  },
  {
    number: '05',
    name: 'Weight',
    copy: 'Match the stroke, not the width. The last round is the one that separates the eye from the guess.',
    art: 'weight',
  },
] as const;

function Art({ kind }: { kind: (typeof DRILLS)[number]['art'] }) {
  if (kind === 'kern') {
    return (
      <div className="art art--kern" aria-hidden="true">
        <span>A</span>
        <span>V</span>
        <i />
      </div>
    );
  }

  if (kind === 'track') {
    return (
      <div className="art art--track" aria-hidden="true">
        <span>T</span>
        <span>R</span>
        <span>A</span>
        <span>C</span>
        <span>K</span>
        <i />
      </div>
    );
  }

  if (kind === 'lead') {
    return (
      <div className="art art--lead" aria-hidden="true">
        <i style={{ width: '82%' }} />
        <i style={{ width: '68%' }} />
        <i style={{ width: '76%' }} />
        <i style={{ width: '44%' }} />
      </div>
    );
  }

  if (kind === 'pair') {
    return (
      <div className="art art--pair" aria-hidden="true">
        <span>A</span>
        <span>B</span>
      </div>
    );
  }

  return (
    <div className="art art--weight" aria-hidden="true">
      <span>Aa</span>
      <span>Aa</span>
    </div>
  );
}

export function DrillCards() {
  const spotlight = useSpotlight();

  return (
    <div className="drill__grid">
      {DRILLS.map((drill, index) => (
        <article
          className={`drill__card panel drill__card--${drill.art}`}
          key={drill.number}
          data-ghost={drill.number}
          data-reveal
          style={{ transitionDelay: `${index * 60}ms` }}
          onPointerMove={spotlight}
        >
          <header className="drill__top">
            <h3 className="drill__name">{drill.name}</h3>
            <span className="num drill__num">{drill.number}</span>
          </header>
          <p className="drill__copy">{drill.copy}</p>
          <Art kind={drill.art} />
        </article>
      ))}
    </div>
  );
}
