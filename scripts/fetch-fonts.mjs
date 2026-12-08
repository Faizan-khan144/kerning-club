#!/usr/bin/env node
/**
 * Downloads the latin subset of the club's typefaces from Google Fonts and
 * writes self-hosted @font-face rules. Everything here is OFL licensed, so the
 * font binaries can live in the repo and the game works fully offline.
 *
 *   npm run fonts
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'fonts');
const CSS_OUT = path.join(ROOT, 'src', 'styles', 'fonts.css');

const FAMILIES = [
  { query: 'Instrument+Serif:ital@0;1', label: 'Instrument Serif' },
  { query: 'Geist:wght@300..700', label: 'Geist' },
  { query: 'Geist+Mono:wght@400..600', label: 'Geist Mono' },
  { query: 'Playfair+Display:wght@400..900', label: 'Playfair Display' },
  { query: 'Space+Grotesk:wght@300..700', label: 'Space Grotesk' },
];

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const url = `https://fonts.googleapis.com/css2?${FAMILIES.map(
  (family) => `family=${family.query}`,
).join('&')}&display=swap`;

const response = await fetch(url, { headers: { 'User-Agent': UA } });
if (!response.ok) {
  throw new Error(`Google Fonts responded ${response.status}`);
}
const css = await response.text();

const blockPattern = /\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g;
const faces = [];

for (const match of css.matchAll(blockPattern)) {
  const [, subset, body] = match;
  if (subset !== 'latin') continue;

  const family = /font-family:\s*'([^']+)'/.exec(body)?.[1];
  const style = /font-style:\s*([^;]+);/.exec(body)?.[1]?.trim() ?? 'normal';
  const weight = /font-weight:\s*([^;]+);/.exec(body)?.[1]?.trim() ?? '400';
  const source = /src:\s*url\(([^)]+)\)/.exec(body)?.[1];
  if (!family || !source) continue;

  faces.push({ family, style, weight, source });
}

if (!faces.length) {
  throw new Error('No latin @font-face rules found — Google Fonts markup changed?');
}

await mkdir(OUT_DIR, { recursive: true });

const rules = [];
const seen = new Set();

for (const face of faces) {
  const file = `${slug(face.family)}-${face.style}-${face.weight.replace(/\s+/g, '-')}.woff2`;
  if (!seen.has(file)) {
    seen.add(file);
    const binary = await fetch(face.source, { headers: { 'User-Agent': UA } });
    if (!binary.ok) throw new Error(`Failed to download ${face.source}`);
    const buffer = Buffer.from(await binary.arrayBuffer());
    await writeFile(path.join(OUT_DIR, file), buffer);
    console.log(`✓ public/fonts/${file}  (${(buffer.length / 1024).toFixed(0)} kB)`);
  }

  rules.push(
    [
      '@font-face {',
      `  font-family: '${face.family}';`,
      `  font-style: ${face.style};`,
      `  font-weight: ${face.weight};`,
      '  font-display: swap;',
      `  src: url('/fonts/${file}') format('woff2');`,
      '}',
    ].join('\n'),
  );
}

const header = [
  '/* Self-hosted latin subsets, downloaded with `npm run fonts`.',
  ' * Instrument Serif, Geist, Geist Mono, Playfair Display, Space Grotesk',
  ' * are all licensed under the SIL Open Font License 1.1.',
  ' */',
  '',
].join('\n');

await mkdir(path.dirname(CSS_OUT), { recursive: true });
await writeFile(CSS_OUT, `${header}${rules.join('\n\n')}\n`);
console.log(`✓ src/styles/fonts.css  (${faces.length} faces)`);
