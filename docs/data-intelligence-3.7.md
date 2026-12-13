# Arcane Lab 3.7.0 Beta — Data Intelligence

## New sections
- **Data Catalog:** 223 records across monsters, skills, skill-level arrays, equipment, maps, drop associations and ammunition; filter by record type, name and evidence category. JSON snapshot and filtered CSV export.
- **Version Diff:** actual repository snapshots from 3.5.0 and 3.6.0 compared to 3.7.0; 36 changes versus 3.6.0, including metadata updates. Candidate comparisons include full before/after fields in JSON.
- **Data Review:** import a standalone patch JSON, world JSON, or combined snapshot (maximum 1 MB), validate structure, inspect differences, approve/reject locally, export candidate and audit history. Approved snapshots can be browsed separately. The published combat engine and canonical dataset never change through local review.

## Catalog changes
23 equipment records (+6), 33 reported drop associations (+13), 11 throwing-star/ammunition references. Unknown drop probabilities remain null. Contradictory legacy reports and boss variant differences remain visible, not silently discarded.

Source: https://meowdb.com/msclassic/item-db/use/throwing-stars ; individual item source URLs and dates are recorded in the JSON. Sources are community databases, not official server verification. The 3.5/3.6 history is a history of this project's data revisions, not different Nexon game patches.

## Verification
- node scripts/build-data.mjs --check
- node scripts/build-world.mjs --check
- node scripts/build-history.mjs --check
- node scripts/test-data.mjs
- Existing regression suites and patch source watcher remain in GitHub Actions.

## Boundaries
Structural validation cannot establish factual correctness. Evidence categories are not statistical confidence scores. Local audit is not a tamper-proof or shared administrative audit. No automated publication, source scraping pipeline, accounts, server-side database or administrator permissions yet. Full catalog, official drop rates, verified spawn/skill mechanics and real browser/in-game validation remain incomplete.
