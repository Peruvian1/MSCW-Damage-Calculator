# Arcane Lab 5.1.0 Beta — Internal formula audit

## Verified code corrections
- All 1–6 cast kill-probability views share the seeded integer damage engine, including the existing 99,999 per-hit cap and truncation. The prior continuous magic probability path could exceed the cap. Exact guaranteed/impossible bounds avoid unnecessary simulation.
- Equal sample counts produce equal results across probability views; distinct requested counts can differ by Monte Carlo sampling error. Trial-specific seeds preserve shared prefixes regardless of requested cast count.
- Guaranteed criticals now raise the lower bound if critical chance is 100%; missed hits retain a zero lower bound. Warrior weapon draws are consumed consistently even on misses.
- Finder no longer recommends impossible targets when minimum probability is zero.

## Limits
This is internal model consistency, not independent evidence of actual server mechanics. Base formulas, class coefficients, defense/level penalties and continuous average damage estimates are unchanged; expected mean may differ from rounded/capped simulation. No new external data, backend or market changes. Tests cover ten classes, zero accuracy, invincibility, caps, crit, cross-view agreement and monotonic cumulative probability.
