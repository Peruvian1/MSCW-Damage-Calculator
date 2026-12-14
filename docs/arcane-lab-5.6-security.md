# Arcane Lab 5.6 — Security audit

## Scope
Read-only inspection of the connected production project's catalogs, policies, grants, moderation RPC definitions and security advisors. Static review of ten key repository files and tree names; heuristic scan, not complete secret history. No actual user rows, credentials or identifiers copied into this report. No live database writes, schema changes or OAuth changes.

## Verified production configuration
Seven application tables have RLS enabled. Three private administrative tables deny direct reads and private schema usage to anon/authenticated. Four public tables deny anon insert/update/delete; public reads are filtered by visibility/status; build and player owner write policies use auth.uid() and update checks. Moderator RPCs deny anon execution; report review checks authenticated moderator status, rejects self-review and audits decisions, with empty search_path. Reputation view is security_invoker. Security advisor reports three informational RLS-without-policy notices on private tables (intentional deny-by-default), two authenticated SECURITY DEFINER warnings (intentional RPCs with authorization checks), and disabled leaked-password protection. See https://supabase.com/docs/guides/auth/password-security for guidance. These checks are not end-to-end multi-account tests.

## Findings and changes
- Existing service worker cached navigations with query strings, including potential OAuth callback URLs. New version only intercepts query-free allowlisted static assets and expires prior version caches on activation. No evidence of token disclosure was established.
- Shared-build parser now checks own class/skill keys, rejects malformed/oversized payloads and retains normal valid imports.
- Public rows can expose owner UUID and build client_key through direct API access even if the UI omits them. Updated public-build notice. A future compatible column-grant/API redesign is recommended to minimize exposed identifiers; not changed in this release. UUID is not an auth token. Avoid personal information in titles.
- No heuristic literal secret candidates found in ten inspected files; no .env file in current tree. Public project URL/publishable key are intended client configuration. Full history, branches, deployed function settings and actual OAuth account isolation not certified.

## Verification
Regression checks cover malformed and oversized builds, valid imports, and service worker interception. Preserve Discord login and public access; no market feed or paid service introduced.
