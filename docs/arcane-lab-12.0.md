# Arcane Lab 12.0 Beta — Player Experience

Consolidated improvements after 10.7. No fictitious intermediate deployments:
- 10.8: visual gear comparison using effective damage/cast, with one/two/three-cast modeled probabilities.
- 10.9: contextual recommendations based on the current target and modeled probabilities, not popularity or a prediction of user success. Threshold: 95%, with special/custom targets routed to validation instead of farming advice.
- 11.0: compact quick navigation on tool pages and actionable home dashboard.
- 11.x: measured farming goals (EXP, net mesos or minutes), start date and profile isolation; direct farming timer, saved gear comparisons with build/target context; report export; screenshot drag-and-drop and missing-value shortcuts; field accessibility labels and responsive layout.
- 12.0: integrated player experience and regression checks, without changing the damage engine or Supabase schema.

Goals count valid saved sessions from the full UTC start date. Net mesos subtract recorded costs; negative progress is possible. Goal amount/date can be edited. Up to 100 goals and 100 saved comparisons across profiles, latest ten comparisons shown in the gear tool; report exports all available records for the current profile. Snapshots are historical and cannot be applied blindly to a later build. Existing portable backup format is unchanged; the new JSON player report is an export, not a restore format. No new paid services, telemetry, live market feed or game automation. Model accuracy in the game and improved user completion rates remain unverified.