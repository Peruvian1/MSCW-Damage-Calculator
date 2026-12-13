drop policy market_owner_update on public.arcane_market;
create policy market_owner_update on public.arcane_market for update to authenticated using(owner_id=(select auth.uid()) and status='open') with check(owner_id=(select auth.uid()) and status='closed');
drop policy market_moderator_close on public.arcane_market;
create policy market_moderator_close on public.arcane_market for update to authenticated using((select public.arcane_is_moderator()) and status='open') with check((select public.arcane_is_moderator()) and status='closed');
create table arcane_private.market_audit (
 id bigint generated always as identity primary key, listing_id uuid not null,
 actor_id uuid not null, owner_id uuid not null, created_at timestamptz not null default now()
);
alter table arcane_private.market_audit enable row level security;
revoke all on arcane_private.market_audit from public,anon,authenticated;
create function arcane_private.audit_listing_close() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if old.status='open' and new.status='closed' and auth.uid() is not null and auth.uid()<>old.owner_id then
  if not public.arcane_is_moderator() then raise exception 'Not authorized' using errcode='42501'; end if;
  insert into arcane_private.market_audit(listing_id,actor_id,owner_id) values(old.id,auth.uid(),old.owner_id);
 end if;
 return new;
end $$;
revoke all on function arcane_private.audit_listing_close() from public,anon,authenticated;
create trigger arcane_market_audit before update on public.arcane_market for each row execute function arcane_private.audit_listing_close();
