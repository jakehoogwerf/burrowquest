/*
  Burrow Quest settings
  =====================
  Paste your two Supabase values between the quote marks below, then upload this
  file to GitHub next to index.html. Leave them as they are to play on one device only.

  Where to find them: Supabase → Project Settings → API (or "Data API")
    • Project URL        → looks like https://abcdefgh.supabase.co
    • anon / public key  → a long code starting with eyJ...
  The anon key is meant to be public, so it's safe for it to be in this file.
*/
window.BURROW_CONFIG = {
  supabaseUrl: 'https://awxmgiindzlwtgoxtxdt.supabase.co',
  supabaseAnonKey: 'sb_publishable_9YTsc1bf-_IZKj-KdmQVfg_uOhr997p',
};

/*
  ONE-TIME DATABASE SETUP
  -----------------------
  In Supabase, open SQL Editor → New query, paste everything between the lines, and press Run.

  ----------------------------------------------------------------
create table if not exists public.rooms (
  code        text primary key check (code ~ '^[A-Z0-9]{4}$'),
  state       jsonb not null,
  version     integer not null default 1,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.rooms enable row level security;

drop policy if exists "rooms read" on public.rooms;
drop policy if exists "rooms create" on public.rooms;
drop policy if exists "rooms update" on public.rooms;
create policy "rooms read"   on public.rooms for select to anon, authenticated using (true);
create policy "rooms create" on public.rooms for insert to anon, authenticated with check (true);
create policy "rooms update" on public.rooms for update to anon, authenticated using (true) with check (true);

alter publication supabase_realtime add table public.rooms;
  ----------------------------------------------------------------

  Optional tidy-up so old rooms don't pile up: turn on the pg_cron extension
  (Database → Extensions), then run this once:

  select cron.schedule('burrow-quest-cleanup', '0 2 * * *',
    $$delete from public.rooms where updated_at < now() - interval '2 days'$$);
*/
