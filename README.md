# Batch Plant Trainer

Interactive training app for learning how concrete loads are batched at the plant,
written for an experienced ready-mix driver moving toward the batch house.

**Training examples only — not for production.** Every mix design in the app is a
teaching example. On a real plant, always use that plant's approved mix designs,
moisture tests, tolerances, and procedures.

## What's inside

1. **Lessons** — what batching is, mix design parts (cement, fly ash/slag, stone,
   sand, water, admixtures), SSD and aggregate moisture correction, water-cement
   ratio, slump, air, yield, batch sequence/timing, scale tolerances, common mistakes.
2. **Simulator (live load)** — landscape control room: animated plant monitor
   (sand/stone bins, cement silo, water tank, weigh hopper, moving conveyor,
   mixer truck 314 with rotating drum and rising load level, material streams,
   slump cone) beside a sequenced button panel. Press in order: select mix +
   yards, charge aggregates, charge cement, add water, admixture, mix, check
   slump, discharge/ticket. Out-of-order presses get plain feedback. Auto mode
   runs each step to target; manual mode is hold-to-charge — release near target,
   overshoot/undershoot drives tolerance lights, slump result, and ticket
   variance. HOLD pauses plant and timers; RESET empties. Moisture inputs drive
   the corrected targets and water withheld.
3. **Practice** — shuffled scenarios (moisture swings, short load, site water
   within the w/c limit, scale tolerances, stale moisture, empty admixture tote),
   multiple choice plus numeric entry, instant feedback with worked math, score tracking.
4. **Reference** — moisture correction formulas, w/c, yield check, typical
   tolerances, glossary.

## Math

- Dry aggregate weight = SSD weight / (1 + absorption)
- Wet scale weight = Dry weight x (1 + total moisture)
- Free water = Dry weight x (total moisture - absorption)
- Batch water = total design water - free water (sand) - free water (stone)
- w/c = total water / total cementitious

## Run it

```
node server.js        # PORT env var optional, defaults to 3000
```

Then open http://localhost:3000/ — or just open `index.html` directly in a browser.
No accounts, no payments, no build step, no external dependencies.

## Deploy (when ready)

Same pattern as Mixer Truck Mechanic: its own GitHub repo `batch-plant-trainer`,
upload `index.html`, `server.js`, `package.json`, `README.md`, then either
GitHub Pages (free, serves `index.html`) or Railway (`node server.js`, no volume,
no env vars needed).
