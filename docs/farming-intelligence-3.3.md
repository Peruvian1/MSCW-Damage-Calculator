# Arcane Lab 3.3.0 — Farming Intelligence

Built on the versioned MSCW v3.0.0 dataset. Existing profiles and Gear Lab draft remain local.

## New modules
- **Farming**: expected casts per kill, model DPS, kills/h, EXP/h, gross mesos inputs and net mesos/h after costs. Normal monsters only. Scenario uses a single target, common editable assumptions and a user-entered spawn cap; no map geometry or multi-target simulation.
- **One-shot**: minimum extra stat within a user-selected search limit for 50%, 75%, 90%, 95% and model-guaranteed 100% (deterministic lower bound). Each stat is tested independently; estimates are based on 2,048 fixed-seed trials and include configured hit chance and criticals.
- **Gear ROI**: compare current profile and proposed Gear Lab draft with the same target and scenario. Payback = net purchase cost / incremental net mesos per hour; no payback when delta is non-positive or estimate is unavailable.
- **Combat log**: enter one total cast per line, one line with all hit values separated by spaces, or one hit per line. Use 0 for misses. Reports mean, median, sample SD, bounds, invalid rows and deviation from a 4,096-trial model mean. No data is uploaded or used to automatically change formulas.

## Verification
Run:
    node scripts/build-data.mjs --check
    node scripts/test-patch.mjs
    node scripts/test-intelligence.mjs

Data coverage remains partial. Variant defenses and availability, all-class support, a full item/drop catalog, actual game calibration and real browser verification are still pending. Results are estimates, not Nexon server measurements. Keep measured attack timing, spawn, potion and loot costs separate from model defaults.
