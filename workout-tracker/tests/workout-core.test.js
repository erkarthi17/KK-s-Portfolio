/**
 * Workout Tracker core logic tests
 * Author: KK (Karthick Kannan) · Version: 1.0.0
 * Run: node --test tests/*.test.js
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  totalLoadKg,
  stepWeight,
  rpeFromRepsLeft,
  assignWeeks,
  nextWorkout,
  supersetRestReady,
  progressionAdvice,
  stepsWeeklyAverage,
  isAmazonMusicLink,
} from "../src/workout-core.js";

test("barbell load: bar + plates per side", () => {
  assert.equal(totalLoadKg({ barKg: 20, platesPerSideKg: 40 }), 100);
  assert.equal(totalLoadKg({ barKg: 32, platesPerSideKg: 50 }), 132); // trap bar
});

test("machine load: whole weight stands alone", () => {
  assert.equal(totalLoadKg({ weightKg: 59 }), 59);
});

test("plate-loaded machine: plates per side, no bar", () => {
  assert.equal(totalLoadKg({ platesPerSideKg: 45 }), 90);
});

test("step buttons move 2.5 kg and never below zero", () => {
  assert.equal(stepWeight(100, 1), 102.5);
  assert.equal(stepWeight(100, -1), 97.5);
  assert.equal(stepWeight(0, -1), 0);
});

test("reps left in tank converts to RPE", () => {
  assert.equal(rpeFromRepsLeft(2), 8);
  assert.equal(rpeFromRepsLeft(0), 10);
});

test("weeks follow rotation turns, not calendar dates", () => {
  // Week 2 Upper B done on a Saturday, days after Lower A: still Week 2.
  const sessions = [
    { dayLabel: "Upper A", date: "2026-12-11" },
    { dayLabel: "Lower A", date: "2026-12-12" },
    { dayLabel: "Upper B", date: "2026-12-14" },
    { dayLabel: "Lower B", date: "2026-12-17" },
    { dayLabel: "Upper A", date: "2026-12-20" },
    { dayLabel: "Lower A", date: "2026-12-22" },
    { dayLabel: "Upper B", date: "2026-12-26" },
  ];
  assert.deepEqual(
    assignWeeks(sessions).map((entry) => entry.week),
    [1, 1, 1, 1, 2, 2, 2],
  );
});

test("next workout follows the rotation", () => {
  assert.equal(nextWorkout("Upper B"), "Lower B");
  assert.equal(nextWorkout("Lower B"), "Upper A");
  assert.equal(nextWorkout(null), "Upper A");
});

test("superset rest waits for both halves", () => {
  assert.equal(supersetRestReady(["Hammer Curl"]), false);
  assert.equal(supersetRestReady(["Hammer Curl", "Rope Triceps Pushdown"]), true);
});

test("progression: topped-out sets add a step, otherwise hold", () => {
  assert.equal(
    progressionAdvice({ lastLoadKg: 100, lastReps: [8, 8, 8], repRangeTop: 8 }).loadKg,
    102.5,
  );
  assert.equal(
    progressionAdvice({ lastLoadKg: 100, lastReps: [8, 7, 6], repRangeTop: 8 }).loadKg,
    100,
  );
});

test("steps judged by weekly average", () => {
  assert.equal(stepsWeeklyAverage([11000, 9000, 12000, 10000]).status, "in-goal");
  assert.equal(stepsWeeklyAverage([6000, 7000]).status, "below");
});

test("only genuine Amazon Music links are accepted", () => {
  assert.equal(isAmazonMusicLink("https://music.amazon.co.uk/playlists/B0123"), true);
  assert.equal(isAmazonMusicLink("https://music.amazon.com/albums/B0456"), true);
  assert.equal(isAmazonMusicLink("https://example.com/playlist"), false);
  assert.equal(isAmazonMusicLink("http://music.amazon.co.uk/playlists/B0123"), false);
  assert.equal(isAmazonMusicLink("not a url"), false);
});
