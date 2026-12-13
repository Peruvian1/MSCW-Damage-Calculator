begin;
insert into auth.users(id,email) values ('e0aab110-0000-4000-8000-000000000003','arcane4-a@example.invalid'),('e0aab110-0000-4000-8000-000000000004','arcane4-b@example.invalid'),('e0aab110-0000-4000-8000-000000000005','arcane4-m@example.invalid');
insert into arcane_private.moderators(user_id) values ('e0aab110-0000-4000-8000-000000000005');
set local role authenticated;
select set_config('request.jwt.claim.sub','e0aab110-0000-4000-8000-000000000003',true);
select set_config('request.jwt.claims','{"sub":"e0aab110-0000-4000-8000-000000000003","role":"authenticated"}',true);
insert into public.arcane_players(display_name,world,job,level) values ('test4','test4','il',60);
insert into public.arcane_market(alias,world,item,side,price_mesos,quantity) values ('test4','test4','Steely','sell',10000,1);
do $$ begin
 if not exists(select 1 from public.arcane_players where display_name='test4' and visibility='private') then raise exception 'private default'; end if;
 if not exists(select 1 from public.arcane_market where alias='test4' and status='open') then raise exception 'listing insert'; end if;
end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$ begin
 if exists(select 1 from public.arcane_players where display_name='test4') then raise exception 'private leak';end if;
 if not exists(select 1 from public.arcane_market where alias='test4') then raise exception 'public market missing';end if;
 if not exists(select 1 from public.arcane_activity where open_listings>=1) then raise exception 'activity missing';end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','e0aab110-0000-4000-8000-000000000004',true);
select set_config('request.jwt.claims','{"sub":"e0aab110-0000-4000-8000-000000000004","role":"authenticated"}',true);
do $$ begin
 if exists(select 1 from public.arcane_players where display_name='test4') then raise exception 'cross account leak';end if;
 update public.arcane_market set status='closed' where alias='test4';
 if found then raise exception 'unauthorized close';end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','e0aab110-0000-4000-8000-000000000005',true);
select set_config('request.jwt.claims','{"sub":"e0aab110-0000-4000-8000-000000000005","role":"authenticated"}',true);
do $$ begin
 update public.arcane_market set status='closed' where alias='test4';
 if not found then raise exception 'moderator close failed';end if;
end $$;
reset role;
do $$ begin
 if (select count(*) from arcane_private.market_audit a join public.arcane_market m on m.id=a.listing_id where m.alias='test4')<>1 then raise exception 'missing market audit';end if;
end $$;
set local role authenticated;
select set_config('request.jwt.claim.sub','e0aab110-0000-4000-8000-000000000003',true);
select set_config('request.jwt.claims','{"sub":"e0aab110-0000-4000-8000-000000000003","role":"authenticated"}',true);
do $$ begin
 update public.arcane_market set status='open' where alias='test4';if found then raise exception 'reopened closed listing';end if;
 update public.arcane_players set visibility='public' where display_name='test4';if not found then raise exception 'publish own profile';end if;
end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$ begin
 if exists(select 1 from public.arcane_market where alias='test4') then raise exception 'closed listing leak';end if;
 if not exists(select 1 from public.arcane_players where display_name='test4') then raise exception 'public profile missing';end if;
end $$;
reset role;
rollback;