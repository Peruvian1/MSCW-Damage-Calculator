-- Read-only post-migration regression; no fixtures or user data returned.
begin;
set local role anon;
do $$ begin
 perform owner_id from public.arcane_builds limit 1;
 raise exception 'Unexpected owner_id access';
exception when insufficient_privilege then null; end $$;
do $$ begin
 perform client_key from public.arcane_builds limit 1;
 raise exception 'Unexpected client_key access';
exception when insufficient_privilege then null; end $$;
select count(*) from (select id,title,visibility,build,updated_at from public.arcane_builds where visibility='public' order by updated_at desc limit 100) q;
select public_builds from public.arcane_activity;
rollback;
