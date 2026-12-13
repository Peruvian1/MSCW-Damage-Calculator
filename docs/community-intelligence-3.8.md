# Community Intelligence 3.8.0 Beta

**Activation status:** frontend and migration are shipped with an empty community-config.json. No live database or Discord login is configured yet. Local calculators remain independent.

## Dedicated backend setup
1. Create/select a dedicated Supabase project for Arcane Lab (do not reuse an unrelated application database). Review plan limits.
2. Run supabase/migrations/202612130001_community.sql once using SQL Editor or CLI migration. PostgreSQL 15+ required for security-invoker views. Then execute supabase/tests/community_catalog_checks.sql.
3. Create a Discord application at https://discord.com/developers/applications. In OAuth2 add the callback URL displayed by Supabase Discord provider (normally https://PROJECT_REF.supabase.co/auth/v1/callback). Enable Discord provider in Supabase Auth and enter the Discord client ID and secret **in Supabase only**.
4. Configure Supabase Auth Site URL and allowed redirect URL: https://peruvian1.github.io/MSCW-Damage-Calculator/
5. Set community-config.json to the dedicated project's HTTPS Supabase URL and public sb_publishable_ key. Never use service_role, sb_secret_, Discord client secret or database password in GitHub Pages. Commit only those public settings after RLS checks.
6. Sign in with Discord. For moderator authorization, the project owner inserts the intended Auth user UUID into arcane_private.moderators via SQL Editor. No role can be assigned from the frontend.
7. Use Community menu to verify actual connectivity. SDK loads from pinned jsDelivr version only when valid public config is available; offline mode remains usable.

## Mandatory two-account live tests before announcing activation
- A saves private build; B and anonymous cannot read it. A makes it public; B can read, but not edit/delete. A may delete own build.
- A submits report; B/anonymous cannot read pending, A can see own. A cannot set status directly or call moderator RPC successfully.
- Authorized moderator B reviews A's submission; status changes once, audit row created, public can read approved report. Moderator cannot review own report. Repeated review fails. Pending/rejected owner withdrawal works.
- Ranking filter matches exact world/subject/target; only approved rows appear. Reputation counts approved reports.
- OAuth sign-in/out and return, reload, two devices and import copy; no silent overwrite. Offline local tools continue working.
- Check Supabase security advisor, test quota/spam controls before inviting a large community. No automatic evidence verification; moderator decisions and aliases are not identity proof.

## Implemented behavior
Private default cloud builds, explicit upload, device-scoped profile key, public gallery, manual cloud-to-local import. Four report types: drops (kills with item / sampled kills), market price, damage per cast, EXP/h. HTTPS evidence link, moderation queue, atomic approval/rejection with private audit. Public approved rows expose pseudonym, evidence link, and Auth UUID; do not submit personal information. Rankings are self-reported approved records (not verified player records), grouped by exact filters, no gear normalization. Reputation is approved report count. Public builds are unmoderated user content. No automatic data merge into canonical calculator.

## Verification
node scripts/test-community.mjs plus existing CI. Local DOM/payload tests only, not actual Supabase or Discord tests. Database migration and catalog assertions are unexecuted until a backend is connected.

References: https://supabase.com/docs/guides/auth/social-sign-in/auth-discord ; https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/guides/auth/redirect-urls .
