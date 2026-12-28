# Workout Tracker — Feature Specification

**Author:** KK (Karthick Kannan) · **Version:** 1.0.0 · Live since 11 December 2026

## Programme model
- 4-day upper/lower split: **Upper A → Lower A → Upper B → Lower B**, repeating.
- A training **week is one rotation turn**, not a calendar week. Week 1–4 form a block; reassessment after four turns.
- Targets alongside training: ~170 g protein/day, 3,000–3,150 kcal/day, 7–8 h sleep, 10,000–12,000 steps/day. Steps judged by weekly average, never a single make-up day.

## Session logging
- Start a live session (date + day label); starting the same date/label twice returns the existing session instead of duplicating.
- Log sets one by one in the gym, or log a whole session in one go (completed or still training).
- Set fields: exercise, reps, load (direct weight **or** bar kg + plates per side), plate breakdown note, optional RPE.
- Set numbers assigned per exercise in logging order.
- Edit/delete any set or session; adding a set to a completed session reopens it.
- **Complete button** stamps completion and shows the session overview plus a **next workout** note from the rotation.
- Next-time **progressive-overload advice** / last benchmark shown in the log-set section.

## Load entry conventions
- Plate, barbell and dumbbell weights are **per side**; cumulative total = bar + 2 × per-side. Standard bar 20 kg, trap bar 32 kg.
- Hydraulic/machine/stack weights are the **whole weight**.
- Plate-loaded machines: plates per side, no bar added.
- **±2.5 kg buttons** beside weight fields; manual typing/editing always available.

## Supersets and rest timer
- Hammer Curl + Rope Triceps Pushdown = one superset unit.
- Rest timer starts **only after both halves** are logged, never after the first half.

## Effort rating
- "Reps left in tank" = reps in reserve, stored as **RPE = 10 − reps left**.
- Record-only: it does not drive progression targets (stated honestly in the UI).

## Week overviews
- Tappable **Week 1–4** blocks; each opens a quick overview of what was achieved that turn and what to improve.
- Progressive disclosure by design: summary first, detail on demand.

## Body metrics and readiness
- Daily **steps** vs 10,000–12,000 goal; re-logging a date updates that day.
- **Body weight** (kg, optional body-fat %, source e.g. Garmin); re-logging a date updates that day.
- **Readiness check-in:** energy 1–5, soreness 1–5, sleep hours, ill/feverish flag, note; same-date re-log merges.
- **Health refresh:** steps/weight refreshed in the background from synced Apple Health data (Garmin/WHOOP upstream).

## Amazon Music bar
- Sticky bar at the bottom, always in thumb reach while training.
- Default: Amazon Music UK **Workout Pulse** playlist.
- Expandable embedded player (play/pause/skip in-tracker); stays mounted when hidden so music keeps playing while logging.
- **Open** button jumps into Amazon Music.
- Paste your own Amazon Music playlist share link (+ optional name); persisted server-side; only genuine https Amazon Music links accepted. Reset returns to Workout Pulse.
- Full-track playback requires the user's Amazon sign-in. No Amazon Music account integration; no in-tracker song search (author's choice: playlist link only).

## Programme templates (as built)
| Day | Exercises (sets × reps) |
|---|---|
| Upper A | Bench Press 4×6–8 · Supported Row 4×6–8 · Seated Dumbbell Press 3×8–10 · Lat Pulldown 3×8–10 · Pec Deck 2×12–15 · Triceps Pushdown 2×12–15 |
| Lower A | Power Squat 4×5–6 · Romanian Deadlift 3×8 · Walking Lunges 2×10/leg · Seated Leg Curl 3×10–12 · Standing Calf Raise 3×12–15 · Dead Bug 3×10 bodyweight |
| Upper B | Band-Assisted Pull-Up 4×5–8 · Incline Dumbbell Press 4×8–10 · One-Arm Dumbbell Row 3×8–10/side · Lateral Raises 4×12–15 · Incline Dumbbell Curl 3×10–12 · Hammer Curl 2×10–12 + Rope Triceps Pushdown 2×10–12 (superset) |
| Lower B | Deadlift 3×5 (or trap-bar, RIR 2–3) · Leg Press 3×8–10 (or hack squat) · Bulgarian Split Squat 2×8/leg · Hip Thrust 3×8–10 · Calf Raise 3×12–15 |

Plus a blank Custom template. Plan rows show last top set with load suggestion, best-ever top set, and "no baseline yet" guidance for new lifts.

## Screens (single scrolling page, no routes)
Up Next / Today / Done Today card with live logger → Readiness → 4-week block strip + weekly overview → Body & Steps → Benchmarks grid → Progression chart → Sessions history grouped by week. Amazon Music bar fixed to the bottom throughout.

- **Live logger:** exercise pills with done/planned counts, custom exercise input, weight modes (per side + bar / per dumbbell / total-machine / bodyweight), ±2.5 kg total-load steppers, reps steppers, reps-left-in-tank 0–4, one-tap "Use target", auto rest timer (60/90/120/180 s presets, vibration at zero, superset-aware), undo last set, Complete/Reopen.
- **Coaching:** double progression — top the rep range on every set → +2.5 kg at rep-min; in range → same load +1 rep; below range → build reps. PR badges, estimated 1RM (weight × (1 + reps/30)), lift-name variants unified (trap-bar deadlift = Deadlift).
- **Weekly overview:** KPI tiles (sessions, sets, volume vs previous week, reps-left average), biggest moves / held-or-below lifts, recovery & body tiles, "what went well" and up to two "focus next" items.
- **Body & steps:** Apple Health sync (Garmin/WHOOP upstream) plus manual entry; weight chart, 14-day steps chart with 10,000/12,000 reference lines, streaks and goal-hit counts.
- **Benchmarks & progression:** per-lift best/latest top set, next-time suggestion; per-lift chart of top-set weight and daily volume.
- **Sessions history:** week-grouped cards, show/hide sets, edit/delete session and set (two-step confirm), add-a-set form, full Log Workout template form for backdated entry.

## Explicit non-features / honesty constraints
- No invented progression claims: RPE is review-only until an agentic layer is built.
- No personal training data in this repository.
- No Amazon library write access (cannot add songs to playlists from the tracker).
