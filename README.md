# Akhil Abhilash K — portfolio

A Next.js + React Three Fiber portfolio built as a **solar system**: nine
full-screen slides, one planet each, and a camera that flies between worlds as
you scroll.

```
src/
├─ app/
│  ├─ layout.tsx           fonts, metadata, theme + smooth-scroll providers
│  ├─ page.tsx             the nine slides, in order
│  └─ globals.css          design tokens, slide layout, component styles
├─ components/
│  ├─ three/
│  │  ├─ Scene.tsx         canvas, quality tiers, the camera rig + flight plan
│  │  ├─ System.tsx        sun, planets, orbits, rings, moons, stars
│  │  └─ useSceneColors.ts palette bridge between CSS themes and WebGL
│  ├─ sections/            one component per slide
│  ├─ ui/                  SlideDeck, Nav, PlanetLabels, Reveal, Magnetic, …
│  └─ providers/           next-themes + Lenis
├─ data/
│  ├─ content.ts           ALL copy, roles, projects, stack, planets  ← edit here
│  └─ brand-icons.ts       tech logos (simple-icons paths)
└─ lib/                    slides store, gsap, fonts, utils
```

## Run it

```bash
npm install      # run this on your own machine — see the note below
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
npm run lint
```

> **`npm install` is machine-specific.** Tailwind v4 (via `lightningcss`) and
> Next.js ship prebuilt native binaries per OS and CPU, so a `node_modules`
> installed on one platform will not run on another — you'll see
> `Cannot find module '../lightningcss.darwin-arm64.node'` or similar. If you
> ever copy this project between machines, copy the source and re-run
> `npm install` there; never copy `node_modules`. To recover:
>
> ```bash
> rm -rf node_modules .next
> npm install
> ```

## How the scene works

`data/content.ts` → `PLANETS` defines each world: orbital radius, body radius,
two colours, spin, rings, moons. `NAV` defines the slides; `PLANETS[i]` belongs
to `NAV[i + 1]`, because slide 0 is the wide establishing shot.

`Scene.tsx` → `poseFor()` computes the camera position and look-at target that
frames a given slide's planet, offset so the planet lands in the empty half of
the layout. Between two slides the rig lerps both poses and lifts, so the camera
arcs over the system instead of cutting through it. Everything is driven by
`slideStore.beat`, a continuous 0–8 position written by `SlideDeck`.

Quality tiers (`high` / `mid` / `low`) drop geometry detail, star count, DPR and
post-processing on weaker devices, and reduced-motion users get a still frame.

## Editing

- **Copy, jobs, projects, stack, awards** — `src/data/content.ts`, nothing else.
- **Colours** — the token blocks at the top of `src/app/globals.css`
  (`--accent-1`, `--accent-2`, `--bg`, …), with a full light-theme set below.
  `useSceneColors.ts` mirrors them into the 3D scene.
- **Company logos** — replace the placeholder SVGs in `public/logos/`
  (`wexa-ai.svg`, `revidd.svg`, `ieee.svg`, `iit-kanpur.svg`,
  `gmr-institute-of-technology.svg`). Same filename, any square SVG or PNG.

## Deploying to your own domain

`next.config.ts` sets `output: "export"`, so `npm run build` writes a fully
static `./out` — no server, no Node runtime.

**GitHub Pages**

1. Push this repo to GitHub.
2. Add `.github/workflows/deploy.yml` (below), or build locally and push `out/`
   to a `gh-pages` branch.
3. Settings → Pages → Source: *GitHub Actions*.
4. Settings → Pages → Custom domain → your domain → *Enforce HTTPS*.
5. DNS: apex → four `A` records `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`; `www` → `CNAME` to
   `<username>.github.io`.

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push: { branches: [main] }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with: { path: out }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

Vercel, Netlify and Cloudflare Pages all work with zero config — point them at
the repo and they pick up the Next.js build.

## Before you publish

The figures on the Signal slide (3+ years, 8 engineers, 25% lift, 1,296
contributions, 7+ providers) came from earlier drafts — check they're current.
