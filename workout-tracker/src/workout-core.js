/**
 * Workout Tracker — core domain logic (reference implementation)
 *
 * Author: KK (Karthick Kannan)
 * Version: 1.0.0
 *
 * Clean-room implementation of the live Workout Tracker's core rules,
 * reconstructed from the product as built and used (see ../README.md
 * "Source note"). Pure functions, no dependencies, Node 18+.
 */

export const ROTATION = ["Upper A", "Lower A", "Upper B", "Lower B"];
export const STANDARD_BAR_KG = 20;
export const TRAP_BAR_KG = 32;
export const WEIGHT_STEP_KG = 2.5;
export const STEPS_GOAL = { min: 10000, max: 12000 };
export const SUPERSET_PAIR = ["Hammer Curl", "Rope Triceps Pushdown"];
export const DEFAULT_PLAYLIST_NAME = "Workout Pulse";

/**
 * Cumulative load for a set.
 * Plate/barbell entry: bar + 2 x plates per side.
 * Direct entry (machine/stack/whole weight): weightKg as-is.
 */
export function totalLoadKg({ weightKg = null, barKg = null, platesPerSideKg = null } = {}) {
  if (barKg != null && platesPerSideKg != null) {
    return round2(barKg + 2 * platesPerSideKg);
  }
  if (platesPerSideKg != null && barKg == null) {
    // Plate-loaded machine: plates per side, no bar.
    return round2(2 * platesPerSideKg);
  }
  if (weightKg != null) return round2(weightKg);
  throw new TypeError("A set needs weightKg, or barKg + platesPerSideKg");
}

/** The +/-2.5 kg step buttons. Manual editing is always still allowed. */
export function stepWeight(currentKg, direction) {
  if (direction !== 1 && direction !== -1) throw new TypeError("direction must be +1 or -1");
  return Math.max(0, round2(currentKg + direction * WEIGHT_STEP_KG));
}

/** "Reps left in tank" (reps in reserve) stored as RPE. Record-only. */
export function rpeFromRepsLeft(repsLeft) {
  if (typeof repsLeft !== "number" || repsLeft < 0 || repsLeft > 9) {
    throw new RangeError("repsLeft must be between 0 and 9");
  }
  return round2(10 - repsLeft);
}

/**
 * Assign sessions to training weeks by rotation turns, not calendar dates.
 * A week completes when all four rotation days have been done in order;
 * the next session starts the next week, whenever it happens.
 *
 * @param {Array<{dayLabel: string, date: string}>} sessions in log order
 * @returns {Array<{week: number, session: object}>}
 */
export function assignWeeks(sessions) {
  const result = [];
  let week = 1;
  let expectedIndex = 0;
  for (const session of sessions) {
    const idx = ROTATION.indexOf(session.dayLabel);
    if (idx === -1) throw new TypeError(`Unknown day label: ${session.dayLabel}`);
    if (idx < expectedIndex) {
      // Rotation wrapped around: a new turn (week) has begun.
      week += 1;
    }
    expectedIndex = idx + 1;
    result.push({ week, session });
  }
  return result;
}

/** Next workout in the rotation after the last completed day label. */
export function nextWorkout(lastDayLabel) {
  if (lastDayLabel == null) return ROTATION[0];
  const idx = ROTATION.indexOf(lastDayLabel);
  if (idx === -1) throw new TypeError(`Unknown day label: ${lastDayLabel}`);
  return ROTATION[(idx + 1) % ROTATION.length];
}

/**
 * Superset rest rule: the rest timer starts only after BOTH halves of the
 * Hammer Curl + Rope Triceps Pushdown superset are logged.
 *
 * @param {string[]} loggedExercises exercises logged since the last rest
 */
export function supersetRestReady(loggedExercises) {
  return SUPERSET_PAIR.every((exercise) => loggedExercises.includes(exercise));
}

/**
 * Next-time progressive-overload advice from the last performance of an
 * exercise: hit the top of the rep range on every set -> add one step;
 * otherwise repeat the load and chase reps.
 */
export function progressionAdvice({ lastLoadKg, lastReps, repRangeTop }) {
  if (!Array.isArray(lastReps) || lastReps.length === 0) {
    return { loadKg: lastLoadKg, note: "No benchmark yet — log a first session." };
  }
  const toppedOut = lastReps.every((reps) => reps >= repRangeTop);
  if (toppedOut) {
    return {
      loadKg: stepWeight(lastLoadKg, 1),
      note: `All sets hit ${repRangeTop} reps — add ${WEIGHT_STEP_KG} kg next time.`,
    };
  }
  return {
    loadKg: lastLoadKg,
    note: `Hold ${lastLoadKg} kg and build reps toward ${repRangeTop} on every set.`,
  };
}

/** Steps are judged by weekly average against the 10,000-12,000 goal. */
export function stepsWeeklyAverage(dailySteps) {
  if (!Array.isArray(dailySteps) || dailySteps.length === 0) return null;
  const average = dailySteps.reduce((sum, n) => sum + n, 0) / dailySteps.length;
  return {
    average: Math.round(average),
    status: average < STEPS_GOAL.min ? "below" : average > STEPS_GOAL.max ? "above" : "in-goal",
  };
}

/** Only genuine https Amazon Music links may be saved for the music bar. */
export function isAmazonMusicLink(url) {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      /(^|\.)music\.amazon\.[a-z.]+$/i.test(parsed.hostname)
    );
  } catch {
    return false;
  }
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
