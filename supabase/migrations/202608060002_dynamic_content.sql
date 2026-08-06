create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  eyebrow text not null default '',
  summary text not null default '',
  body text not null default '',
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.pages enable row level security;
alter table public.contact_submissions enable row level security;

create policy "public pages" on public.pages for select using (published or public.is_admin());
create policy "admins manage pages" on public.pages for all using (public.is_admin()) with check (public.is_admin());
create policy "public sends enquiries" on public.contact_submissions for insert with check (
  char_length(name) between 2 and 120 and char_length(message) between 10 and 5000
);
create policy "admins read enquiries" on public.contact_submissions for select using (public.is_admin());
create policy "admins update enquiries" on public.contact_submissions for update using (public.is_admin()) with check (public.is_admin());
create policy "admins delete enquiries" on public.contact_submissions for delete using (public.is_admin());

drop trigger if exists set_updated_at on public.pages;
create trigger set_updated_at before update on public.pages for each row execute function public.set_updated_at();
drop trigger if exists set_updated_at on public.contact_submissions;
create trigger set_updated_at before update on public.contact_submissions for each row execute function public.set_updated_at();

insert into public.pages (title, slug, eyebrow, summary, body) values
('About Waigani Christian College', 'overview', 'About WCC', 'Faith, learning and service.', 'Waigani Christian College provides Christ-centred tertiary education that equips students to thrive spiritually, academically and professionally.'),
('Vision & Mission', 'vision-mission', 'Our purpose', 'Transformative education with a clear purpose.', 'We aim to develop Christ-centred transformational leaders who value unity in diversity and pursue academic excellence. Our mission is to provide transformative tertiary education that equips students spiritually, academically and professionally.'),
('Our History', 'history', 'Our story', 'From humble beginnings to a growing tertiary institution.', 'WCC began with a commitment to give young people another opportunity through disciplined, faith-based education. That commitment continues as the College expands tertiary pathways for Papua New Guinea.'),
('Director''s Message', 'director-message', 'From the Director', 'Education can transform families, communities and the nation.', 'Our leadership remains committed to creating accessible pathways and helping students discover the future God has prepared for them. Waigani Christian College continues to build on more than three decades of faith, service and educational opportunity.'),
('Admissions', 'admissions', 'Join WCC', 'Applications are open for the 2026 academic year.', 'Past and present Grade 12 students can apply for diploma and bachelor pathways offered through the PCU partnership. Review the eligibility checklist and prepare all supporting documents before applying.'),
('E-Learning', 'e-learning', 'Connected learning', 'Access learning wherever your studies take you.', 'WCC students can connect with digital learning resources and internationally supported course delivery through the Philippine Christian University learning environment.'),
('Campus Facilities', 'facilities', 'Campus life', 'Spaces designed for learning, connection and growth.', 'WCC provides classrooms, conference facilities and practical learning environments in Port Moresby.'),
('Alumni', 'alumni', 'WCC community', 'Your connection to WCC continues after graduation.', 'Our alumni community celebrates graduates, strengthens professional relationships and encourages service across Papua New Guinea.')
on conflict (slug) do nothing;

insert into public.site_settings (key, value) values
('integrations', '{"google_calendar_id":"info@wcc.ac.pg","google_map_query":"Waigani Christian College, Port Moresby, Papua New Guinea"}')
on conflict (key) do nothing;
