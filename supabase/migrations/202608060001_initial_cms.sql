create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'editor' check (role in ('editor', 'admin', 'super_admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(), name text not null, title text not null,
  bio text not null default '', email text, phone text, photo_url text,
  display_order integer not null default 0, published boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  award text not null, duration text not null, summary text not null default '', description text not null default '',
  entry_requirements text[] not null default '{}', image_url text, featured boolean not null default false,
  published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  excerpt text not null default '', body text not null default '', category text not null default 'Announcement',
  image_url text, published_at timestamptz, published boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  summary text not null default '', description text not null default '', venue text,
  starts_at timestamptz not null, ends_at timestamptz, image_url text, registration_url text,
  published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(), title text not null,
  media_type text not null check (media_type in ('image', 'video')), url text not null,
  thumbnail_url text, alt_text text not null default '', display_order integer not null default 0,
  published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key, value jsonb not null default '{}', updated_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role in ('admin','super_admin')); $$;

alter table public.profiles enable row level security;
alter table public.staff enable row level security;
alter table public.programs enable row level security;
alter table public.news enable row level security;
alter table public.events enable row level security;
alter table public.media enable row level security;
alter table public.site_settings enable row level security;

create policy "own profile or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "public staff" on public.staff for select using (published or public.is_admin());
create policy "public programs" on public.programs for select using (published or public.is_admin());
create policy "public news" on public.news for select using (published or public.is_admin());
create policy "public events" on public.events for select using (published or public.is_admin());
create policy "public media" on public.media for select using (published or public.is_admin());
create policy "public settings" on public.site_settings for select using (true);

create policy "admins manage staff" on public.staff for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage programs" on public.programs for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage news" on public.news for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage events" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage media" on public.media for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

do $$ declare table_name text; begin
  foreach table_name in array array['profiles','staff','programs','news','events','media','site_settings'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name);
  end loop;
end $$;
