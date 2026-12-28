# Workout Tracker — Architecture

**Author:** KK (Karthick Kannan)
**Version:** 1.0.0
**Live artifact:** Muse web artifact `workout-tracker` (full-stack, artifact v12, 28 Dec 2026)

## Overview

The Workout Tracker is a single-user, mobile-first full-stack web app used live in the gym. The design priority is speed of logging between sets: one thumb, minimal typing, music in reach, and advice for next time without leaving the log screen.

```text
┌────────────────────────────────────────────────────────────┐
│  Client (mobile-first web UI)                              │
│  • Session logger (sets, ±2.5 kg, superset flow, timer)    │
│  • Week 1–4 overview blocks (progressive disclosure)       │
│  • Steps / weight / readiness panels                       │
│  • Sticky Amazon Music bar (embedded player + Open link)   │
└──────────────────────────┬─────────────────────────────────┘
                           │ declared actions (typed, validated)
┌──────────────────────────▼─────────────────────────────────┐
│  Server layer (artifact actions)                           │
│  • Session/set CRUD with load computation                  │
│  • Completion + next-workout rotation logic                │
│  • Health snapshot upserts (steps, weight)                 │
│  • Music playlist preference (validated Amazon links)      │
└──────────────────────────┬─────────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────────┐
│  Storage (server-side tables)                              │
│  sessions · exercise_sets · daily_steps ·                  │
│  weight_entries · readiness_entries · music_prefs          │
└────────────────────────────────────────────────────────────┘

External inputs:
  Apple Health (Garmin weight/body-fat, WHOOP sleep/vitals, steps)
    → refreshed into daily_steps / weight_entries in the background
  Amazon Music (embedded player / deep link; no account API)
```

## Key design decisions

### 1. Weeks are rotation turns, not calendar dates
A training week = one full turn of Upper A → Lower A → Upper B → Lower B, however many days it spans. Date-based tagging misfiled a Saturday Upper B into the wrong week; turn-based tagging (v11) fixed the model to match how training actually happens. See `assignWeeks()` in `src/workout-core.js`.

### 2. Load model mirrors the gym floor
Weights are entered the way plates are loaded: per side, plus bar weight. The cumulative total is computed server-side (`barKg + 2 × platesPerSideKg`) so history stays comparable. Machine/stack loads are stored as whole weight. ±2.5 kg step buttons speed entry; manual editing is never removed. See `totalLoadKg()` / `stepWeight()`.

### 3. Supersets are one unit for rest
Hammer Curl + Rope Triceps Pushdown form a superset: logging the first half must not start the rest timer. Rest starts only when both halves are logged. See `supersetRestReady()`.

### 4. Effort is recorded, not (yet) prescriptive
"Reps left in tank" (reps in reserve) is stored as RPE = 10 − reps left, for review only. Progression advice is driven by load/reps history, keeping the system honest about what it does and does not automate.

### 5. Progressive disclosure
Week blocks are tappable summaries first, detail on demand — added after explicitly weighing information overload. The completion overview shows today's work plus one "next workout" note, nothing more.

### 6. Music without account integration
Amazon Music offers no account API for this use, so the tracker embeds the player and deep-links out. The saved playlist link is validated to genuine Amazon Music URLs and persisted server-side; the player stays mounted when hidden so music continues while logging.

### 7. Health data flows in, never typed twice
Steps and weight refresh from synced Apple Health data (Garmin/WHOOP upstream) via background snapshot upserts keyed by date; manual entries and synced entries merge by date rather than duplicating.

## Data flow: logging a set

1. `startSession` creates (or returns) today's session for the day label — no duplicates.
2. `addSet` appends a set, numbered per exercise; load computed from bar + plates per side or direct weight.
3. Client applies superset rule before starting the rest timer; ±2.5 kg buttons adjust the next set's load.
4. `completeSession` stamps completion, shows the overview and next-workout note. Adding a set later reopens the session; re-completing keeps the original completion time semantics.
5. `getTracker` returns the whole log (sessions + sets + weight + steps + block dates) for week overviews and progression advice.

Full action list: [docs/ACTIONS_API.md](docs/ACTIONS_API.md). Entities and validation: [docs/DATA_MODEL.md](docs/DATA_MODEL.md).

## Live implementation stack (as inspected, 28 Dec 2026)

- **Client:** React 19 + TypeScript, single-page (no router); entire UI and coaching logic in `client/src/App.tsx` (~5,200 lines) as section components; React Query for server state; Recharts for weight/steps/progression charts; Tailwind CSS 4; Barlow Condensed + Barlow typography; dark theme with light `prefers-color-scheme` variant.
- **Server:** 22 declared actions in `server/src/actions.ts`, Zod-validated inputs.
- **Storage:** Drizzle ORM over SQLite, migrations `drizzle/0001`–`0007`; six tables (see DATA_MODEL.md). Week tagging is **not stored** — recomputed on every load by walking sessions through the rotation, so editing a date/day label re-tags correctly.
- **Build:** Bun; entry `client/dist/index.html`.
- **Runtime caveat:** the hosted app depends on the Muse `@hatch/space-sdk` runtime, which is not a public npm package. The live source would not build standalone without that runtime or a shim — one more reason this module ships the specification plus a dependency-free reference implementation of the core logic.
- **Excluded from GitHub by design:** `app.db` (personal health records), audit screenshots, build bundles, session notes.

## Versioning

Module versions follow semver in `VERSION`; `CHANGELOG.md` maps each release to the live artifact version and the real-world request that caused it. The live artifact keeps its own version history (v3–v12 retained); this module's 1.0.0 corresponds to artifact v12.

## Roadmap (agentic layer, under consideration)

- Agentic coach: pre-session load proposals from history + sleep/steps/readiness, one-tap accept/adjust.
- Voice logging: "Bench, 40 per side, 8 reps, 2 left" → logged, timer started, music uninterrupted.
- Weekly review agent: per-turn volume, progression, steps/sleep/protein trend, next-turn focus.
- Recovery-aware planning around family life, not just the programme.
