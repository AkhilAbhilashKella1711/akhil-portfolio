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
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
npm run lint
```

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

## Publishing to your own domain

`next.config.ts` sets `output: "export"`, so `npm run build` writes a fully
static `./out` — no server, no Node runtime. `.github/workflows/deploy.yml`
builds and publishes it to GitHub Pages on every push to `main`, and once a day
so the install counts on the Signal slide stay current.

### 1. Set the domain — one edit

`src/data/site.json` is the only place the live domain is written:

```json
{ "url": "https://your-domain.com" }
```

Everything derives from it: `metadataBase` (so the OG card and canonical URL
resolve), `sitemap.xml`, `robots.txt`, and `public/CNAME` — which the prebuild
script writes for you. That last one matters: **GitHub Pages clears a custom
domain on every Actions deploy unless a CNAME file is inside the uploaded
artifact.** Without it the site reverts to `*.github.io` each time.

### 2. Push the repo

```bash
git remote add origin git@github.com:<you>/<repo>.git
git push -u origin main
```

### 3. Turn on Pages

Settings → Pages → **Source: GitHub Actions**. The first run takes a couple of
minutes. Then Settings → Pages → **Custom domain** → your domain → wait for the
check to pass → tick **Enforce HTTPS**.

### 4. DNS

Apex (`your-domain.com`) — four `A` records:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

…and, if you want `www` to work too, a `CNAME` for `www` → `<you>.github.io`.

Propagation is usually minutes but can take up to an hour. The HTTPS
certificate is issued by GitHub after the DNS check passes — if *Enforce HTTPS*
is greyed out, the check has not completed yet.

### Before you push

- Put the résumé PDF at `public/akhil-abhilash-k-resume.pdf`, or the Contact
  slide's download 404s (see `public/RESUME.md`).
- The repo is public, so the phone number in `src/data/content.ts` is public in
  two places rather than one.


Vercel, Netlify and Cloudflare Pages all work with zero config — point them at
the repo and they pick up the Next.js build.

## Before you publish

The Signal slide's figures are sourced now — the CodeMesh benchmark is
published, and the two install counts are re-fetched from Open VSX and npm by
`scripts/fetch-live.mjs` before every build. The two that are yours to stand
behind are **3+ years** and **a team of 8**.
