# Logos

Files here are picked up automatically — the monogram tile only shows when a
logo is missing or fails to load.

| File                                 | Where it appears                        |
|--------------------------------------|-----------------------------------------|
| `wexa-ai.png`                        | Experience (Wexa AI) and the 2025 award |
| `revidd.png`                         | Experience (Revidd)                     |
| `ieee.svg`                           | IEEE publication                        |
| `iit-kanpur.svg`                     | Smart India Hackathon                   |
| `gmr-institute-of-technology.svg`    | Education                               |

Any square SVG or PNG with a transparent background works. To swap one, keep
the filename and update the matching `logoSrc` in `src/data/content.ts` if you
change the extension.

**Single-colour marks.** `wexa-ai.png` is white artwork, flagged
`logoMono: true` in `content.ts`. That inverts it in the light theme so it
reads on a pale ground. Drop the flag for full-colour logos.
