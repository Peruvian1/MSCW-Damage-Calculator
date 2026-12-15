# Arcane Lab 10.6 — Universal search and character context

- Existing global search upgraded rather than adding a competing search box.
- Accent-insensitive normalization and bilingual tool aliases; exact and prefix matches rank ahead of partial matches. Category filters and keyboard arrows/Enter/Escape.
- Search results specify the action. Equipment opens its published reference in the filtered catalog rather than an unrelated builder. Monster and compatible skill actions explicitly set the active target/skill. No new external search service.
- Contextual home actions use active class, primary stat, level, skill, target and whether the scanner imported a profile. These are rule-based navigation suggestions, not empirically measured probabilities or personalized performance claims.
- Previous OCR, review gates, and data sources remain unchanged. No paid API, database schema change, or telemetry. Actual usability needs player testing.
