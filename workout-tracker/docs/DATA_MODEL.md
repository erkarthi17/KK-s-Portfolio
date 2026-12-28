# Workout Tracker — Data Model

**Author:** KK (Karthick Kannan) · **Version:** 1.0.0

Server-side tables of the live artifact (row counts at v12 audit, 28 Dec 2026, for scale only — no personal data in this repo): `sessions` (8), `exercise_sets` (136), `daily_steps` (29), `weight_entries` (10), `readiness_entries` (17), `music_prefs` (0–1).

## sessions
| Field | Type | Notes |
|---|---|---|
| id | integer PK | |
| date | date `YYYY-MM-DD` | training date |
| dayLabel | string ≤60 | e.g. `Upper A`, `Lower B` |
| notes | string ≤500 | |
| completedAt | timestamp \| null | null while in progress; set by Complete |

Uniqueness behaviour: starting a session with an existing date + dayLabel returns that session.

## exercise_sets
| Field | Type | Notes |
|---|---|---|
| id | integer PK | |
| sessionId | integer FK | |
| exercise | string 1–80 | |
| setNumber | integer | per exercise, in logging order |
| reps | integer 1–1000 | |
| weightKg | number 0–1000 | cumulative total load |
| barKg | number 0–200 \| null | bar weight when plate-loaded |
| platesPerSideKg | number 0–500 \| null | per-side plates; total = barKg + 2 × platesPerSideKg |
| plateNote | string ≤120 | human plate breakdown |
| rpe | number 1–10 \| null | from "reps left in tank": RPE = 10 − reps left |

Load rule: a set carries either `weightKg` directly (machine/stack/whole weight) or `barKg` + `platesPerSideKg` (cumulative total computed). Clearing bar/plates to null makes `weightKg` stand alone.

## daily_steps
| Field | Type | Notes |
|---|---|---|
| date | date PK | one row per day, upsert on re-log |
| steps | integer | judged against 10,000–12,000/day goal, weekly average |

## weight_entries
| Field | Type | Notes |
|---|---|---|
| date | date PK | one row per day, upsert on re-log |
| weightKg | number | |
| bodyFatPct | number \| null | optional |
| source | string | e.g. Garmin (via Apple Health) |

## readiness_entries
| Field | Type | Notes |
|---|---|---|
| date | date PK | one row per day; re-log merges |
| energy | integer 1–5 | |
| soreness | integer 1–5 | |
| sleepHours | number | |
| illFeverish | boolean | feverish ⇒ rest |
| note | string | |

## music_prefs
| Field | Type | Notes |
|---|---|---|
| playlistUrl | string | https Amazon Music link only, validated |
| playlistName | string \| null | optional display name |

Single saved preference; clearing it restores the default Workout Pulse playlist.

## Derived concepts (not stored)
- **Rotation week:** sessions ordered by completion/log order, grouped into turns of Upper A → Lower A → Upper B → Lower B. Calendar dates never decide the week.
- **Next workout:** the next day label in rotation after the last completed session.
- **Progression advice:** from the exercise's recent load/reps history (last benchmark, suggested next load).
