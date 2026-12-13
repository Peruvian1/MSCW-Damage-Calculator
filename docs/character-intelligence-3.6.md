# Arcane Lab 3.6.0 Beta — Character Intelligence

Adds Fighter, Page, Spearman and Hunter. The three Warrior branches share Power Strike and Slash Blast; Hunter uses bow Arrow Blow and Double Shot. Ten second-job branches are now selectable, with 18 modeled skill entries (some shared or weapon-specific), and 28 navigation sections.

Sources: https://henesys.gg/guides/formulas ; https://meowdb.com/msclassic/guides/explaining-the-damage-formula ; https://meowdb.com/msclassic/skills/warrior/power-strike ; https://meowdb.com/msclassic/skills/warrior/slash-blast ; https://meowdb.com/msclassic/skills/bowman/arrow-blow ; https://meowdb.com/msclassic/skills/bowman/double-shot .

Warrior uses STR/DEX, weapon-family-specific swing/stab multipliers and the reported 60/40 ordinary-action mixture. Hunter uses DEX/STR and bow multiplier 2.5. Double Shot splits its two arrows when two targets are available, with both arrows on the remaining target. Existing Crossbow Arrow Blow and Double Shot level tables updated from Bowman skill references.

AP: exhaustive distribution of user-declared unspent points between primary/secondary total stats, fixed level, minimum constraints and effective damage or sampled one-shot objective; explicitly save as a new profile.
SP: optimize up to two same-tier modeled attacks, weighted by usage, user-supplied current levels and unspent SP. Known prerequisites between selected skills only; not a complete skill tree.
Buffs: manual incremental AP/M.ATK, damage and cast-rate changes, uptime-weighted DPS; no inferred stacking rules.
Progression: modeled skill power, mastery, hits and effective damage for every skill level.
Class comparison: same synthetic stats/equipment attack/timing inputs, not equal-cost or real-world class rankings.

Limits: no Arrow Bomb linked explosion, Final Attack, passive procs, defense-ignore proc, complete skill trees, official server verification, live timing tables, or real-browser validation. All new optimizers are scenarios, not instructions to spend actual game points. Existing profile data retained. All data remains local.

Regression: node scripts/test-character.mjs plus existing tests. Both JSON datasets remain synchronized with the standalone HTML. Cache key 3.6.0-beta.
