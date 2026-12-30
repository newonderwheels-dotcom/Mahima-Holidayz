-- ============================================================
-- MAHIMA HOLIDAYZ — Supabase Postgres Schema & Storage Policies
-- Run this SQL inside Supabase SQL Editor to enable live DB.
-- ============================================================

-- Extensions
create extension if not exists "pgcrypto";

-- 1. Packages table
create table if not exists public.packages (
  id text primary key,
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  category text not null check (category in ('domestic', 'international')),
  tags text[] not null default '{}',
  duration text not null,
  price numeric,
  price_label text not null default '',
  short_description text not null default '',
  banner_image text not null,
  poster_image text,
  poster_note text,
  gallery_images text[] not null default '{}',
  destinations text[] not null default '{}',
  highlights text[] not null default '{}',
  itinerary jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  hotel_details text[] not null default '{}',
  meal_details text not null default '',
  departure_dates text[] not null default '{}',
  child_policy text not null default '',
  booking_conditions text[] not null default '{}',
  important_info text[] not null default '{}',
  featured boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 2. Homepage Hero Banners table
create table if not exists public.banners (
  id text primary key,
  title text not null,
  subtitle text not null default '',
  location_label text not null default '',
  image_url text not null,
  sort_order integer not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Photo Gallery table
create table if not exists public.gallery_items (
  id text primary key,
  title text not null,
  category text not null check (category in (
    'international',
    'india',
    'mountains',
    'beaches',
    'hotels',
    'family',
    'group',
    'posters'
  )),
  location text not null default '',
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Customer Enquiries table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  package_name text not null default '',
  travel_date text not null default '',
  travelers text not null default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.packages enable row level security;
alter table public.banners enable row level security;
alter table public.gallery_items enable row level security;
alter table public.enquiries enable row level security;

-- Public read policies for catalog data
drop policy if exists "Public can read packages" on public.packages;
create policy "Public can read packages" on public.packages
  for select using (true);

drop policy if exists "Public can read active banners" on public.banners;
create policy "Public can read active banners" on public.banners
  for select using (active = true);

drop policy if exists "Public can read gallery items" on public.gallery_items;
create policy "Public can read gallery items" on public.gallery_items
  for select using (true);

-- Public can submit enquiries (insert only)
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries" on public.enquiries
  for insert with check (true);

-- Authenticated admin policies (use service_role on server API routes,
-- or restrict via Supabase Auth admin claim/email as needed)
drop policy if exists "Authenticated manage packages" on public.packages;
create policy "Authenticated manage packages" on public.packages
  for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage banners" on public.banners;
create policy "Authenticated manage banners" on public.banners
  for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage gallery" on public.gallery_items;
create policy "Authenticated manage gallery" on public.gallery_items
  for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated read/update enquiries" on public.enquiries;
create policy "Authenticated read/update enquiries" on public.enquiries
  for select to authenticated using (true);

drop policy if exists "Authenticated update enquiries" on public.enquiries;
create policy "Authenticated update enquiries" on public.enquiries
  for update to authenticated using (true) with check (true);

-- Storage bucket for posters, package photos, banners & gallery
insert into storage.buckets (id, name, public)
values ('mahima-media', 'mahima-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read mahima-media" on storage.objects;
create policy "Public read mahima-media" on storage.objects
  for select using (bucket_id = 'mahima-media');

drop policy if exists "Authenticated upload mahima-media" on storage.objects;
create policy "Authenticated upload mahima-media" on storage.objects
  for insert to authenticated with check (bucket_id = 'mahima-media');

drop policy if exists "Authenticated delete mahima-media" on storage.objects;
create policy "Authenticated delete mahima-media" on storage.objects
  for delete to authenticated using (bucket_id = 'mahima-media');
