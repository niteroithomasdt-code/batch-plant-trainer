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
3. **QC Lab** — hands-on tools. Aggregate tester: scoop a sand or stone sample,
   weigh wet, dry it, weigh dry, moisture % worked out step by step, then send
   the moisture straight to the batch panel. Slump tester: dampen cone, three
   layers rodded 25 times each, strike off, lift straight (crooked lift shows a
   shear slump and forces a retest), measure with the tape. Reads the batched
   load's water accuracy when a load exists, standalone target otherwise.
4. **Driver slumps his load** — after discharge/ticket, a new phase at the job:
   driver cone-tests the load, adds water only inside the ticket allowance
   (P35AFR: 30.4 gal; generic mixes: computed w/c headroom, blocked past it),
   remixes 30 revolutions holding the spin button, retests, and the added
   water, revolutions, final slump and w/c are recorded on the ticket with an
   accept/reject outcome. Watering an in-spec load is penalized in feedback.
5. **Practice** — shuffled scenarios (moisture swings, short load, site water
   within the w/c limit, scale tolerances, stale moisture, empty admixture tote),
   multiple choice plus numeric entry, instant feedback with worked math, score tracking.
6. **Reference** — moisture correction formulas, w/c, yield check, typical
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
