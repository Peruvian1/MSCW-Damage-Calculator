-- Applied to the live project by migration arcane_build_anonymous_privacy.
-- Restrict anonymous build reads to the columns used by the public UI.
revoke select on table public.arcane_builds from anon;
revoke select (owner_id, client_key) on table public.arcane_builds from anon;
grant select (id,title,visibility,build,updated_at) on table public.arcane_builds to anon;
do $$
begin
 if has_column_privilege('anon','public.arcane_builds','owner_id','SELECT')
 or has_column_privilege('anon','public.arcane_builds','client_key','SELECT')
 or not has_column_privilege('anon','public.arcane_builds','build','SELECT')
 or not has_column_privilege('authenticated','public.arcane_builds','client_key','SELECT')
 then raise exception 'Privacy grant verification failed'; end if;
end $$;
