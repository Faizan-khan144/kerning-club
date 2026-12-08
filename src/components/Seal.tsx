import { useId } from 'react';

interface SealProps {
  label: string;
  className?: string;
}

/** Rotating rubber-stamp ring — the club's one piece of ornament. */
export function Seal({ label, className = '' }: SealProps) {
  const pathId = useId().replace(/[:]/g, '');
  const text = `${label} · OPTICAL DIVISION · DAILY ISSUE · `;

  return (
    <svg className={`seal ${className}`.trim()} viewBox="0 0 132 132" aria-hidden="true">
      <circle cx="66" cy="66" r="65" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      <circle cx="66" cy="66" r="44" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <g className="seal__ring">
        <defs>
          <path
            id={pathId}
            d="M66,66 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          fontFamily="'Geist Mono', monospace"
          fontSize="8.6"
          letterSpacing="2.35"
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </g>
      <circle cx="66" cy="66" r="2.4" fill="var(--accent)" />
    </svg>
  );
}
