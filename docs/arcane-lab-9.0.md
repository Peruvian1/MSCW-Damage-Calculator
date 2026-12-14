# Arcane Vision 9.0 Beta

Integrated milestones 8.2–9.0 after the separately merged 8.1 repair.

- 8.2: local adaptive thresholding and OCR label normalization, paired with 8.1's enlarged original and arithmetic/consensus checks. No trained MapleStory template model yet.
- 8.3: user-authorized browser screen sharing, drag or numeric region selection, explicit capture of stats, weapon and gloves, and capture/upload of damage and farming frames. No automatic gameplay or continuous OCR. Stop sharing when leaving the scanner; captures stay in session.
- 8.4: descriptive 12-slot local equipment inventory per profile, with name, attack values and notes.
- 8.5: non-mutating weapon/glove attack-only replacement simulation; other attributes and slots are not modeled by this tool.
- 8.6: OCR-assisted capture and manual review of visible damage, hit/cast unit, and existing combat-log calibration. No automatic hit deduplication or autonomous damage collection.
- 8.7: reviewed start/end visible EXP and mesos balance readings. Same profile, map and level; a level-up or EXP decrease invalidates the interval. Mesos is a net balance change, not gross loot.
- 8.8: dated local snapshots of build, gear and modeled target damage; separate JSON export of Vision inventory, snapshots and intervals.
- 8.9: ordinary browser companion popup, manually refreshed, not an always-on-top overlay.
- 9.0: integrated responsive workspace, offline cache version and regression checks.

Zero new subscriptions, external AI APIs or database schema changes. Existing Tesseract CDN/model is required for recognition. Protected game windows may not be capturable. Real game images, compatibility with game rules, real OCR accuracy, and live capture of the actual client are not certified. Browser tests use controlled OCR and a synthetic browser capture stream; no in-game automation. Existing general backup does not include Vision-specific records; export these separately.
