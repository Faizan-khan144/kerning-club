import type { CSSProperties } from 'react';

interface DialProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  unit: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function Dial({ label, value, min, max, step, display, unit, disabled, onChange }: DialProps) {
  const decimals = step >= 1 ? 0 : 2;
  const percent = max === min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className={`dial${disabled ? ' is-disabled' : ''}`}>
      <div className="dial__head">
        <span className="label">{label}</span>
        <span className="dial__read">
          <b className="num">{display}</b>
          <span className="dial__unit">{unit}</span>
        </span>
      </div>
      <input
        className="dial__input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={label}
        style={{ '--p': `${percent}%` } as CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="dial__scale" aria-hidden="true">
        <span className="mono">{min.toFixed(decimals)}</span>
        <span className="dial__ticks" />
        <span className="mono">{max.toFixed(decimals)}</span>
      </div>
    </div>
  );
}
