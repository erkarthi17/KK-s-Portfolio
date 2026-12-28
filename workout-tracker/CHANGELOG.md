# Changelog

**Author:** KK (Karthick Kannan)
All notable changes to the Workout Tracker. Dates are Europe/London. "Artifact vN" is the live Muse web artifact version; module versions follow semver.

## [1.0.0] — 2026-12-28 (artifact v12)
### Added
- Initial Git module in EAG_V4: README, architecture, feature spec, data model, actions API, reference implementation with tests.
- Amazon Music sticky bar: Workout Pulse default playlist, expandable embedded player (stays mounted when hidden), Open button, paste-your-own playlist link persisted server-side with Amazon-link validation, reset to default. Playlist-link only by author's choice (no song search).

## Artifact history (pre-Git)

### v11 — 2026-12-27
- Fixed week tagging: weeks follow rotation turns (Upper A → Lower A → Upper B → Lower B), not calendar dates. A Saturday Upper B now sits in the correct week.

### v10 — 2026-12-26
- Superset flow: Hammer Curl + Rope Triceps Pushdown treated as a single superset; rest timer starts only after both halves are logged.

### v9 — 2026-12-26
- Tappable Week 1–4 blocks opening a quick weekly overview (achieved / improve), progressive disclosure.

### v8 — 2026-12-26
- ±2.5 kg increment/decrement buttons beside weight fields; manual weight editing retained.

### v7 — 2026-12-22
- Completion overview gains a "next workout" note based on the rotation schedule.

### v6 — 2026-12-17
- Complete-workout button with end-of-session overview.

### v5 — 2026-12-17
- Next-time progressive-overload advice / last benchmark per exercise in the log-set section.

### v4 — 2026-12-17
- Bar weight + plates-per-side entry with cumulative total load computation.

### v3 — 2026-12-16
- Tracker improvement pass on the original build.

### v1–v2 — 2026-12-11
- Initial Workout Tracker live: session/set logging for the 4-day upper/lower Captain America programme, steps/weight/sleep tracking. Day 1 seeded from the author's reported Upper A session (bench press 40/50/60/65 kg × 8).
