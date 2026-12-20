/*! Turning Point — tests for a scenario that starts on today's date. AGPL-3.0-or-later (see LICENSE). */
import assert from "node:assert/strict";
import test from "node:test";

import { applyStartsToday, todayGameDate } from "./startsToday.js";

const now = new Date(2026, 11, 20, 9, 30);
const modernDay = { country: "United States", startDate: "2016-01-01", gameDate: "2016-01-01", startsToday: true };

test("today is the device's local calendar day", () => {
  assert.equal(todayGameDate(new Date(2027, 0, 5, 23, 59)), "2027-01-05");
});

test("a new Modern Day game starts today and keeps the flag", () => {
  const game = applyStartsToday({ ...modernDay, round: 1 }, { scenarioGame: modernDay, baseGame: modernDay, now });
  assert.equal(game.startDate, "2026-12-20");
  assert.equal(game.gameDate, "2026-12-20");
  assert.equal(game.startsToday, true);
  assert.equal(game.country, "United States");
});

test("the built-in stored before the flag existed starts today too", () => {
  const old = { startDate: "2016-01-01", gameDate: "2016-01-01" };
  assert.equal(applyStartsToday({ ...old }, { scenarioGame: old, baseGame: old, builtIn: true, now }).startDate, "2026-12-20");
  assert.equal(applyStartsToday({ ...old }, { scenarioGame: old, baseGame: old, now }).startDate, "2016-01-01");
});

test("a historical scenario keeps its own date", () => {
  const preset = { startDate: "1914-06-28", gameDate: "1914-06-28" };
  const game = applyStartsToday({ ...preset }, { scenarioGame: preset, baseGame: modernDay, now });
  assert.equal(game.startDate, "1914-06-28");
  assert.equal(game.startsToday, undefined);
});

test("a scenario that turns it off, or set a date of its own, keeps its date", () => {
  const off = { ...modernDay, startsToday: false };
  assert.equal(applyStartsToday({ ...off }, { scenarioGame: off, baseGame: modernDay, builtIn: true, now }).startDate, "2016-01-01");
  const own = { ...modernDay, startDate: "2020-03-01", gameDate: "2020-03-01" };
  assert.equal(applyStartsToday({ ...own, startDate: "2019-01-01" }, { scenarioGame: own, baseGame: modernDay, now }).startDate, "2019-01-01");
});
