-- Supabase setup for candidate registration.
-- Database table: applicants
-- Storage bucket: candidate-photos

create table if not exists public.applicants (
  id text primary key,
  full_name text not null,
  email text not null,
  gender text not null,
  nationality text not null,
  birth_date date,
  age integer not null,
  passport_number text not null,
  photo_url text not null,
  status text not null check (status in ('pending', 'approved', 'rejected')),
  submitted_at date not null,
  notes text,
  phone text,
  created_at timestamptz not null default now()
);

alter table public.applicants drop column if exists otp;

alter table public.applicants enable row level security;

-- The current app uses its own local admin gate, not Supabase Auth.
-- These policies allow the browser client to read, insert, update, and delete records with the anon key.
drop policy if exists "Public can read applicants" on public.applicants;
create policy "Public can read applicants"
  on public.applicants for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can insert applicants" on public.applicants;
create policy "Public can insert applicants"
  on public.applicants for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Public can update applicants" on public.applicants;
create policy "Public can update applicants"
  on public.applicants for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Public can delete applicants" on public.applicants;
create policy "Public can delete applicants"
  on public.applicants for delete
  to anon, authenticated
  using (true);

insert into storage.buckets (id, name, public)
values ('candidate-photos', 'candidate-photos', true)
on conflict (id) do nothing;

drop policy if exists "Public can read candidate photos" on storage.objects;
create policy "Public can read candidate photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'candidate-photos');

drop policy if exists "Public can upload candidate photos" on storage.objects;
create policy "Public can upload candidate photos"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'candidate-photos');

drop policy if exists "Public can update candidate photos" on storage.objects;
create policy "Public can update candidate photos"
  on storage.objects for update
  to anon, authenticated
  using (bucket_id = 'candidate-photos')
  with check (bucket_id = 'candidate-photos');

drop policy if exists "Public can delete candidate photos" on storage.objects;
create policy "Public can delete candidate photos"
  on storage.objects for delete
  to anon, authenticated
  using (bucket_id = 'candidate-photos');
