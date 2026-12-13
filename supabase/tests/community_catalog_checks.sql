-- Execute AFTER migration in dedicated Supabase SQL editor. Read-only catalog assertions.
do $$
begin
 if not (select relrowsecurity from pg_class where oid='public.arcane_builds'::regclass) then raise exception 'Build RLS disabled'; end if;
 if not (select relrowsecurity from pg_class where oid='public.arcane_reports'::regclass) then raise exception 'Report RLS disabled'; end if;
 if has_column_privilege('authenticated','public.arcane_reports','status','INSERT') or has_column_privilege('authenticated','public.arcane_reports','status','UPDATE') then raise exception 'User can set moderation status'; end if;
 if has_column_privilege('authenticated','public.arcane_builds','owner_id','UPDATE') then raise exception 'User can transfer ownership'; end if;
 if has_schema_privilege('authenticated','arcane_private','USAGE') or has_schema_privilege('anon','arcane_private','USAGE') then raise exception 'Private schema exposed'; end if;
 if has_function_privilege('anon','public.arcane_review_report(uuid,text,text)','EXECUTE') then raise exception 'Anonymous moderation allowed'; end if;
 if not has_function_privilege('authenticated','public.arcane_review_report(uuid,text,text)','EXECUTE') then raise exception 'Moderation RPC grant missing'; end if;
end $$;
-- Catalog assertions alone do not prove cross-account isolation. Run two-user tests in setup guide.
