# Kerning Club

**A daily typography drill in five rounds.** One set a day, the same set for everyone, scored out of one hundred.

Kerning Club is a small, sharp practice for anyone who cares where the letters sit. Each day a seeded set is printed: close the gaps, set the tracking, fix the leading, pick the better pair, match the weight. Two minutes, five rounds, one number.

![Kerning Club](public/og.png)

## The five rounds

| № | Round  | What it trains |
|---|--------|----------------|
| 01 | **Kern** | Dragging individual letters until the spacing looks right, not mathematically even. |
| 02 | **Track** | Loosening a word until it holds together as a texture. |
| 03 | **Lead** | Setting line height until the paragraph reads as a column. |
| 04 | **Pair** | Choosing the better-spaced of two settings — the eye, not the ruler. |
| 05 | **Weight** | Matching the stroke, not the width, of a specimen. |

## How scoring works

Every round has an **optical target** and a **tolerance band** around it.

- Exactly on target → **100**.
- The edge of the band → **0**.
- Everything between is a straight line.

The five round scores are averaged into a final score out of 100. The pair round is simply how many of the three pairs you called correctly. There are no half marks and no replays that inflate the number: only your best score for a day is kept.

## The set

- The day's set is generated from the date with a small seeded PRNG, so the same issue is identical for everyone, everywhere.
- Issue numbers are printed a day at a time; midnight, local time, prints the next one.
- Replaying is allowed — only the higher score for that day is stored.
- Everything lives in `localStorage` (`kerning-club/v1`). No account, no server, no analytics.

## Stack

- **React 19** + **TypeScript** (strict), **Vite 8**
- No UI, animation or styling dependencies — hand-written CSS, CSS custom properties, no CSS-in-JS
- Five self-hosted typefaces, all SIL Open Font License: Geist, Geist Mono, Space Grotesk, Playfair Display, Instrument Serif
- Canvas share cards drawn in the browser at 1200 × 630

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build
npm run preview    # serve the build
```

Optional housekeeping:

```bash
npm run fonts      # re-download the self-hosted font subsets
npm run shot       # Playwright section screenshots → shots/
npm run og         # regenerate public/og.png from public/og-card.html
```

The screenshot scripts drive a local Chromium. Set `CHROME_PATH` if Playwright's bundled browser is somewhere unusual, and `BASE_URL` if the dev server is not on port 5173.

## Structure

```
src/
  App.tsx              screen state: home → play → result
  game/                seeded day builder, scoring, storage, content
  components/
    Home.tsx           landing composition
    SiteHeader.tsx     floating nav, ticker, scroll-spy, mobile menu
    HeroPair.tsx       the live kern pair in the hero
    ScoreLab.tsx       interactive tolerance-band explainer
    Play.tsx           the five-round run
    rounds/            kern, sliders, pair views
    Result.tsx         result sheet + share
  styles/              tokens, base, home, play, result
```

## Accessibility & motion

- Every control is reachable and playable from the keyboard: drag with arrows, `Shift` for bigger steps, `Enter` to reveal.
- `prefers-reduced-motion` disables the hero demo, reveals and marquees' transitions.
- Colour pairings are tuned for the near-black surface; the palette avoids green entirely by design.

## License

Code is MIT — see [LICENSE](LICENSE). The bundled typefaces remain under the SIL Open Font License; see [public/fonts/FONT-LICENSES.md](public/fonts/FONT-LICENSES.md).
