create table if not exists public.visitor_notes (
  id uuid primary key default gen_random_uuid(),
  message text,
  author varchar(40) not null default 'a visitor',
  color smallint not null default 0 check (color between 0 and 2),
  image_path text check (image_path is null or image_path ~* '^[0-9a-f-]{36}\.png$'),
  created_at timestamptz not null default now(),
  constraint visitor_notes_content check (
    (
      message is not null
      and char_length(btrim(message)) between 1 and 240
      and image_path is null
    )
    or (message is null and image_path is not null)
  ),
  constraint visitor_notes_author check (char_length(btrim(author)) between 1 and 40)
);

alter table public.visitor_notes enable row level security;
grant select, insert on public.visitor_notes to anon, authenticated;
grant delete on public.visitor_notes to authenticated;

drop policy if exists "Anyone can read visitor notes" on public.visitor_notes;
create policy "Anyone can read visitor notes"
  on public.visitor_notes for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add visitor notes" on public.visitor_notes;
create policy "Anyone can add visitor notes"
  on public.visitor_notes for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Only the site owner can delete visitor notes" on public.visitor_notes;
create policy "Only the site owner can delete visitor notes"
  on public.visitor_notes for delete
  to authenticated
  using (lower(auth.jwt() ->> 'email') = lower('owner@example.com'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('visitor-doodles', 'visitor-doodles', true, 204800, array['image/png'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

grant select, insert on storage.objects to anon, authenticated;
grant delete on storage.objects to authenticated;

drop policy if exists "Anyone can read visitor doodles" on storage.objects;
create policy "Anyone can read visitor doodles"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'visitor-doodles');

drop policy if exists "Anyone can upload visitor doodles" on storage.objects;
create policy "Anyone can upload visitor doodles"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'visitor-doodles'
    and lower(name) ~ '^[0-9a-f-]{36}\.png$'
  );

drop policy if exists "Only the site owner can delete visitor doodles" on storage.objects;
create policy "Only the site owner can delete visitor doodles"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'visitor-doodles'
    and lower(auth.jwt() ->> 'email') = lower('owner@example.com')
  );

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'visitor_notes'
  ) then
    alter publication supabase_realtime add table public.visitor_notes;
  end if;
end
$$;
