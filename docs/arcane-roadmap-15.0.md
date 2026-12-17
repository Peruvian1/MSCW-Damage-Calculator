# Arcane Lab roadmap — 12.4 to 15.0 (proposed)

- 12.4 Quick budget shortlist (manual prices; independent alternatives).
- 12.5 Saved character comparison under a shared scenario; explicit class/skill differences.
- 12.6 Progression recommendations tied to target, level, measured farming and budget.
- 13.0 Consolidated player experience, release branding, accessibility, regression and production verification.
- 13.1 OCR labeled real screenshot evaluation; field precision/recall, rejection rate, per-class fixtures; no claim before evidence.
- 13.2 Guided cropping and image quality cues; reusable per-slot crops with confirmation.
- 13.3 Faster mobile scanner and PWA, offline fallback and clear error states.
- 13.4 Gear inventory usability and scenario history, undo and import/export validation.
- 13.5 Farming comparisons by measured EXP/h, net mesos/h and sample duration.
- 14.0 Personal progression planner with explainable milestone recommendations.
- 14.1 Multi-offer constrained planning (slot exclusivity and verified requirements), manual price input.
- 14.2 Skill and AP/SP what-if scenarios, only where model supported.
- 14.3 Community calibration with opt-in evidence, moderation and source provenance.
- 14.4 Patch-aware validation and clear data age indicators.
- 14.5 Account sync and backups with explicit conflict handling, within existing free-tier limits.
- 15.0 Unified player workspace with progressive disclosure, performance budget, regression gates and validated release. Market live prices deferred until authorized reliable API. No botting, paid services or guaranteed game accuracy.

## Implementation checkpoint — 13.2 image quality cues (PR #53)

- Existing guided crop remains available. The per-slot quality cue samples a preview bounded to 320 pixels on its longest side and reuses the existing luminance/contrast heuristic. Nearly uniform, mostly dark or mostly bright images receive an advisory; OCR remains available. A normal cue is not proof of readability or recognition accuracy.
- Browser regression uses explicitly synthetic uniform and contrasting PNG fixtures. It checks warning visibility, continued OCR availability, warning replacement, and unchanged character profile. No real screenshot accuracy or speed measurement is claimed.
- Regression commit: `3eda7885d6a4508ddf057cecc58837c8c2d96c00`; final PR head must pass both validation and browser UX suites before squash merge. No formula, OAuth, storage or paid-service changes.
- Next checkpoint: verify final PR SHA and both suites, merge only if clean, verify main/Pages, then continue 13.3 mobile scanner/PWA. The 13.1 real labeled screenshot evaluation remains outstanding.
