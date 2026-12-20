# Arcane Lab roadmap — 12.4 to 15.0 (proposed)

- 12.4 Quick budget shortlist (manual prices; independent alternatives).
- 12.5 Saved character comparison under a shared scenario; explicit class/skill differences.
- 12.6 Progression recommendations tied to target, level, measured farming and budget.
- 13.0 Consolidated player experience, release branding, accessibility, regression and production verification.
- 13.1 **Omitted by user decision (2026-12-17)** — real labeled OCR evaluation is excluded from mandatory 15.0 scope, not completed or validated. Retain existing OCR and regression checks; accuracy remains unverified.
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
- Next checkpoint: verify final PR SHA and both suites, merge only if clean, verify main/Pages, then continue 13.3 mobile scanner/PWA. The 13.1 real labeled screenshot evaluation was subsequently excluded by user decision; see scope above.

### Simple-first mobile navigation — follow-up in PR #53

- Persistent bottom navigation on mobile includes Home, Mobs, Damage, Scanner, Gear and Farming; active route is announced with aria-current. Desktop home retains its existing compact layout and other tools remain accessible through the full navigation.
- Guided crop now opens existing controls without rebuilding the scanner DOM. Browser regression explicitly waits for the original image to be visible and decoded, retaining the visibility assertion and checking its source.
- Browser regression covers mobile direct navigation, selected route and unchanged character/target. Commits: `2e713bfc400d51ae471a9acc21b1a05633469b36`, `ef54c21cd72706228d71b8af8638ebd5fa8eb651`, `686d0f8b70ca8064a17ed3bf4468f717419dee8a`.
- Prior browser run 49969859212 failed at guided crop visibility. Revalidate both suites on the new final head before merging. Actual device performance and real OCR accuracy are not yet verified. Next: mobile scanner/offline fallback and simple-first secondary workspace.

### 13.3 first slice — offline scanner guidance

Base `9d8b71e93fef1c0a5bae1fa216051ab70137a79b`: both push suites passed. Scanner now displays bilingual offline guidance and retains manual entry; connectivity events update the notice without resetting captures or profiles. Browser regression toggles offline/online. No claim that OCR assets are cached or mobile performance improved. Next: validate both suites, then audit PWA cache and actual offline reload.

### 13.3 second slice — PWA offline reload

