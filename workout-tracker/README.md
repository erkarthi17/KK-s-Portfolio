# Workout Tracker

**Author:** KK (Karthick Kannan)
**Version:** 1.0.0 (initial Git release, 28 December 2026)
**Live app:** Muse web artifact `workout-tracker` (live since 11 December 2026, artifact v12)
**Goal:** Captain America physique — a 4-day upper/lower programme trained, logged and evolved in real use.

A personal workout tracker built, used and continuously evolved by its author: log every set in the gym, see progressive-overload advice for next time, review each training week, track steps / body weight / sleep readiness, and keep workout music one tap away.

## What it does

- **4-day rotation:** Upper A → Lower A → Upper B → Lower B. A "week" is one full rotation turn, however many calendar days it takes — weeks are tagged by turns, not dates.
- **Live set logging:** start a session, log sets one by one, complete the session for a summary plus a "next workout" note.
- **Load maths that matches the gym floor:** plate/barbell/dumbbell weights are entered per side; bar weight (20 kg standard, 32 kg trap bar) plus plates per side gives the cumulative total. Machine/stack weights are whole weight. ±2.5 kg step buttons beside weight fields, manual editing always kept.
- **Progressive overload:** next-time advice / last benchmark per exercise in the log-set section.
- **Superset flow:** Hammer Curl + Rope Triceps Pushdown count as one superset — the rest timer starts only after both halves are logged.
- **Reps left in tank:** optional reps-in-reserve rating, stored as RPE (10 − reps left) for review; it does not drive progression targets.
- **Week 1–4 overviews:** tappable weekly blocks with a quick overview of what was achieved and what to improve (progressive disclosure, no information overload).
- **Body metrics:** daily steps against a 10,000–12,000 goal, body-weight/body-fat readings (Garmin via Apple Health), readiness check-ins (energy, soreness, sleep hours, ill/feverish flag).
- **Amazon Music bar:** sticky music bar in thumb reach — Amazon Music UK "Workout Pulse" by default, expandable embedded player, Open button into Amazon Music, paste your own playlist share link (persisted server-side, genuine Amazon Music links only), reset anytime. Full-track playback needs the user's Amazon sign-in; there is no Amazon Music account integration.

## Repository layout

```text
workout-tracker/
├── README.md            # this file
├── ARCHITECTURE.md      # system design, components, data flow
├── CHANGELOG.md         # version history mapped to live artifact versions
├── VERSION              # module version (semver)
├── docs/
│   ├── FEATURES.md      # feature specification as built and used
│   ├── DATA_MODEL.md    # entities, fields, validation rules
│   └── ACTIONS_API.md   # declared server actions of the live artifact
├── src/
│   └── workout-core.js  # reference implementation of the core domain logic
└── tests/
    └── workout-core.test.js
```

## Source note (read this)

The live Workout Tracker is a hosted full-stack Muse web artifact. Its hosted source cannot be exported as a file (export supports static pages only; this app's behaviour lives in its server layer), and its source/data are not read directly. This module is therefore a faithful package of the complete product as built and used:

- full feature specification, architecture, data model and the live artifact's declared actions API (discovered from the artifact itself on 28 December 2026);
- a clean-room **reference implementation** (`src/workout-core.js`) of the core domain logic — rotation-turn weeks, per-side load maths, ±2.5 kg stepping, superset rest-timer rule, RPE conversion, progression advice, playlist-link validation — with tests, so the logic is versioned, reviewable and portable.

Personal training data (sessions, sets, weight, steps) is **not** included in this repository.

## Running the reference implementation tests

```bash
node --test tests/*.test.js
```

Requires Node.js 18+ (built-in test runner, no dependencies).

## Product approach

Build → use → evolve. Every feature here came from a real training session: the superset timer, the ±2.5 kg buttons, turn-based weeks and the music bar were all added because the author needed them mid-workout. Next evolution under consideration: an agentic layer (coach suggestions, voice logging, weekly review agent).

## Author

KK — Karthick Kannan. Part of the EAG_V4 repository: agentic-AI assignments and prototypes, built to prove things by shipping them.
