# Arcane Lab 3.5.0 Beta — Combat Intelligence

Four new modules and 23-section responsive navigation with local global search (Ctrl/Cmd+K).

- Multi-target combat: configurable pack of identical enemies, existing skill target caps (provisional), independent damage rolls, reindexed Iron Arrow pierce, current Heal target-sharing model and Double Shot as one enemy. 512 trials per scenario, max 80 casts. No replacement until pack clears; throughput unavailable if any trial remains unfinished. Spawn caps/costs use existing Farming assumptions.
- Attack timing: seconds per cast = base / (1 + rate modifier) + additional delay, clamped 0.05–60 s. Apply to Farming explicitly. Can load latest personal timing for the active skill. No official weapon-speed/Booster table; avoid counting a measured buff twice.
- Damage distribution: 4,096 seeded casts, histogram, P10/P50/P90, mean, standard deviation, sample min/max, conservative model bounds, sample one-shot rate.
- Breakpoints: probabilities in 1–3 casts for current and proposed Gear Lab draft. Search independently for minimum extra INT/LUK/DEX/M.ATK/W.ATK/AP as appropriate, at 50/75/90/95/100% confidence. 100% requires conservative deterministic bound; 2,048 trials otherwise.
- Heatmap: six projected levels and up to 12 normal monsters, 512 trials per cell. Existing AP model, fixed equipment, skill and buffs, no character mutation.
- Global search: local sections, monsters, maps, drop associations, patch equipment and skills. No network dependency. Skill search never switches character class automatically.

## Verification
Run node scripts/test-combat.mjs and all previous regression scripts. Both existing datasets are unchanged. Offline cache key is bumped to 3.5.0-beta. CI includes combat tests.

## Limits
The combat model is not independently verified against the game server; skill target caps, animation timing, map geometry and party mechanics remain incomplete. Six supported jobs and fourteen skills; no new full-class implementation. Browser/device visual and PWA validation are still required.
