# Akhil Abhilash K — portfolio

A dark-first portfolio built around one character: a studio-lit agent that
stands in a lit cove, walks a five-step pipeline as you scroll through
"Inside the work", and reacts with one of ten expressions.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

Next.js 16 (App Router, Turbopack) · React 19 · three.js · next-themes.
No CSS framework — `src/app/globals.css` holds the tokens and every component
style, so the design system is one file.

## Where things are

| Path | What it is |
| --- | --- |
| `src/data/site.ts` | Every word and figure on the page. Copy changes live here, not in components. |
| `src/data/site-meta.ts` | Email, phone, profile links. |
| `src/data/site.json` | The live domain, used for canonical URLs. |
| `src/data/brand-icons.ts` | Generated brand paths (simple-icons, CC0). Don't hand-edit. |
| `src/data/brand.ts` | Name/colour lookups over those paths — server-safe, so sections can call it. |
| `src/app/globals.css` | Design tokens for both themes, the type scale, every component style, the phone pass. |
| `src/components/three/agent-scene.js` | The agent: geometry, materials, the ten-mood face, the scroll choreography. |
| `src/components/three/AgentScene.tsx` | Mounts it once the sections it attaches to exist. |
| `src/components/sections/` | One component per section, rendering `site.ts`. |
| `src/components/ui/` | Nav, theme toggle, counters, reveal observer, the work accordion. |

## How the 3D actually works

There is **one** `<canvas>`, fixed to the viewport, and **one** WebGL context.
Each frame it finds whichever "plate" is on screen — `#plate` (hero),
`#stage2` (the pipeline), `#actplate` (the Act II interlude) — positions the
figure at that plate's centre in world space, and clips the canvas to the
plate's box with `clip-path: inset(... round 16px)`. That is why the agent can
appear in three places on the page without three renderers.

Three things worth knowing before changing it:

- **The canvas is a replaced element.** `inset: 0` does *not* stretch it; it
  needs explicit `width/height: 100%` plus `renderer.setSize(w, h, true)`.
  Getting this wrong shows up as a soft, half-resolution figure on any retina
  screen, not just on phones.
- **The cove is CSS, not geometry** (`.plate::before`). The canvas stays
  transparent and carries only the figure, its shadow and its occlusion, so
  the panel gets clean rounded corners instead of a hard canvas rectangle.
- **A camera offset needs a matching `lookAt`.** The camera sits slightly off
  axis for a three-quarter view; without `camera.lookAt(0,0,0)` that offset
  silently shifts the whole scene off-centre by tens of pixels.

The scene is deliberately imperative three.js rather than react-three-fiber:
it is one long-lived object graph driven by scroll position and a numeric mood
state, so a reconciliation pass per frame would cost something and buy nothing.

## Expressions and sound

The face is a canvas texture drawn at 24fps and blended additively behind a
glass plate, driven by a numeric mood state — so expressions morph rather than
snap. Ten moods, each with its own eyes, mouth and flourish, plus irregular
blinking, eye darts, cursor tracking and a squash on every change. Inside the
pipeline section the mood follows the step you are reading; elsewhere it
cycles. Clicking the figure pokes it.

Chirps are WebAudio, generated in-page, and **off by default** — the toggle in
the hero caption owns them. Nothing plays until someone asks for it.

## Accessibility and performance

- `prefers-reduced-motion` is honoured: reveals resolve immediately, the scene
  renders one static frame and stops.
- The canvas is `aria-hidden` — it is decoration, and every fact it
  illustrates is also in the text.
- Sections are server components; only the interactive leaves ship JS.
- Counters and reveals use IntersectionObserver, so they still fire for
  someone who lands on an anchor and never scrolls.

## Fonts

Archivo, DM Mono and Newsreader come through `next/font/google`, so they are
downloaded at build time and self-hosted in the export — no runtime request to
Google. The CSS refers to them only as `--font-sans`, `--font-mono` and
`--font-serif`.

## Deploying

`next.config.ts` sets `output: "export"`, so `npm run build` writes a plain
`out/` directory. `.github/workflows/deploy.yml` publishes it to GitHub Pages.
