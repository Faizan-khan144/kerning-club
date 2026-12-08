import type { PointerEvent } from 'react';

/**
 * Tracks the pointer inside a card and exposes it as --mx/--my, so the
 * highlight can follow the cursor. Cheap: one listener per hovered card.
 */
export function useSpotlight() {
  return (event: PointerEvent<HTMLElement>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
}
