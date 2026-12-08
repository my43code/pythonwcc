alter table public.programs
  add column fees text not null default '',
  add column requirements_file text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('program-requirements', 'program-requirements', false, 5242880, array['application/pdf']);
