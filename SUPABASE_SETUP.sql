-- ============================================================================
-- SETUP DATABASE KOMENTAR SUPABASE - AGIL BARATAMA PORTOFOLIO
-- ============================================================================
-- Cara pakai:
-- 1. Buka dashboard Supabase -> pilih project kamu
-- 2. Masuk ke menu "SQL Editor" -> klik "New query"
-- 3. Salin seluruh isi file ini, tempel ke SQL Editor, lalu klik "Run"
-- 4. Setelah itu, tempel Project URL & Anon/Publishable Key ke file config.js
-- ============================================================================

-- 1. Buat tabel portfolio_comments
create table if not exists public.portfolio_comments (
  id uuid default gen_random_uuid() primary key,
  user_name text not null,
  content text not null,
  profile_image text,
  is_pinned boolean default false not null,
  created_at timestamptz default now() not null
);

-- 2. Aktifkan Row Level Security (RLS) & berikan hak akses ke role anon/authenticated
grant usage on schema public to anon, authenticated;
grant select, insert on public.portfolio_comments to anon, authenticated;
alter table public.portfolio_comments enable row level security;

-- 3. Izinkan semua pengunjung membaca komentar (SELECT)
drop policy if exists "Public can read comments" on public.portfolio_comments;
create policy "Public can read comments"
  on public.portfolio_comments
  for select
  to anon, authenticated
  using (true);

-- 4. Izinkan pengunjung mengirim komentar baru (INSERT) dengan is_pinned = false
drop policy if exists "Public can insert comments" on public.portfolio_comments;
create policy "Public can insert comments"
  on public.portfolio_comments
  for insert
  to anon, authenticated
  with check (is_pinned = false);

-- 5. Aktifkan Realtime untuk tabel portfolio_comments (opsional, agar komentar muncul otomatis)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'portfolio_comments'
  ) then
    alter publication supabase_realtime add table public.portfolio_comments;
  end if;
end $$;

-- 6. (Opsional) Buat bucket Storage "profile-images" untuk foto profil komentar
insert into storage.buckets (id, name, public)
values ('profile-images', 'profile-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view profile images" on storage.objects;
create policy "Public can view profile images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'profile-images');

drop policy if exists "Public can upload profile images" on storage.objects;
create policy "Public can upload profile images"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'profile-images');
