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
upload `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`,
`icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `server.js`,
`package.json`, `README.md`, then either GitHub Pages (free, serves the files
as-is) or Railway (`node server.js`, no volume, no env vars needed).
HTTPS is required for install/offline (GitHub Pages and Railway both provide it).
When `index.html` changes, bump `CACHE_VERSION` in `sw.js` so installed
phones pick up the new build.

## Driver module

6. **Driver** — pre-trip interactive walkaround with 4 randomized planted
   defects per run and fix/report/monitor decisions, mid-trip checks and
   scenarios, post-trip washout/DVIR/parking, mixer handling (high center of
   gravity, drum rotation, correct turns, braking, backing, soft ground,
   ramps, bridges, railroad, jobsite and chute hazards) with SVG visuals and
   scored scenarios, plus a crash/rollover links section (Concrete Ontario,
   NRMCA, FMCSA, OSHA, IRMCA, NHTSA).

## Phone and tablet install (Android + Apple)

The app is built for Android Chrome and iPhone/iPad Safari: safe-area insets
for notch/home bar, 48px+ tap targets, 16px+ inputs so iOS does not zoom,
audio unlock on first tap, graceful rotate prompt where orientation lock is
not available (iOS Safari), and dynamic viewport height handling.

It is a standalone installable app (PWA): web app manifest, home-screen
icons, and a service worker that caches the whole app shell, so once
installed/loaded it opens full-screen and works **offline** (the external
crash/rollover links still need internet).

**Android (Chrome):** open the app link and tap the orange
**INSTALL APP ON THIS PHONE** button when it appears, then confirm
**Install**. Or tap the ⋮ menu, then **Install app** / **Add to Home
screen**. The BatchTrainer icon lands on the home screen and opens
full-screen in landscape.

**iPhone / iPad (Safari):** open the app link in Safari and tap the orange
**INSTALL APP ON THIS PHONE** button for the steps, or do it directly: tap
the **Share** button, tap **Add to Home Screen**, tap **Add**. The
BatchTrainer icon lands on the home screen and opens full-screen. Turn the
device sideways for the landscape control room; iOS does not allow web apps
to lock orientation, so the app prompts instead of forcing rotation.

No app store, no account. First load needs internet; after that the service
worker serves the app offline and updates itself when a new build is online.

## Copyright

© 2026 Niteroi Thomas. All rights reserved.

Batch Plant Trainer is the confirmed product name (Dec 24, 2026). No copying,
distribution, resale, or sublicensing without written permission.
