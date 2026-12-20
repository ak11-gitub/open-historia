/*! Turning Point — a scenario that starts on today's date. AGPL-3.0-or-later (see LICENSE). */

// Shared by the desktop library (server/libraryStore.js) and the website's and
// Android app's (src/runtime/web/models.js), so a new Modern Day game starts on
// the same day in every build. Pure and import-free: the web build bundles it.
//
// A scenario's game.json can say `"startsToday": true` (the built-in Modern Day
// does). A new game made from it then begins on the player's own date, read
// from their device's clock, instead of the date stored in the file. The stored
// date stays as the fallback, and as the date the scenario editor shows.
//
// Only a game that would have started on the stored date moves to today: a
// scenario derived from Modern Day that sets a date of its own keeps that date.
// The built-in Modern Day stored before the flag existed has no flag: its
// callers pass `builtIn`, and it starts today all the same.

const pad = (n) => String(n).padStart(2, "0");

// The device's local calendar day as a game date (YYYY-MM-DD). Local, not UTC:
// a player in Sydney starting a game at 8 AM on the 21st is on the 21st.
export const todayGameDate = (now = new Date()) =>
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

export const scenarioStartsToday = (game) => game?.startsToday === true;

/**
 * Moves a fresh game seed to today when its scenario starts today and the seed
 * kept the scenario's stored date. `scenarioGame` is the scenario's game.json,
 * `seed` the new game's game.json as it was copied or built from it.
 */
export const applyStartsToday = (seed, { scenarioGame, baseGame, builtIn = false, now } = {}) => {
  // A scenario that does not say inherits Modern Day's choice, but only for the
  // date it inherited too (checked below against that same file's date).
  const says = scenarioGame && "startsToday" in scenarioGame;
  const source = says || builtIn ? scenarioGame : baseGame;
  const rest = { ...(seed ?? {}) };
  if (!(says ? scenarioStartsToday(scenarioGame) : builtIn || scenarioStartsToday(source))) return rest;
  const stored = String(source?.startDate || "").trim();
  if (stored && String(rest.startDate || "").trim() !== stored) return rest;
  const today = todayGameDate(now);
  // The game keeps the flag: the turn prompts read it to know that the world
  // it starts in is the real one of that day (Game/AI/futureHistoryBoundary.js).
  return { ...rest, startDate: today, gameDate: today, startsToday: true };
};
