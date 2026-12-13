begin;
create schema if not exists arcane_private;
revoke all on schema arcane_private from public, anon, authenticated;
create table arcane_private.moderators (
 user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.arcane_builds (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 client_key text not null check (length(client_key) between 1 and 120),
 title text not null check (length(btrim(title)) between 1 and 100),
 visibility text not null default 'private' check (visibility in ('private','public')),
 build jsonb not null check (jsonb_typeof(build)='object' and coalesce(build->>'format'='arcane-build-1',false) and coalesce(jsonb_typeof(build->'profile')='object',false) and octet_length(build::text)<=16000),
 updated_at timestamptz not null default now(),
 unique(owner_id,client_key)
);
create table public.arcane_reports (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 alias text not null check (length(btrim(alias)) between 1 and 60),
 kind text not null check (kind in ('drop','price','damage','farming')),
 world text not null check (length(btrim(world)) between 1 and 60),
 subject text not null check (length(btrim(subject)) between 1 and 160),
 target text not null default '' check (length(target)<=120),
 value numeric not null check (value>=0 and value<=1000000000000),
 sample_size integer not null default 1 check (sample_size between 1 and 1000000),
 evidence text not null check (length(evidence)<=1000 and evidence ~ '^https://[^[:space:]]+$'),
 note text not null default '' check(length(note)<=500),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 review_note text not null default '' check(length(review_note)<=500),
 created_at timestamptz not null default now(),
 reviewed_at timestamptz,
 check ((kind='drop' and length(btrim(target))>0 and value=trunc(value) and value<=sample_size)
    or (kind='price' and value>0 and sample_size=1)
    or (kind in ('damage','farming') and length(btrim(target))>0 and value>0))
);
create table arcane_private.review_audit (
 id bigint generated always as identity primary key,
 report_id uuid not null, moderator_id uuid not null,
 decision text not null check(decision in ('approved','rejected')),
 reason text not null, created_at timestamptz not null default now()
);
create index arcane_builds_public_idx on public.arcane_builds(updated_at desc) where visibility='public';
create index arcane_reports_feed_idx on public.arcane_reports(kind,world,status,created_at desc);
create index arcane_reports_owner_idx on public.arcane_reports(owner_id,created_at desc);
alter table public.arcane_builds enable row level security;
alter table public.arcane_reports enable row level security;
alter table arcane_private.moderators enable row level security;
alter table arcane_private.review_audit enable row level security;
revoke all on public.arcane_builds,public.arcane_reports from public,anon,authenticated;
grant select on public.arcane_builds,public.arcane_reports to anon,authenticated;
grant insert(owner_id,client_key,title,visibility,build) on public.arcane_builds to authenticated;
grant update(title,visibility,build) on public.arcane_builds to authenticated;
grant delete on public.arcane_builds to authenticated;
grant insert(alias,kind,world,subject,target,value,sample_size,evidence,note) on public.arcane_reports to authenticated;
grant delete on public.arcane_reports to authenticated;
create function public.arcane_is_moderator() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from arcane_private.moderators where user_id=(select auth.uid()));
$$;
revoke all on function public.arcane_is_moderator() from public,anon,authenticated;
grant execute on function public.arcane_is_moderator() to authenticated;
create policy arcane_build_public on public.arcane_builds for select to anon,authenticated using(visibility='public');
create policy arcane_build_own_read on public.arcane_builds for select to authenticated using(owner_id=(select auth.uid()));
create policy arcane_build_own_insert on public.arcane_builds for insert to authenticated with check(owner_id=(select auth.uid()));
create policy arcane_build_own_update on public.arcane_builds for update to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create policy arcane_build_own_delete on public.arcane_builds for delete to authenticated using(owner_id=(select auth.uid()));
create policy arcane_report_public on public.arcane_reports for select to anon,authenticated using(status='approved');
create policy arcane_report_own on public.arcane_reports for select to authenticated using(owner_id=(select auth.uid()));
create policy arcane_report_mod_read on public.arcane_reports for select to authenticated using((select public.arcane_is_moderator()));
create policy arcane_report_insert on public.arcane_reports for insert to authenticated with check(owner_id=(select auth.uid()) and status='pending' and reviewed_at is null and review_note='');
create policy arcane_report_own_delete on public.arcane_reports for delete to authenticated using(owner_id=(select auth.uid()) and status<>'approved');
create function arcane_private.touch_build() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now();return new;end; $$;
revoke all on function arcane_private.touch_build() from public,anon,authenticated;
create trigger arcane_build_touch before update on public.arcane_builds for each row execute function arcane_private.touch_build();
create function public.arcane_review_report(p_id uuid,p_decision text,p_reason text) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.arcane_is_moderator() then raise exception 'Not authorized' using errcode='42501'; end if;
 if p_decision is null or p_decision not in ('approved','rejected') or p_reason is null or length(btrim(p_reason)) not between 1 and 500 then raise exception 'Invalid review'; end if;
 update public.arcane_reports set status=p_decision,review_note=btrim(p_reason),reviewed_at=now()
 where id=p_id and status='pending' and owner_id<>auth.uid();
 if not found then raise exception 'Report missing, already reviewed, or self-review prohibited'; end if;
 insert into arcane_private.review_audit(report_id,moderator_id,decision,reason) values(p_id,auth.uid(),p_decision,btrim(p_reason));
end; $$;
revoke all on function public.arcane_review_report(uuid,text,text) from public,anon,authenticated;
grant execute on function public.arcane_review_report(uuid,text,text) to authenticated;
create view public.arcane_reputation with (security_invoker=true) as
 select owner_id,count(*)::integer as approved_count from public.arcane_reports where status='approved' group by owner_id;
revoke all on public.arcane_reputation from public,anon,authenticated;
grant select on public.arcane_reputation to anon,authenticated;
commit;
