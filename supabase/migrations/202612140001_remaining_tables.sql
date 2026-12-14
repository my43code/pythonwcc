-- Tables referenced by admin panel but not yet created in migrations

create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  eyebrow text not null default '',
  heading text not null,
  description text not null default '',
  image_url text,
  button_text text not null default 'Learn more',
  button_url text not null default '/programs',
  button2_text text not null default '',
  button2_url text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (category in ('fees','application','prospectus','policy','general')),
  description text not null default '',
  file_path text,
  file_type text not null default 'pdf',
  file_size integer not null default 0,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  quote text not null,
  photo_url text,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  link_url text not null default '',
  placement text not null default 'homepage' check (placement in ('homepage','sidebar','popup','all')),
  starts_at timestamptz,
  ends_at timestamptz,
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.page_sections (
  id uuid primary key default gen_random_uuid(),
  page_slug text not null,
  section_type text not null check (section_type in ('card','timeline','step','requirement','date','goal','feature','facility','cta')),
  title text not null default '',
  subtitle text not null default '',
  content text not null default '',
  image_url text,
  icon text not null default '',
  link_url text not null default '',
  link_label text not null default '',
  display_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  date_of_birth text not null default '',
  gender text not null check (gender in ('male','female','other')),
  email text not null,
  phone text not null,
  address text not null default '',
  previous_school text not null default '',
  grade12_gpa text not null default '',
  program_applied text not null,
  personal_statement text not null default '',
  guardian_name text not null default '',
  guardian_phone text not null default '',
  documents_url text,
  status text not null default 'pending' check (status in ('pending','reviewing','accepted','rejected')),
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.slides enable row level security;
alter table public.documents enable row level security;
alter table public.testimonials enable row level security;
alter table public.banners enable row level security;
alter table public.page_sections enable row level security;
alter table public.applications enable row level security;

create policy "public slides" on public.slides for select using (published or public.is_admin());
create policy "admins manage slides" on public.slides for all using (public.is_admin()) with check (public.is_admin());

create policy "public documents" on public.documents for select using (published or public.is_admin());
create policy "admins manage documents" on public.documents for all using (public.is_admin()) with check (public.is_admin());

create policy "public testimonials" on public.testimonials for select using (published or public.is_admin());
create policy "admins manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

create policy "public banners" on public.banners for select using (published or public.is_admin());
create policy "admins manage banners" on public.banners for all using (public.is_admin()) with check (public.is_admin());

create policy "public page_sections" on public.page_sections for select using (published or public.is_admin());
create policy "admins manage page_sections" on public.page_sections for all using (public.is_admin()) with check (public.is_admin());

create policy "public submit application" on public.applications for insert with check (
  char_length(full_name) between 2 and 150 and char_length(program_applied) >= 2
);
create policy "admins read applications" on public.applications for select using (public.is_admin());
create policy "admins update applications" on public.applications for update using (public.is_admin()) with check (public.is_admin());
create policy "admins delete applications" on public.applications for delete using (public.is_admin());

-- Triggers
do $$ declare t text; begin
  foreach t in array array['slides','documents','testimonials','banners','page_sections','applications'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- Storage buckets for uploads (idempotent)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documents', 'documents', true, 10485760, array['application/pdf'])
on conflict (id) do nothing;

-- Storage policies: anyone can read public buckets, admins can upload
do $$ begin
  if not exists (select 1 from pg_policies where policyname = 'public read uploads' and tablename = 'objects') then
    create policy "public read uploads" on storage.objects for select using (bucket_id = 'uploads');
  end if;
  if not exists (select 1 from pg_policies where policyname = 'admins upload images' and tablename = 'objects') then
    create policy "admins upload images" on storage.objects for insert with check (bucket_id = 'uploads' and public.is_admin());
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public read documents' and tablename = 'objects') then
    create policy "public read documents" on storage.objects for select using (bucket_id = 'documents');
  end if;
  if not exists (select 1 from pg_policies where policyname = 'admins upload documents' and tablename = 'objects') then
    create policy "admins upload documents" on storage.objects for insert with check (bucket_id = 'documents' and public.is_admin());
  end if;
end $$;
