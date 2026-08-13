-- Centre Santé — schéma initial
-- Appliquer sur le projet Supabase dédié

create extension if not exists "pgcrypto";

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  name text not null,
  address text not null,
  city text not null,
  phone text,
  email text,
  description text not null default '',
  focus text not null default '',
  maps_embed_url text,
  maps_link text,
  opening_hours text,
  booking_url text,
  display_order int not null default 0
);

create table if not exists public.practitioners (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  title text not null,
  specialties text[] not null default '{}',
  phone text,
  email text,
  photo_path text,
  location_id uuid references public.locations(id) on delete set null,
  bio text,
  display_order int not null default 0,
  published boolean not null default true
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  phone text,
  email text not null,
  message text not null,
  location_id uuid references public.locations(id) on delete set null,
  handled boolean not null default false
);

alter table public.locations enable row level security;
alter table public.practitioners enable row level security;
alter table public.contact_messages enable row level security;

-- Lecture publique
create policy "locations_public_read"
  on public.locations for select
  to anon, authenticated
  using (true);

create policy "practitioners_public_read"
  on public.practitioners for select
  to anon, authenticated
  using (published = true);

create policy "practitioners_auth_read_all"
  on public.practitioners for select
  to authenticated
  using (true);

-- Écriture admin (utilisateur authentifié)
create policy "locations_auth_write"
  on public.locations for all
  to authenticated
  using (true)
  with check (true);

create policy "practitioners_auth_write"
  on public.practitioners for all
  to authenticated
  using (true)
  with check (true);

-- Messages contact : insert public, lecture auth
create policy "contact_insert_anon"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

create policy "contact_read_auth"
  on public.contact_messages for select
  to authenticated
  using (true);

create policy "contact_update_auth"
  on public.contact_messages for update
  to authenticated
  using (true)
  with check (true);

-- Seed implantations
insert into public.locations (slug, name, address, city, email, description, focus, maps_link, opening_hours, display_order)
values
  (
    'chapelle',
    'Chapelle-lez-Herlaimont',
    'Clos du Chêne au Bois 8',
    '7160 Chapelle-lez-Herlaimont',
    'chapelle@centresante.be',
    'Notre cabinet de Chapelle-lez-Herlaimont est dédié à la kinésithérapie sportive et générale. Un cadre professionnel pour accompagner sportifs et patients au quotidien.',
    'Kinésithérapie sportive et générale',
    'https://www.google.com/maps/search/?api=1&query=Clos+du+Chêne+au+Bois+8,+7160+Chapelle-lez-Herlaimont',
    'Sur rendez-vous',
    1
  ),
  (
    'godarville',
    'Godarville',
    'Rue des Communes 2',
    '7160 Godarville',
    'godarville@centresante.be',
    'Centre paramédical dédié aux femmes et aux enfants : rééducation périnéale, kinésithérapie périnatale et accompagnement adapté à chaque étape de vie.',
    'Centre paramédical femmes & enfants',
    'https://www.google.com/maps/search/?api=1&query=Rue+des+Communes+2,+7160+Godarville',
    'Sur rendez-vous',
    2
  )
on conflict (slug) do nothing;

-- Storage bucket (à créer aussi via le dashboard si besoin)
insert into storage.buckets (id, name, public)
values ('practitioner-photos', 'practitioner-photos', true)
on conflict (id) do nothing;

create policy "practitioner_photos_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'practitioner-photos');

create policy "practitioner_photos_auth_write"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'practitioner-photos');

create policy "practitioner_photos_auth_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'practitioner-photos');

create policy "practitioner_photos_auth_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'practitioner-photos');
