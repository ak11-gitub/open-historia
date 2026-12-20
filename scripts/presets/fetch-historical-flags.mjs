/*! Turning Point — historical flags for the scenario presets. AGPL-3.0-or-later (see LICENSE). */
// Downloads each flag listed in scripts/presets/flags/SOURCES.json from Wikimedia
// Commons and draws it as a 256-pixel-wide PNG in scripts/presets/flags/<key>.png,
// the size and format the game uses for every flag (server/flagValidation.js).
// A preset names the flags it uses in its spec (`flags`), and build-preset.mjs
// puts them in the scenario's flags.json.
//
//   node scripts/presets/fetch-historical-flags.mjs            fetch the missing ones
//   node scripts/presets/fetch-historical-flags.mjs --all      fetch them all again
//   node scripts/presets/fetch-historical-flags.mjs --svg DIR  draw from SVGs already in DIR
//
// SOURCES.json keeps, for each key, the Commons file it came from, so anyone can
// check a flag against its source and its licence there. Commons rate-limits
// quick clients, so the downloads are spaced out.
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import url from "node:url";

const FLAGS_DIR = path.join(path.dirname(url.fileURLToPath(import.meta.url)), "flags");
const SOURCES = JSON.parse(readFileSync(path.join(FLAGS_DIR, "SOURCES.json"), "utf8"));
const WIDTH = 256;
const USER_AGENT = "TurningPointBuild/1.0 (open source game; https://github.com/ak11-gitub/open-historia)";

const args = process.argv.slice(2);
const all = args.includes("--all");
const svgDirArg = args.includes("--svg") ? args[args.indexOf("--svg") + 1] : "";
const svgDir = svgDirArg ? path.resolve(svgDirArg) : mkdtempSync(path.join(os.tmpdir(), "flags-"));
mkdirSync(FLAGS_DIR, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const download = async (title, file) => {
  const source = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title.replace(/ /g, "_"))}`;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const response = await fetch(source, { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(60000) });
    if (response.status === 429) { if (attempt < 3) await sleep(15000 * (attempt + 1)); continue; }
    if (!response.ok) throw new Error(`${title}: HTTP ${response.status}`);
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    return;
  }
  throw new Error(`${title}: Commons kept refusing (rate limit); try again later`);
};

const pending = Object.entries(SOURCES).filter(([key]) => all || !existsSync(path.join(FLAGS_DIR, `${key}.png`)));
// Through require, so a Playwright installed globally (NODE_PATH) is found too.
let failed = 0;
try {
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const [key, { title }] of pending) {
  const svgFile = path.join(svgDir, `${key}.svg`);
  try {
    if (!existsSync(svgFile)) {
      await download(title, svgFile);
      await sleep(3000);
    }
    const svg = readFileSync(svgFile, "utf8");
    // Drawn at the flag's own proportions, WIDTH pixels wide.
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><img id="f" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body></html>`);
    const size = await page.evaluate(async () => {
      const img = document.getElementById("f");
      await img.decode();
      return { w: img.naturalWidth || 3, h: img.naturalHeight || 2 };
    });
    const height = Math.max(1, Math.round((WIDTH * size.h) / size.w));
    await page.setViewportSize({ width: WIDTH, height });
    await page.evaluate(({ w, h }) => { const img = document.getElementById("f"); img.style.width = `${w}px`; img.style.height = `${h}px`; img.style.display = "block"; }, { w: WIDTH, h: height });
    await page.screenshot({ path: path.join(FLAGS_DIR, `${key}.png`), omitBackground: true, clip: { x: 0, y: 0, width: WIDTH, height } });
    console.log(`flag: ${key} ← ${title}`);
  } catch (error) {
    failed += 1;
    console.error(`flag: ${key} FAILED: ${error.message}`);
  }
}
await browser.close();
} finally {
  if (!svgDirArg) rmSync(svgDir, { recursive: true, force: true });
}
if (failed) process.exit(1);
