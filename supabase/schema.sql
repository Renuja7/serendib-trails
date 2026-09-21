-- =====================================================================
-- Serendib Trails - database schema for Supabase (PostgreSQL)
--
-- HOW TO USE
--   Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run.
--   It is safe to run more than once.
--
-- WHAT IT CREATES
--   profiles      one row per user (name + role: TRAVELLER / CONTENT_EDITOR / ADMIN)
--   destinations  the destination guides (same shape as lib/data/destinations.ts)
--   favorites     a user's saved destinations
--   reviews       traveller reviews (one per user per destination)
--   trips         itineraries saved to a user's account
--   + Row Level Security (RLS) policies so people can only touch what they own
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PROFILES
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  role        text not null default 'TRAVELLER'
              check (role in ('TRAVELLER', 'CONTENT_EDITOR', 'ADMIN')),
  created_at  timestamptz not null default now()
);

-- Create a profile automatically whenever someone signs up.
-- Only full_name is read from the sign-up form, so nobody can pick their own role.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Back-fill profiles for users who signed up before this script was run.
insert into public.profiles (id, full_name)
select u.id, coalesce(u.raw_user_meta_data ->> 'full_name', '')
from auth.users u
on conflict (id) do nothing;


-- ---------------------------------------------------------------------
-- 2. ROLE HELPERS (used by the policies below)
--    security definer = they can read `profiles` without triggering RLS again.
-- ---------------------------------------------------------------------
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('ADMIN', 'CONTENT_EDITOR')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'ADMIN'
  );
$$;


-- ---------------------------------------------------------------------
-- 3. DESTINATIONS
--    Column names match DestinationRow in lib/repositories/mappers.ts.
-- ---------------------------------------------------------------------
create table if not exists public.destinations (
  slug          text primary key,
  name          text not null,
  province      text not null,
  tagline       text not null,
  description   text not null,
  categories    text[]  not null default '{}',
  rating        numeric(2, 1) default 4.5,
  price_from    integer default 0,
  best_time     text,
  image_url     text,
  gallery       text[]  not null default '{}',
  gradient      text,
  lat           double precision not null,
  lng           double precision not null,
  things_to_do  jsonb   not null default '[]'::jsonb,
  tips          text[]  not null default '{}',
  nearby        text[]  not null default '{}',
  interests     jsonb   not null default '{}'::jsonb,
  route_order   integer default 99,
  remote        boolean default false,
  updated_at    timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists destinations_touch_updated_at on public.destinations;
create trigger destinations_touch_updated_at
  before update on public.destinations
  for each row execute function public.touch_updated_at();


-- ---------------------------------------------------------------------
-- 4. FAVORITES / REVIEWS / TRIPS
--    destination_slug is plain text (not a foreign key) so favourites and
--    reviews keep working while the site is still using the built-in sample data.
-- ---------------------------------------------------------------------
create table if not exists public.favorites (
  user_id           uuid not null references auth.users (id) on delete cascade,
  destination_slug  text not null,
  created_at        timestamptz not null default now(),
  primary key (user_id, destination_slug)
);

create table if not exists public.reviews (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users (id) on delete cascade,
  destination_slug  text not null,
  author_name       text,
  rating            smallint not null check (rating between 1 and 5),
  comment           text not null check (char_length(comment) between 10 and 1000),
  created_at        timestamptz not null default now(),
  unique (user_id, destination_slug)
);
create index if not exists reviews_destination_idx on public.reviews (destination_slug, created_at desc);

create table if not exists public.trips (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  title       text not null,
  days        integer not null check (days in (3, 5, 7, 14)),
  budget      text not null check (budget in ('budget', 'comfort', 'luxury')),
  travellers  text not null check (travellers in ('solo', 'couple', 'family', 'friends')),
  interests   text[] not null default '{}',
  itinerary   jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists trips_user_idx on public.trips (user_id, created_at desc);


-- ---------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY
-- ---------------------------------------------------------------------
alter table public.profiles     enable row level security;
alter table public.destinations enable row level security;
alter table public.favorites    enable row level security;
alter table public.reviews      enable row level security;
alter table public.trips        enable row level security;

-- profiles: read your own row; update your own name (role is protected below)
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- IMPORTANT: users may only ever change full_name, never their own role.
revoke update on public.profiles from anon, authenticated;
grant  update (full_name) on public.profiles to authenticated;

-- destinations: everyone can read; staff create/edit; only admins delete
drop policy if exists "destinations: public read" on public.destinations;
create policy "destinations: public read" on public.destinations
  for select to anon, authenticated using (true);

drop policy if exists "destinations: staff insert" on public.destinations;
create policy "destinations: staff insert" on public.destinations
  for insert to authenticated with check (public.is_staff());

drop policy if exists "destinations: staff update" on public.destinations;
create policy "destinations: staff update" on public.destinations
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "destinations: admin delete" on public.destinations;
create policy "destinations: admin delete" on public.destinations
  for delete to authenticated using (public.is_admin());

-- favorites: private to the owner
drop policy if exists "favorites: owner all" on public.favorites;
create policy "favorites: owner all" on public.favorites
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- reviews: everyone can read; owners write/edit/delete their own; staff can moderate (delete)
drop policy if exists "reviews: public read" on public.reviews;
create policy "reviews: public read" on public.reviews
  for select to anon, authenticated using (true);

drop policy if exists "reviews: owner insert" on public.reviews;
create policy "reviews: owner insert" on public.reviews
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "reviews: owner update" on public.reviews;
create policy "reviews: owner update" on public.reviews
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "reviews: owner or staff delete" on public.reviews;
create policy "reviews: owner or staff delete" on public.reviews
  for delete to authenticated
  using ((select auth.uid()) = user_id or public.is_staff());

-- trips: private to the owner
drop policy if exists "trips: owner all" on public.trips;
create policy "trips: owner all" on public.trips
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);


-- ---------------------------------------------------------------------
-- 6. MAKE YOURSELF AN ADMIN (run once, after you have registered on the site)
--    Replace the email, then run this line on its own:
--
--    update public.profiles set role = 'ADMIN'
--    where id = (select id from auth.users where email = 'you@example.com');
-- ---------------------------------------------------------------------
