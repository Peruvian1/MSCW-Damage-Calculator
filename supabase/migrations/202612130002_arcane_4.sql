create table public.arcane_players (
 owner_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
 display_name text not null check(length(btrim(display_name)) between 1 and 60),
 world text not null check(length(btrim(world)) between 1 and 60),
 job text not null check(job in ('il','fp','cleric','assassin','bandit','xbow','fighter','page','spearman','hunter')),
 level integer not null check(level between 1 and 200),
 bio text not null default '' check(length(bio)<=300),
 visibility text not null default 'private' check(visibility in ('private','public')),
 updated_at timestamptz not null default now()
);
create table public.arcane_market (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
 alias text not null check(length(btrim(alias)) between 1 and 60),
 world text not null check(length(btrim(world)) between 1 and 60),
 item text not null check(length(btrim(item)) between 1 and 160),
 side text not null check(side in ('buy','sell')),
 price_mesos bigint not null check(price_mesos between 1 and 1000000000000),
 quantity integer not null check(quantity between 1 and 1000000),
 note text not null default '' check(length(note)<=300),
 status text not null default 'open' check(status in ('open','closed')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.arcane_players enable row level security;
alter table public.arcane_market enable row level security;
revoke all on public.arcane_players,public.arcane_market from public,anon,authenticated;
grant select on public.arcane_players,public.arcane_market to anon,authenticated;
grant insert(display_name,world,job,level,bio,visibility),update(display_name,world,job,level,bio,visibility),delete on public.arcane_players to authenticated;
grant insert(alias,world,item,side,price_mesos,quantity,note),update(status),delete on public.arcane_market to authenticated;
create policy player_public on public.arcane_players for select to anon,authenticated using(visibility='public');
create policy player_owner_read on public.arcane_players for select to authenticated using(owner_id=(select auth.uid()));
create policy player_owner_insert on public.arcane_players for insert to authenticated with check(owner_id=(select auth.uid()));
create policy player_owner_update on public.arcane_players for update to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create policy player_owner_delete on public.arcane_players for delete to authenticated using(owner_id=(select auth.uid()));
create policy market_public on public.arcane_market for select to anon,authenticated using(status='open');
create policy market_owner_read on public.arcane_market for select to authenticated using(owner_id=(select auth.uid()));
create policy market_owner_insert on public.arcane_market for insert to authenticated with check(owner_id=(select auth.uid()) and status='open');
create policy market_owner_update on public.arcane_market for update to authenticated using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create policy market_owner_delete on public.arcane_market for delete to authenticated using(owner_id=(select auth.uid()));
create policy market_moderator_read on public.arcane_market for select to authenticated using((select public.arcane_is_moderator()));
create policy market_moderator_close on public.arcane_market for update to authenticated using((select public.arcane_is_moderator())) with check((select public.arcane_is_moderator()) and status='closed');
create trigger arcane_player_touch before update on public.arcane_players for each row execute function arcane_private.touch_build();
create trigger arcane_market_touch before update on public.arcane_market for each row execute function arcane_private.touch_build();
create index arcane_players_world_idx on public.arcane_players(world,job,level desc) where visibility='public';
create index arcane_market_filter_idx on public.arcane_market(world, item, side, created_at desc) where status='open';
create index arcane_market_owner_idx on public.arcane_market(owner_id,created_at desc);
create index arcane_reports_rank_idx on public.arcane_reports(world,kind,subject,target,value desc) where status='approved';
create view public.arcane_activity with (security_invoker=true) as
select (select count(*) from public.arcane_players where visibility='public') as public_players,
 (select count(*) from public.arcane_builds where visibility='public') as public_builds,
 (select count(*) from public.arcane_market where status='open') as open_listings,
 (select count(*) from public.arcane_reports where status='approved') as approved_reports,
 (select count(*) from public.arcane_reports where status='approved' and created_at>=now()-interval '7 days') as reports_last_7d;
revoke all on public.arcane_activity from public,anon,authenticated;
grant select on public.arcane_activity to anon,authenticated;
