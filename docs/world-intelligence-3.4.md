# Arcane Lab 3.4.0 Beta — World Intelligence

- World: 14 map references, 20 reported drop associations. No official rate claims. The data includes source links and uncertainty labels. TOP/MID/BOT are schematic; enter measured points, respawn seconds and players. Single target, same Farming assumptions.
- Drop Finder: local personal observations use kills with item / total kills; no automatic inference of server rates.
- Inventory: per-profile, per-slot/stat net changes; compare damage and copy explicitly to Gear Lab. Budget search considers up to 12 proposed slot groups, not the full catalog.
- Scrolls: exact independent Bernoulli convolution for mixed 10%, 60%, 100% rolls; no destruction or resale.
- Party/Boss: up to four profiles; continuous expected DPS, contribution and optional extra phase. No server loot or party EXP claims.
- Records: manual session and price history, CSV exports, EXP and MP planners.
- Build tools: URL-fragment and JSON export/import into a new local profile, measured skill timings. No automatic capture or upload.
- Navigation: four groups. PWA manifest and network-first service worker, offline fallback; browser install behavior still requires testing.
- Source detector: manual review only, looks for newer semantic versions on the linked client changelog. No automated data replacement.

## Verification

node scripts/build-data.mjs --check
node scripts/build-world.mjs --check
node scripts/test-patch.mjs
node scripts/test-intelligence.mjs
node scripts/test-world.mjs
node scripts/test-world-tools.mjs
node scripts/check-patch-source.mjs --test

Live source check (requires network): node scripts/check-patch-source.mjs

## Limitations

No complete catalog, authoritative server drop rates, actual map geometry, verified respawn timers, all-class implementation, real-time market feed, shared community backend or validated game combat formulas. All records stay local; no accounts or paid services.
