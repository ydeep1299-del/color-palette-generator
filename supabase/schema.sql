-- Hue / Palette Studio — Supabase schema
-- Run this once in the Supabase SQL editor for a new project.

-- ============================================================
-- profiles
-- One row per auth user, created automatically on sign up.
-- ============================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by the owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Profiles are editable by the owner"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Profiles are insertable by the owner"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user is created.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- palettes
-- Saved palettes, one row per palette, scoped to the owning user.
-- ============================================================
create table if not exists public.palettes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null default 'Untitled palette',
  colors jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists palettes_user_id_idx on public.palettes (user_id);

alter table public.palettes enable row level security;

create policy "Users can view their own palettes"
  on public.palettes for select
  using (auth.uid() = user_id);

create policy "Users can insert their own palettes"
  on public.palettes for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own palettes"
  on public.palettes for update
  using (auth.uid() = user_id);

create policy "Users can delete their own palettes"
  on public.palettes for delete
  using (auth.uid() = user_id);
