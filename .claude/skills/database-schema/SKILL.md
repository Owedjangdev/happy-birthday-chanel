# Skill : Database Schema (Supabase)

## Tables

### `wishes` (Livre d'or)
```sql
create table wishes (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  relation text not null check (relation in (
    'meilleur_ami', 'ami', 'camarade', 'collegue', 'famille', 'connaissance'
  )),
  message text not null,
  photo_url text,
  created_at timestamptz not null default now()
);
```

### `memories` (Mur de souvenirs)
```sql
create table memories (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  anecdote text not null,
  photo_url text,
  created_at timestamptz not null default now()
);
```

### `contribution_settings` (ligne unique, config cadeau)
```sql
create table contribution_settings (
  id uuid primary key default gen_random_uuid(),
  mtn_number text,
  moov_number text,
  contributions_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);
-- Une seule ligne insérée manuellement à la création du projet.
```

### `site_visits` (compteur de visiteurs)
```sql
create table site_visits (
  id bigint generated always as identity primary key,
  visited_at timestamptz not null default now()
);
```

### Fonction RPC — incrémenter le compteur de visites
```sql
create or replace function increment_visit()
returns bigint
language plpgsql
security definer
as $$
declare
  new_count bigint;
begin
  insert into site_visits default values;
  select count(*) into new_count from site_visits;
  return new_count;
end;
$$;
```
Appelée une fois au chargement de la page d'accueil côté frontend (`supabase.rpc('increment_visit')`).

## Row Level Security (RLS)

Activer RLS sur toutes les tables : `alter table <table> enable row level security;`

### `wishes`
```sql
create policy "public insert wishes" on wishes
  for insert to anon with check (true);

create policy "public read wishes" on wishes
  for select to anon using (true);

create policy "admin delete wishes" on wishes
  for delete to authenticated using (true);
```
(Pas de policy `update` publique — les messages ne sont pas modifiables après envoi, seulement supprimables par l'admin.)

### `memories`
Mêmes policies que `wishes` (insert + select public, delete réservé à `authenticated`).

### `contribution_settings`
```sql
create policy "public read contribution settings" on contribution_settings
  for select to anon using (true);

create policy "admin update contribution settings" on contribution_settings
  for update to authenticated using (true);
```
Pas de policy insert/delete publique ni admin — la ligne unique est créée une fois manuellement.

### `site_visits`
```sql
create policy "public insert visits" on site_visits
  for insert to anon with check (true);

create policy "public read visits" on site_visits
  for select to anon using (true);
```

## Storage

Un bucket public `event-photos` pour :
- photo de Chanel en hero (upload manuel unique)
- photos souvenirs jointes aux vœux et aux souvenirs (upload par les visiteurs)

Policy bucket : upload public autorisé, lecture publique, suppression réservée à `authenticated`.

## Compte admin

Créé manuellement via Supabase Dashboard → Authentication → un seul utilisateur (email de Chanel + mot de passe). Pas d'inscription publique, pas de table `profiles` nécessaire pour le MVP — un seul compte suffit à distinguer admin (`authenticated`) de visiteur (`anon`).