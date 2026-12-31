-- What is in the Bare Acre Supabase project: up to ten saved games for each player.
create table public.saves (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slot smallint not null default 1 constraint saves_ten_games check (slot between 1 and 10),
  data jsonb not null,
  rev bigint not null default 1 check (rev > 0),   -- goes up with every save, so an old copy is noticed
  updated_at timestamptz not null default now(),
  primary key (user_id, slot),
  constraint saves_data_is_a_game check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 3000000)
);
alter table public.saves enable row level security;
alter table public.saves force row level security;
revoke all on public.saves from anon, authenticated;
grant select, insert, update, delete on public.saves to authenticated;
create policy "Players read their own save" on public.saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players add their own save" on public.saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Players change their own save" on public.saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Players delete their own save" on public.saves for delete to authenticated using ((select auth.uid()) = user_id);
create function public.saves_touch() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at := now(); return new; end $$;
revoke all on function public.saves_touch() from public, anon, authenticated;
create trigger saves_touch before insert or update on public.saves for each row execute function public.saves_touch();
