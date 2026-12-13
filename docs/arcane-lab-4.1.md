# Arcane Lab 4.1.0 Beta — Obsidian / Amethyst UI
## Design rationale
- Task-first dashboard, four common actions, eight expandable navigation groups covering all 39 existing sections.
- Character workspace: result-first layout, compact live readout (sticky on desktop), character/profile, target, skill and stats before optional equipment, buffs and advanced modifiers.
- Real damage calculation and probabilities from the unchanged simulator; no illustrative damage multiplier. The full details, formulas, recommendations and existing controls remain available.
- Visual system: restrained obsidian surfaces, amethyst primary actions, mint for probability, consistent borders, typography and focus treatment. No external images or fonts required. New external stylesheet is cached offline.
- Mobile navigation is explicitly collapsible; keyboard focus, skip link, native disclosures and reduced motion supported. Not a formal WCAG conformance claim.
- Switching class still resets the active profile as before, but now requires confirmation. Local saved data, cloud connection and Supabase schema are unchanged.
- Design references: Nielsen Norman Group progressive disclosure (https://www.nngroup.com/articles/progressive-disclosure/), complex application heuristics (https://www.nngroup.com/articles/usability-heuristics-complex-applications/), WCAG 2.2 (https://www.w3.org/TR/WCAG22/).
## Verification
- Existing regression suites plus `scripts/test-ux41.mjs`.
- New Chromium smoke workflow runs desktop/mobile, keyboard target selection, actual input recalculation, bilingual labels, navigation disclosure state and overflow; screenshots uploaded as a short-lived Actions artifact. Cloud and OCR are intentionally not exercised in this browser test.
## Scope
This is a UI release, not a game data patch. No new source claims, copyrighted sprites, database migration or additional paid infrastructure. Full usability testing with real players and in-game model calibration remain pending.
