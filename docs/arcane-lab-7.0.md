# Arcane Lab 7.0.0 Beta — Integrated release

This release consolidates the 6.4–6.9 milestones after 6.3. It remains Beta because reference patch coverage and game formulas have not been comprehensively validated against live gameplay.

| Milestone | Feature | Location |
| --- | --- | --- |
| 6.4 | Advanced Farming Planner | Farming optimizer |
| 6.5 | Combined Build Optimization | Gear comparison |
| 6.6 | Community Build Shortlist | Cloud builds |
| 6.7 | Boss encounter resource budget | Party / boss simulator |
| 6.8 | Character progression schedule | Progression Planner |
| 6.9 | Single-entry farming rank cache, result invalidation, safer CSV exports | Across tools |
| 7.0 | Integrated version, offline cache and regression gate | Application |

All new calculations run locally and on explicit user action. The farming planner separates measured active-character history and modeled scenarios, using constant-rate projections. No inferred ownership of legacy sessions. Combined optimization enumerates bounded AP splits and active-attack SP levels on a proposed gear draft, not a verified complete skill tree. The public-build shortlist uses only already loaded public builds (maximum three); it does not perform extra backend queries. Boss timing and incoming damage are simplified assumptions; estimated potion requirements do not establish survivability. The schedule uses remaining EXP and a constant user-selected hourly rate, with an initial rate from recent active-character history when available.

No new Supabase tables, permissions, services, paid API, subscription, market feed or automatic gameplay actions. Existing community and market tools are unchanged. The offline cache version changes to 7.0.0-beta. CSV exports include session profile ID and guard formula-like text cells. Local UI and formula tests are synthetic; a successful CI run is not certification of the in-game formulas.
