# Arcane Lab 4.0.0 Beta

New default dashboard (up to eight local shortcuts, compact navigation), player directory, market bulletin board in in-game mesos, approved price observations, live public counts, moderator center, rank date/minimum sample filters. 39 sections. Existing 3.8 auth, local calculators, profiles and reports are retained.

The SQL migrations `202612130002_arcane_4.sql` and `202612130003_market_moderation.sql` have been applied to the dedicated Arcane Lab project. `supabase/tests/arcane4_roles.sql` runs a rollback-only cross-account test. Private profiles remain private by default. Market listings are explicitly public, can be closed by the owner or moderator, and cannot reopen. Moderator closures are recorded in a private audit table. No payments, real-money trading, automated trades or escrow. Listings are asking prices; approved price observations are not confirmed sales. No certified ranking.

## Discord commands (prepared, not activated)
- `/arcane help`, `/arcane stats`, `/arcane price world item`.
- Source: `supabase/functions/arcane-discord/index.ts`. It uses Ed25519 request verification with a five-minute freshness bound, rejects missing/bad signatures, and uses only the anonymous public REST role. No service-role key, no writes, no private profiles.
- In Discord Developer Portal, copy the application's **Public Key** (not client secret). Configure `DISCORD_PUBLIC_KEY` in Supabase Edge Function secrets. Verify that `SUPABASE_URL` and `SUPABASE_ANON_KEY` are available; do not use a service-role key.
- Deploy function with JWT gateway verification disabled only for this Discord-signed endpoint, per Supabase docs. Set Discord Interactions Endpoint URL to the deployed function URL. Discord PING must succeed; invalid signatures must return 401. Do not enable endpoint until verified.
- Install the application into the intended Discord server with applications.commands permission. Register commands using Node 20+ `node scripts/register-discord.mjs` with local environment variables DISCORD_BOT_TOKEN, DISCORD_APPLICATION_ID, DISCORD_GUILD_ID. Keep the token outside GitHub and chat. This registers one command, does not bulk-delete existing commands. Test in a private test guild first.
- Source only: deployment, Discord registration, live request verification and quota testing remain pending.
- https://supabase.com/docs/guides/functions/auth and https://discord.com/developers/docs/interactions/receiving-and-responding

Run `node scripts/test-arcane4.mjs` and prior suites. Actual browser visual/interaction validation still required. Database advisor warnings for the intentional restricted moderator functions and private tables are not hidden. Monitor quota and abuse before wider public rollout.
