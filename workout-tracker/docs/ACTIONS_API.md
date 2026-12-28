# Workout Tracker — Declared Actions API

**Author:** KK (Karthick Kannan) · **Version:** 1.0.0

The live artifact's declared server actions, discovered from the artifact itself on 28 December 2026. These are the typed, validated operations the client uses; there is no other write path.

## Read
| Action | Description |
|---|---|
| `getTracker` | Whole workout log: every session with sets and completion state, body-weight readings, daily steps vs the 10,000–12,000 goal, plus the 4-week block dates. No arguments. |

## Sessions and sets
| Action | Description |
|---|---|
| `startSession` | Start a live session (no sets, not completed); same date + day label returns the existing session. |
| `logWorkout` | Log a session with all sets in one go; completed unless `completed: false`. Set numbers per exercise in order. |
| `addSet` | Add one set to a session, numbered after existing sets for that exercise; adding to a completed session reopens it. |
| `updateSet` | Edit a set: exercise, reps, weight, bar, plates per side (total recomputed), plate note, RPE. Null bar/plates clears the breakdown. |
| `deleteSet` | Delete one logged set. |
| `updateSession` | Edit session date, day label, or notes. |
| `deleteSession` | Delete a session and all its sets. |
| `completeSession` | Stamp `completedAt` (needs ≥1 set); re-completing keeps the original completion time. |
| `reopenSession` | Clear `completedAt` so more sets can be logged. |
| `seedDayOne` | Seed Day 1 (11 Dec 2026, Upper A, bench 40/50/60/65 kg × 8) if no session exists. |

### `logWorkout` / `addSet` set shape (validated)
```jsonc
{
  "exercise": "Bench Press",        // string 1–80, required
  "reps": 8,                        // integer 1–1000, required
  "weightKg": 100,                  // number 0–1000, direct total, OR:
  "barKg": 20,                      // number 0–200
  "platesPerSideKg": 40,            // number 0–500 → total = 20 + 2×40 = 100
  "plateNote": "20+15+5 per side",  // string ≤120
  "rpe": 8                          // number 1–10, optional
}
```
`logWorkout` arguments: `date` (`YYYY-MM-DD`), `dayLabel` (1–60), `sets` (1–200), optional `notes` (≤500), optional `completed` (default true).

## Body metrics and readiness
| Action | Description |
|---|---|
| `logSteps` / `deleteSteps` | Log (upsert by date) / delete a day's step count. |
| `logWeight` / `deleteWeight` | Log (upsert by date; kg, optional body-fat %, source) / delete a weight reading. |
| `logReadiness` / `deleteReadiness` | Log (merge by date: energy/soreness 1–5, sleep hours, ill/feverish, note) / delete a readiness check-in. |
| `refreshHealth` | Refresh steps and weight from synced Apple Health data in the background. |
| `saveHealthSnapshot` | Upsert refreshed steps/weight by date from Apple Health / Garmin sync. |

## Music
| Action | Description |
|---|---|
| `saveMusicPlaylist` | Save the author's Amazon Music playlist link (+ optional name); only https Amazon Music links accepted. |
| `clearMusicPlaylist` | Clear the saved link; music bar returns to Amazon's Workout Pulse. |