Base `1b00f3d633071510a4fa30692be288523c87ffeb` (PR #54 merged 2026-12-17 08:57 UTC). Push workflow results not returned at inspection. Bump app-shell cache namespace; retain existing OAuth/query exclusions and asset allowlist. Add isolated Chromium context installing production worker on localhost, switching offline, reloading and checking manual scanner and mobile CSS. Commits `c272739c008cadc1c6566104c82a551bf09f4298`, `61a91d789de4842c639676e8bd0cfb017450ea00`. Tests pending; no real device performance or offline OCR claim. Next: both suites on exact head, verify base and mergeability, then inventory UX.

### 13.4 first slice — inventory card summaries

Base `41a72fea60dfb96302bd6f78407571dfad67f870` (PR #55 merged 2026-12-17 10:04 UTC); both push suites passed (50027369555, 50027369564). Existing visual proposal cards now show signed net attribute changes, without implying actual equipped items or altering profiles. Browser checks verify +6 and empty slot semantics. Commits `59acf72a5a3fc5c7c76d7f1df4e012093ba4d3b8`, `828b26e564fa5b0e1603652ae6b874563012a8f4`. Next: validate both suites, then scenario history and undo. Real OCR/device speed and public Pages remain unverified.

### 13.4 second slice — inventory undo

Base `70f6cb771bd0f031f0331feb053f0c30d364a811` (PR #56, 2026-12-17 11:57 UTC); both push suites passed (50047319287, 50047319339). Add one-step in-memory undo for valid proposal add/replace and nonempty clear, scoped to the current profile/job. Does not restore equipped stats or change formulas. Browser regression checks clear, restore, consumed undo and unchanged profile. Undo is not persistent across reload; scenario history and import/export validation remain outstanding. Next: verify both suites on final PR head, then scenario history. Pages and real OCR/device performance remain unverified.

### 13.4 third slice — session scenario snapshots

Base `a8c8756e2fd20351922fea4e7612e3add879c65a`; both push suites succeeded. Watchdog recovery: explicit save and restore latest nonempty proposal snapshot, scoped by profile/job, bounded to 20 in memory. Restore is undoable; no profile attributes or formulas changed. Browser regression checks restored proposal and unchanged character. Not persistent across reload; selection of older snapshots and import/export validation remain outstanding. Next: validate both suites on exact PR head before merge, then persistence and selection. Pages and real OCR remain unverified.

### 13.4 fourth slice — earlier scenario selection

Base `3c20f3ac3cc071995d8ea3f5e5fe1aef5a9d98b7` (PR #58, 2026-12-17 18:57 UTC); both push suites passed (50132210400, 50132210259). Earlier session proposals are selectable in a collapsed list; restoring preserves character attributes and remains undoable. Browser regression added; results pending. Session-only history remains; next persistence and import/export validation. 13.1 omitted by user decision, not validated; no real OCR accuracy or Pages claim.

### 13.4 fifth slice — local scenario persistence

Base `68acab93a29156189614569675c54e0cd0317e94` (PR #59 merged 2026-12-17 20:57 UTC); both push suites passed (50155934507, 50155934535). Store up to 20 snapshots in existing worldLab local state; filter malformed or cross-profile/job rows before restore. Existing persistence and undo retained; no formula, OAuth or remote schema changes. Browser regression reloads and restores both proposals; results pending. Local storage only, not a claim of account sync or backup portability. Next: validate both suites, then import/export validation. 13.1 remains omitted; Pages unverified.

CI follow-up: general validation 50167483369 passed; browser run 50167483352 failed at line 324 (Ask Arcane hidden after reload reset the advanced-home disclosure). Commit `c3b36629e10d15ce7cb8615346d86308725f3ae9` explicitly opens the disclosure before interacting with assistant/onboarding, preserving the default-closed and persistence assertions. Both suites must pass on final head; no merge yet.

### 13.4 sixth slice — proposal portability

Base `e890a363d10342b666e18ab1355d9d3d444be284` (PR #60 merged 2026-12-18 00:57 UTC); both push suites passed (50196992430, 50196992224). Watchdog recovery: collapsed JSON download/paste import for current proposal only; strict class, slot, stat, finite bounds and duplicate validation before atomic replacement, with undo. Browser regression covers roundtrip, duplicate rejection and unchanged character. CI pending; no account sync, full history export or Pages claim. Next: both suites on exact head, then 13.5 measured farming comparisons if validated. 13.1 remains omitted, not validated.

### 13.5 first slice — measured farming ranking

Base `11849049f8ea2171642f82e0c7d56c943e34ee17` (PR #61); both push suites passed (50228533023, 50228533068). Reuse existing historical aggregation; scope to active character and rank by weighted EXP/h, net mesos/h or sample duration. Synthetic browser fixture covers weighting, negative net and profile isolation. No new measurements or formula changes. CI pending; next validate both suites on exact head, then refine measured comparison UX. 13.1 remains omitted, not validated. Pages unverified.

### 13.5 second slice — measured period filter

Base `88958139a9be4e65f0b6edf140c1c366ac307f2e` (PR #62); both push suites passed (50271198142, 50271198091). Reuse existing profile/date filter for all time, last 7 or 30 UTC calendar days. Keep selector visible with no complete sessions and restore keyboard focus after rerender. Synthetic fixed-clock browser regression covers inclusive boundaries, future exclusion and profile isolation; selector interaction added. CI pending. No formula changes or real performance claims. 13.1 remains omitted, not validated. Pages unverified. Next: validate exact PR head, then 14.0 planner audit and milestone UX.

### 14.0 first slice — explainable milestone target

Base `5b8ad751daa243ab72cf39ecda646224784f224f` (PR #63, 2026-12-18 12:57 UTC); both push suites passed (50299996913, 50299996760). Reuse existing progression route and show bilingual recommendation rationale or no feasible target per milestone. No formula changes; modeled EXP/h is not measured. Synthetic browser assertions added; CI pending. 13.1 remains omitted, not validated. Pages unverified. Next: validate both suites on exact head, then improve personal milestone inputs and context.

### 14.0 second slice — character-specific milestone drafts

Base `efb369519988391e0f08c065b80aa3aed102167b` (PR #64, 2026-12-18 15:57 UTC); both push suites passed (50332395007, 50332395011). Show active character and level; isolate milestone drafts by profile ID using existing persistence. Preserve legacy shared draft in a collapsed read-only disclosure for manual copying, without assigning it to an arbitrary character. Synthetic browser assertions cover isolation, replacement and legacy preservation; CI pending. No formula changes, new services or real OCR claims. 13.1 remains omitted, not validated. Pages unverified. Next: verify both suites on exact PR head, then audit 14.1 constrained planning.

PR #65 follow-up (2026-12-18): validation run 50343934998 failed at test-progression46.mjs:30 because the legacy shared raw fixture no longer populates the active profile. Browser run 50343934971 passed. Commit `1e0f327ac4bb58ca17ee4f0194a9be9e00e1ad1c` updates the fixture to use the profile draft API and adds synthetic isolation, empty-profile and legacy-preservation assertions; existing bilingual rendering assertion retained. Both suites required on new head before merge. Next: validate exact head and base, then audit 14.1. No formula changes; 13.1 omitted, not validated.

### 14.1 first slice — explain offer eligibility

Base `27428ccb3b810c6119dadbafb8fcb00e5c594f2d` (PR #65); both push suites passed. Existing multi-offer optimizer already enforces slot exclusivity, Overall conflicts and minimum level. Show excluded offer names and required levels, explicitly distinguish level-only checks from unverified requirements. Synthetic bilingual regression extended; CI pending. No formula changes or live prices. 13.1 omitted, not validated. Next: both suites on exact head, then verified catalog requirement linkage and manual offer UX. Pages unverified.

### 14.1 second slice — manual offer entry (2026-12-19)

Base `1a074a56b3632a8d992924dd2b97fa7dc1363f32`; both push suites passed (50396825693, 50396825740). Watchdog recovery: add bilingual manual offer fields and reuse existing parser and optimizer; preserve JSON import and reject mixing worlds or external-source lists. Synthetic regression assertions added; CI not yet verified. No formula or paid-service changes. 13.1 remains omitted, not validated. Next: both suites on exact PR head, browser interaction coverage and verified catalog requirements. Pages unverified.

### 14.1 catalog checks and manual entry coverage (2026-12-19)

PR #67 landed at 4efd8c19. Both push suites passed (50457115785, 50457115819), as did its Pages deployment. The separate scheduled patch detector flagged a newer v3.1.0 link. Review it under 14.4 before moving the detector baseline.

The offer planner uses unambiguous catalog names, the stricter of both minimum levels, explicit job groups, slot and stat requirements. Check the active profile first and reject combinations that lose required stats. Custom items and partial records are marked for review and can be filtered out. Branch, gender, equip order, weapon/shield compatibility and live availability remain unverified. A shortcut reaches the planner. JSON editing is optional. Synthetic regressions cover invalid offers, world isolation, known-only filtering and unchanged character data. Local validation passed all 45 commands. Browser results depend on CI because this workspace lacks the Chromium executable. Next, verify both suites on this PR and add a combined AP/SP preview for supported skills. The 13.1 exclusion stands.

### 14.2–14.4 preview, community evidence and patch review (2026-12-19)

PR #68 landed at 90e58ba6. Both push checks (50552654977, 50552655057) and Pages (50552653861) passed. This change adds a reversible AP/SP preview in Progression for the current skill and target. It shows effective damage, 1-cast and cumulative 2-cast probabilities with 2,048 model trials. It validates point bounds and excludes provisional intermediate SP levels. Point availability and the full skill tree are outside the model.

The community comparison uses the already loaded, approved damage reports with HTTPS sources and matching patch tag, world, skill and target. It displays the median, sample and provenance. The optional combat log action prepares a local draft with the average, cast count and a patch tag to review. It clears the old evidence URL and requires explicit submission through existing moderation. Build differences and user-entered tags preclude using these reports as automatic corrections. Tests use synthetic observations with no real submissions.

Reviewed the [December 17 release](https://store.steampowered.com/news/app/216150/view/701036205622428169) and [December 16 client diff](https://ms-classic.com/changelog/v3-1-0-dec-16). The v3.1.0 partial dataset updates Delinquent Rudolph HP, links Lightless Hollow to the PQ monster variants, flags affected maps and the lower Steely drop chance. Unverified timings, spawn counts and drop rates remain unknown. The source detector now watches for versions beyond 3.1.0. Older JSON files remain available. Profile migration preserves custom skill power from 3.0.0. Data catalog dates use UTC days. No change to the damage formula.

All 45 local commands passed. Next, verify both CI suites and Pages, then cover explicit cloud conflicts and backup previews with isolated test doubles. The 13.1 exclusion stands.

### 14.5 explicit sync and restore decisions (2026-12-19)

PR #69 landed at 9c113b7a. Both push suites passed (50553179391, 50553179313), along with Pages (50553177716). Saving an existing, different build now shows the changed fields before any update. The player can leave both versions alone, import a separate local snapshot or replace only the reviewed cloud revision. The write checks the account, row, client key and server timestamp. A stale update or concurrent insert requires a new review. Identical builds skip the write. Pending review data is memory-only and cleared on account changes. A backup preview names the new copies when names collide and keeps the active profile unchanged.

Local validation passed 45 commands including simulated concurrent saves, account changes and duplicate restores. Additional Chromium coverage uses an isolated mock account and local backup. No live account writes are used for testing. No new services, schema or OAuth changes. Next, verify both CI suites, then finalize the 15.0 workspace and run the release checks including Pages. The 13.1 exclusion stands.

### 15.0 Beta player workspace and release gates (2026-12-19)

PR #70 landed at 26c32e49. Both push checks (50553668451, 50553668398) and Pages (50553667887) passed. The existing free database returned to healthy status. A read-only metadata check found row security on builds and reports and an update trigger on builds. Live sign-in and writes were outside this test.

The home screen places the one- or two-cast shortlist beside the target on desktop. Mobile starts with the target search above the list. A session-only filter limits picks to the partial map catalog. Map links select the chosen monster and restore the saved zone inputs for that pair. The optional EXP/h line aggregates completed map sessions for this character across all dates, with their total duration. EXP/cast remains a model estimate. The home screen links to stats, scanning, farming, progression and the equipment budget. Secondary tools remain collapsed. The app, data metadata, report and offline cache identify the 15.0 release.

All 45 local validation commands passed. The HTML and two stylesheets total 826,399 bytes and 236,034 bytes with per-file gzip on the local runtime. CI enforces 850 KiB raw and 240 KiB gzip for these files. This size budget excludes optional OCR downloads and is independent of network latency. Browser checks cover the desktop layout, 320/390 px search visibility, catalog filtering, map navigation, saved profile and the existing regression suite. Verify both checks on the PR head before squash, then both checks and Pages on the resulting main commit and inspect the published page.

The 13.1 real screenshot evaluation remains omitted by user decision. OCR requires manual review. The v3.1.0 catalog remains partial, and game estimates require in-game confirmation. No live market feed, new service, formula change or gameplay automation.
