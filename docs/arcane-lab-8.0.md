# Arcane Lab 8.0.0 Beta — Community platform

Integrated milestones 7.1–7.9 (no independent deployments).

| Milestone | Feature |
| --- | --- |
| 7.1 | Published catalog evidence counts and patch provenance |
| 7.2 | Controlled combat experiment history and export |
| 7.3 | Contextual Arcane Assistant with four local rule-based questions |
| 7.4 | Up to twelve monsters, same-build damage and kill probabilities |
| 7.5 | Local manual timer with pause/resume, profile-bound measured sessions |
| 7.6 | Simulated public-build rankings separate from approved reported rankings |
| 7.7 | Searchable local wiki, evidence labels, source links and formula guide |
| 7.8 | JSON portability for character/build settings, sessions, snapshots and selected UI preferences |
| 7.9 | Dashboard onboarding tiles, accessible output and responsive panels |
| 8.0 | Integrated release, page metadata, offline cache and regression gate |

No new external AI or payment API, database schema, query, new server or subscription. All new calculations are local. Community rankings use the existing loaded public feed. Confidence categories describe evidence provenance; links are not verification. Experiments preserve raw observations, build and target context and export separately, never rewrite formulas. Timer records wall-clock elapsed time excluding paused periods; the user must pause when not farming. Backups import copies, validate bounded fields and remap profile IDs. They do not contain account credentials, cloud data, experiments (separate export), the full custom monster catalog or active timer. Restore only applies selected UI preferences if explicitly requested. Game values remain Beta; simulated damage and reported metrics are not certified in-game records.
