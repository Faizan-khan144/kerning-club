import { dateLabel } from '../game/day';
import { gradeFor, resultSquares } from '../game/scoring';
import type { DayResult, DaySet } from '../game/types';

const BG = '#080706';
const INK = '#F3EFE7';
const MUTED = '#8A8378';
const ACCENT = '#FF6A3D';
const ACCENT_INK = '#120906';
const RULE = 'rgba(243, 239, 231, 0.2)';
const SQUARE = { good: ACCENT, fair: '#8C4B33', poor: '#2A2420' } as const;

export function shareText(day: DaySet, result: DayResult, streak: number): string {
  const streakLine = streak > 0 ? `${streak} day streak · kerning.club` : 'kerning.club';
  return [
    `Kerning Club №${day.issue} — ${result.score}/100`,
    resultSquares(result.rounds),
    streakLine,
  ].join('\n');
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fall through to the legacy path.
  }

  try {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(field);
    return copied;
  } catch {
    return false;
  }
}

/** Word-space tracking, since canvas letterSpacing is not universal. */
function tracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
): number {
  let cursor = x;
  for (const character of text) {
    ctx.fillText(character, cursor, y);
    cursor += ctx.measureText(character).width + spacing;
  }
  return cursor - spacing;
}

function roundedSquare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  radius: number,
  color: string,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + size, y, x + size, y + size, radius);
  ctx.arcTo(x + size, y + size, x, y + size, radius);
  ctx.arcTo(x, y + size, x, y, radius);
  ctx.arcTo(x, y, x + size, y, radius);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** 1200×630 share card, drawn at 2× for crisp screenshots. */
export async function renderShareCard(
  day: DaySet,
  result: DayResult,
  streak: number,
): Promise<HTMLCanvasElement> {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable');

  await document.fonts.ready;
  await Promise.all([
    document.fonts.load('600 250px "Space Grotesk"'),
    document.fonts.load('500 15px "Geist Mono"'),
    document.fonts.load('400 16px "Geist"'),
  ]);

  ctx.scale(2, 2);
  const grade = gradeFor(result.score);

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, width, height);

  // A single accent wash in the corner, matching the site's spotlight.
  const glow = ctx.createRadialGradient(width - 120, -60, 20, width - 120, -60, 420);
  glow.addColorStop(0, 'rgba(255, 106, 61, 0.22)');
  glow.addColorStop(1, 'rgba(255, 106, 61, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = RULE;
  ctx.lineWidth = 1;
  ctx.strokeRect(24.5, 24.5, width - 49, height - 49);
  ctx.strokeStyle = 'rgba(243, 239, 231, 0.08)';
  ctx.strokeRect(32.5, 32.5, width - 65, height - 65);

  // Masthead
  ctx.fillStyle = INK;
  ctx.font = '500 15px "Geist Mono"';
  ctx.textBaseline = 'alphabetic';
  tracked(ctx, 'KERNING CLUB', 64, 92, 3.2);
  ctx.fillStyle = ACCENT;
  ctx.fillRect(64 + 152, 80, 10, 10);

  ctx.fillStyle = MUTED;
  ctx.font = '500 13px "Geist Mono"';
  const meta = `ISSUE № ${day.issue}`;
  const metaWidth =
    [...meta].reduce((sum, character) => sum + ctx.measureText(character).width + 2.4, 0) - 2.4;
  tracked(ctx, meta, width - 64 - metaWidth, 92, 2.4);

  // Score
  ctx.fillStyle = MUTED;
  ctx.font = '500 12px "Geist Mono"';
  tracked(ctx, 'YOUR EYE SCORED', 64, 186, 2.6);

  ctx.fillStyle = INK;
  ctx.font = '600 236px "Space Grotesk"';
  const scoreLabel = String(result.score);
  ctx.fillText(scoreLabel, 58, 372);
  const scoreWidth = ctx.measureText(scoreLabel).width;

  ctx.fillStyle = MUTED;
  ctx.font = '400 24px "Geist Mono"';
  ctx.fillText('/100', 58 + scoreWidth + 16, 372);

  ctx.fillStyle = ACCENT;
  ctx.font = '600 42px "Space Grotesk"';
  ctx.fillText(grade.title, 62, 442);

  // Rounds
  const squareSize = 52;
  const gap = 12;
  const rightX = width - 64 - (squareSize * 5 + gap * 4);
  ctx.fillStyle = MUTED;
  ctx.font = '500 12px "Geist Mono"';
  tracked(ctx, 'ROUND BY ROUND', rightX, 186, 2.6);

  result.rounds.forEach((score, index) => {
    const color = score >= 85 ? SQUARE.good : score >= 55 ? SQUARE.fair : SQUARE.poor;
    const x = rightX + index * (squareSize + gap);
    roundedSquare(ctx, x, 208, squareSize, 3, color);
    ctx.fillStyle = score >= 85 ? ACCENT_INK : INK;
    ctx.font = '500 15px "Geist Mono"';
    ctx.textAlign = 'center';
    ctx.fillText(String(score), x + squareSize / 2, 240);
    ctx.textAlign = 'left';
    ctx.fillStyle = MUTED;
    ctx.font = '400 11px "Geist Mono"';
    ctx.textAlign = 'center';
    ctx.fillText(String(index + 1).padStart(2, '0'), x + squareSize / 2, 282);
    ctx.textAlign = 'left';
  });

  // Footer rule
  ctx.strokeStyle = RULE;
  ctx.beginPath();
  ctx.moveTo(64, 486);
  ctx.lineTo(width - 64, 486);
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '500 14px "Geist Mono"';
  tracked(ctx, 'kerning.club', 64, 542, 1.6);

  ctx.fillStyle = MUTED;
  ctx.font = '400 13px "Geist Mono"';
  const date = dateLabel(day.date).toUpperCase();
  ctx.fillText(date, width / 2 - ctx.measureText(date).width / 2, 542);

  const streakLabel = streak > 0 ? `${streak} DAY STREAK` : 'FIRST ISSUE';
  ctx.textAlign = 'right';
  ctx.fillText(streakLabel, width - 64, 542);
  ctx.textAlign = 'left';

  return canvas;
}

export async function saveShareCard(
  day: DaySet,
  result: DayResult,
  streak: number,
): Promise<void> {
  const canvas = await renderShareCard(day, result, streak);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not render the card');

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `kerning-club-${day.issue}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
