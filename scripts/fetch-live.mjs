/**
 * Pulls the handful of numbers on the Signal slide from their sources and
 * writes them to src/data/live.json, which the build then bakes into the page.
 *
 * The site is a static export with no server, so "live" means "re-fetched on
 * every build". The deploy workflow also runs on a daily schedule, so the
 * figures stay current without anyone touching the repo.
 *
 * Network failures are non-fatal: the committed live.json is kept as-is, so a
 * flaky API can never break a deploy or blank out the numbers.
 */
import { readFile, writeFile } from "node:fs/promises";

/**
 * GitHub Pages resets a custom domain on every Actions deploy unless a CNAME
 * file is part of the uploaded artifact. public/ is copied into out/, so this
 * writes it from the one place the domain is configured.
 */
async function writeCname() {
  const { url } = JSON.parse(await readFile(new URL("../src/data/site.json", import.meta.url), "utf8"));
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (host.includes("REPLACE-ME")) {
    console.warn("  CNAME: skipped — set the domain in src/data/site.json");
    return;
  }
  await writeFile(new URL("../public/CNAME", import.meta.url), `${host}\n`);
  console.log(`  CNAME: ${host}`);
}

const OUT = new URL("../src/data/live.json", import.meta.url);

const SOURCES = {
  codemeshExtensionDownloads: {
    url: "https://open-vsx.org/api/Codemesh/vscode-codemesh",
    pick: (j) => j.downloadCount,
    note: "CodeMesh VS Code extension, Open VSX",
  },
  tetherdNpmDownloads: {
    url: "https://api.npmjs.org/downloads/point/last-year/@astrakratos/tetherd",
    pick: (j) => j.downloads,
    note: "@astrakratos/tetherd, npm, last 12 months",
  },
  codemeshCliNpmDownloads: {
    url: "https://api.npmjs.org/downloads/point/last-year/@codemesh-app/cli",
    pick: (j) => j.downloads,
    note: "@codemesh-app/cli, npm, last 12 months",
  },
};

async function previous() {
  try {
    return JSON.parse(await readFile(OUT, "utf8"));
  } catch {
    return {};
  }
}

const prev = await previous();
const next = { ...prev, fetchedAt: new Date().toISOString().slice(0, 10) };
let failures = 0;

await Promise.all(
  Object.entries(SOURCES).map(async ([key, { url, pick }]) => {
    try {
      const res = await fetch(url, {
        headers: { accept: "application/json", "user-agent": "akhil-portfolio-build" },
        signal: AbortSignal.timeout(12_000),
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const value = pick(await res.json());
      if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`no number at ${key}`);
      next[key] = value;
      console.log(`  ${key}: ${value}`);
    } catch (err) {
      failures++;
      // Keep whatever was committed rather than writing a zero.
      console.warn(`  ${key}: kept ${prev[key] ?? "(none)"} — ${err.message}`);
    }
  }),
);

await writeCname();
await writeFile(OUT, `${JSON.stringify(next, null, 2)}\n`);
console.log(failures ? `live.json written with ${failures} source(s) stale` : "live.json written");
