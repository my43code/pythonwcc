alter table public.staff add column if not exists position text not null default '';
alter table public.staff add column if not exists linkedin_url text;
