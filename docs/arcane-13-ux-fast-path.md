# Arcane Lab 13.x — fast UX path

Candidate after 13.1 partial integration. This is a UX increment, not completion of 13.2 or 13.3.

- Home: native monster suggestions, Enter or Evaluate; exact match required. Invalid text leaves the build unchanged. Ranking clicks update the same home panel, preserving the active profile and all stats; selecting a new target resets target and element overrides as in the existing simulator selector. The full simulator remains available via Edit build.
- Compact spacing, touch targets and smaller empty screenshot placeholders; existing capture, paste, preview and validation functionality retained.
- Existing damage formulas and modeled EXP/cast ranking unchanged. No new service or game automation.
- Browser regressions cover invalid target, keyboard selection, updated metrics, rank click and mobile overflow. Inline script parsed locally; browser CI required before merge.
- 13.1 real screenshot evidence remains outstanding; no OCR accuracy claims. Guided crop, capture quality and mobile performance measurements remain outstanding.
