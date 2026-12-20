/*! Turning Point — built-in historical scenarios for the web build. AGPL-3.0-or-later (see LICENSE). */
// Builds each preset listed in WEB_PRESETS (scripts/presets/<id>.spec.mjs, through
// build-preset.mjs) and writes it as a scenario bundle the web app can import:
//
//   public/presets/<id>.json   one scenario bundle each (the same shape an
//                              exported scenario file has)
//   public/presets/index.json  the list, in the order the library shows them
//
// The web app imports every bundle in index.json once, on first launch, so a new
// player finds the historical scenarios beside Modern Day with nothing to download
// by hand (src/runtime/web/builtInPresets.js).
//
// Needs the map files in public/assets/ first (build-preset reads them):
//   node scripts/stage-map-assets.mjs public --missing-only
// The output is generated, so public/presets/ is gitignored.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import url from "node:url";

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "..", "..");
const SCENARIOS_DIR = path.join(ROOT, "server", "data", "scenarios");
const OUT_DIR = path.join(ROOT, "public", "presets");

// Oldest first: the order the library lists them after Modern Day.
const WEB_PRESETS = ["great-war-1914", "rhineland-1936", "wwii-1939", "missile-crisis-1962", "fall-of-the-wall-1989"];
// Raise a preset's revision when its content changes: the website then replaces
// the copy a player already has, unless they have a game on it (libraryStore.js
// seedBuiltInPresets). 2: historical flags and corrected borders.
const REVISIONS = { "great-war-1914": 3, "rhineland-1936": 3, "wwii-1939": 2, "missile-crisis-1962": 3, "fall-of-the-wall-1989": 2 };

const readJson = (dir, rel, fallback) => {
  const file = path.join(dir, rel);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : fallback;
};

const bundleOf = (id) => {
  const dir = path.join(SCENARIOS_DIR, id);
  const meta = readJson(dir, "scenario.json", {});
  const coverFile = path.join(dir, "cover-image.bin");
  const json = (key, fileName) => {
    const data = readJson(dir, fileName, undefined);
    return data === undefined
      ? { fileName, mode: "default" }
      : { contentType: "application/json", data, fileName, mode: "embedded" };
  };
  return {
    schema: "open-historia-scenario-bundle/2",
    version: 2,
    mode: "full",
    exportedAt: new Date().toISOString(),
    builtInPreset: id,
    scenario: {
      accentColor: meta.accentColor,
      countryNameOverrides: {},
      description: meta.description,
      eyebrow: meta.eyebrow,
      heroSubtitle: meta.heroSubtitle,
      heroTitle: meta.heroTitle,
      id,
      name: meta.name,
      subtitle: meta.subtitle,
    },
    data: {
      actions: [], advisor: [], chat: [], events: [],
      game: readJson(dir, "game.json", {}),
      prompts: readJson(dir, "prompts.json", {}),
      world: readJson(dir, "world.json", {}),
    },
    assets: {
      cover: existsSync(coverFile)
        ? { contentType: meta.coverImageContentType || "image/jpeg", data: readFileSync(coverFile).toString("base64"), encoding: "base64", fileName: "cover-image.bin", mode: "embedded" }
        : { fileName: "cover-image.bin", mode: "default" },
      colors: { data: readJson(dir, "colors.json", {}), fileName: "colors.json", mode: "embedded" },
      // Each country's flag in that year, when the preset names them (build-preset.mjs).
      flags: existsSync(path.join(dir, "flags.json"))
        ? { data: readJson(dir, "flags.json", {}), fileName: "flags.json", mode: "embedded" }
        : { fileName: "flags.json", mode: "default" },
      regionsGeojson: json("regionsGeojson", "regions.geojson"),
      citiesGeojson: json("citiesGeojson", "cities.geojson"),
    },
  };
};

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });
const index = [];
for (const id of WEB_PRESETS) {
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "presets", "build-preset.mjs"), path.join(ROOT, "scripts", "presets", `${id}.spec.mjs`)], { stdio: ["ignore", "ignore", "inherit"] });
  const bundle = bundleOf(id);
  const body = JSON.stringify(bundle);
  writeFileSync(path.join(OUT_DIR, `${id}.json`), body, "utf8");
  index.push({ id, name: bundle.scenario.name, revision: REVISIONS[id] ?? 1 });
  console.log(`web preset: ${id} → public/presets/${id}.json (${Math.round(body.length / 1024)} KB)`);
}
writeFileSync(path.join(OUT_DIR, "index.json"), `${JSON.stringify({ presets: index }, null, 2)}\n`, "utf8");
