import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { FONTS, type FontKey } from '../game/types';

interface WordProps {
  word: string;
  font: FontKey;
  /** Offset per letter in em. The first letter is the anchor. */
  offsets?: readonly number[];
  weight?: number;
  tracking?: number;
  size?: string;
  className?: string;
  decorative?: boolean;
  onSetOffset?: (index: number, value: number) => void;
  selected?: number | null;
  onSelect?: (index: number) => void;
}

interface DragState {
  index: number;
  startX: number;
  base: number;
  em: number;
}

const clampOffset = (value: number) => Math.max(-0.18, Math.min(0.2, Math.round(value * 1000) / 1000));

export function Word({
  word,
  font,
  offsets,
  weight,
  tracking,
  size,
  className = '',
  decorative = false,
  onSetOffset,
  selected = null,
  onSelect,
}: WordProps) {
  const drag = useRef<DragState | null>(null);
  const interactive = typeof onSetOffset === 'function';
  const letters = [...word];

  const handlePointerDown = (event: PointerEvent<HTMLSpanElement>, index: number) => {
    if (!interactive || index === 0) return;
    const em = Number.parseFloat(getComputedStyle(event.currentTarget).fontSize) || 64;
    drag.current = { index, startX: event.clientX, base: offsets?.[index] ?? 0, em };
    event.currentTarget.setPointerCapture(event.pointerId);
    onSelect?.(index);
    event.preventDefault();
  };

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>, index: number) => {
    const state = drag.current;
    if (!state || state.index !== index || !onSetOffset) return;
    const delta = (event.clientX - state.startX) / state.em;
    onSetOffset(index, clampOffset(state.base + delta));
  };

  const endDrag = () => {
    drag.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>, index: number) => {
    if (!onSetOffset) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== '0') return;
    event.preventDefault();
    onSelect?.(index);
    if (event.key === '0') {
      onSetOffset(index, 0);
      return;
    }
    const step = event.shiftKey ? 0.012 : 0.002;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    onSetOffset(index, clampOffset((offsets?.[index] ?? 0) + direction * step));
  };

  return (
    <div
      className={`word ${className}`.trim()}
      style={{
        fontFamily: FONTS[font].stack,
        fontSize: size,
        fontWeight: weight ?? 400,
        letterSpacing: tracking === undefined ? undefined : `${tracking}em`,
      }}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : word}
      role={decorative ? undefined : 'group'}
    >
      {letters.map((letter, index) => {
        const offset = offsets?.[index] ?? 0;
        const draggable = interactive && index > 0;

        return (
          <span
            key={`${letter}-${index}`}
            className={`word__letter${draggable ? ' is-draggable' : ''}${
              selected === index ? ' is-selected' : ''
            }`}
            style={{ transform: `translateX(${offset}em)` }}
            role={draggable ? 'slider' : undefined}
            tabIndex={draggable ? 0 : undefined}
            aria-label={draggable ? `Letter ${letter}` : undefined}
            aria-valuemin={draggable ? -18 : undefined}
            aria-valuemax={draggable ? 20 : undefined}
            aria-valuenow={draggable ? Math.round(offset * 1000) : undefined}
            aria-valuetext={draggable ? `${(offset * 100).toFixed(1)} percent of an em` : undefined}
            onPointerDown={(event) => handlePointerDown(event, index)}
            onPointerMove={(event) => handlePointerMove(event, index)}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onFocus={() => draggable && onSelect?.(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}
