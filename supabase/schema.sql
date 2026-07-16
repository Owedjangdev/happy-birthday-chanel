-- ============================================================================
--  Happy Birthday Chanel — Schéma Supabase complet
--  À coller dans : Supabase Dashboard → SQL Editor → Run
--  Idempotent : peut être ré-exécuté sans erreur.
-- ============================================================================

-- ------------------------------------------------------------------
-- 1. TABLES
-- ------------------------------------------------------------------

-- Livre d'or
create table if not exists wishes (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  relation text not null check (relation in (
    'meilleur_ami', 'ami', 'camarade', 'collegue', 'famille', 'connaissance'
  )),
  message text not null,
  photo_url text,
  created_at timestamptz not null default now()
);

-- Mur de souvenirs
create table if not exists memories (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  anecdote text not null,
  photo_url text,
  created_at timestamptz not null default now()
);

-- Config cadeau (une seule ligne)
create table if not exists contribution_settings (
  id uuid primary key default gen_random_uuid(),
  mtn_number text,
  moov_number text,
  contributions_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Compteur de visiteurs
create table if not exists site_visits (
  id bigint generated always as identity primary key,
  visited_at timestamptz not null default now()
);

-- ------------------------------------------------------------------
-- 2. FONCTION RPC — incrémenter le compteur de visites
-- ------------------------------------------------------------------
create or replace function increment_visit()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count bigint;
begin
  insert into site_visits default values;
  select count(*) into new_count from site_visits;
  return new_count;
end;
$$;

-- ------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY
-- ------------------------------------------------------------------
alter table wishes                enable row level security;
alter table memories              enable row level security;
alter table contribution_settings enable row level security;
alter table site_visits           enable row level security;

-- --- wishes -------------------------------------------------------
drop policy if exists "public insert wishes" on wishes;
create policy "public insert wishes" on wishes
  for insert to anon, authenticated with check (true);

drop policy if exists "public read wishes" on wishes;
create policy "public read wishes" on wishes
  for select to anon, authenticated using (true);

drop policy if exists "admin delete wishes" on wishes;
create policy "admin delete wishes" on wishes
  for delete to authenticated using (true);

-- --- memories -----------------------------------------------------
drop policy if exists "public insert memories" on memories;
create policy "public insert memories" on memories
  for insert to anon, authenticated with check (true);

drop policy if exists "public read memories" on memories;
create policy "public read memories" on memories
  for select to anon, authenticated using (true);

drop policy if exists "admin delete memories" on memories;
create policy "admin delete memories" on memories
  for delete to authenticated using (true);

-- --- contribution_settings ---------------------------------------
drop policy if exists "public read contribution settings" on contribution_settings;
create policy "public read contribution settings" on contribution_settings
  for select to anon, authenticated using (true);

drop policy if exists "admin update contribution settings" on contribution_settings;
create policy "admin update contribution settings" on contribution_settings
  for update to authenticated using (true) with check (true);

-- --- site_visits --------------------------------------------------
drop policy if exists "public insert visits" on site_visits;
create policy "public insert visits" on site_visits
  for insert to anon, authenticated with check (true);

drop policy if exists "public read visits" on site_visits;
create policy "public read visits" on site_visits
  for select to anon, authenticated using (true);

-- ------------------------------------------------------------------
-- 4. LIGNE UNIQUE DE CONFIG CADEAU (créée une seule fois)
-- ------------------------------------------------------------------
insert into contribution_settings (mtn_number, moov_number, contributions_enabled)
select null, null, true
where not exists (select 1 from contribution_settings);

-- ------------------------------------------------------------------
-- 5. STORAGE — bucket public "event-photos"
-- ------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('event-photos', 'event-photos', true)
on conflict (id) do update set public = true;

-- Upload public (vœux + souvenirs), lecture publique, suppression réservée admin
drop policy if exists "public upload event-photos" on storage.objects;
create policy "public upload event-photos" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'event-photos');

drop policy if exists "public read event-photos" on storage.objects;
create policy "public read event-photos" on storage.objects
  for select to anon, authenticated using (bucket_id = 'event-photos');

drop policy if exists "admin delete event-photos" on storage.objects;
create policy "admin delete event-photos" on storage.objects
  for delete to authenticated using (bucket_id = 'event-photos');

-- ============================================================================
--  FIN — vérifier ensuite : select * from contribution_settings;  (1 ligne)
-- ============================================================================
