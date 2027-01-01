-- Réserve les droits d'administration aux comptes inscrits dans public.admins.

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Aucune policy et aucun droit pour les rôles de l'API : la table se gère en SQL
-- et ne se consulte qu'à travers is_admin().
alter table public.admins enable row level security;
revoke all on table public.admins from public, anon, authenticated;

-- Comptes présents à la mise en place du site. La date évite de promouvoir
-- un compte créé entre-temps.
insert into public.admins (user_id)
select id
from auth.users
where created_at < '2026-08-14 00:00:00+00';

-- L'appelant est-il administrateur ? Ne répond que pour lui-même.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admins
    where user_id = (select auth.uid())
  );
$$;

-- Supabase accorde EXECUTE directement à anon et authenticated : les nommer.
revoke execute on function public.is_admin() from public, anon, authenticated;
grant execute on function public.is_admin() to authenticated;

-- Policies d'administration
alter policy "locations_auth_write" on public.locations
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

alter policy "practitioners_auth_read_all" on public.practitioners
  using ((select public.is_admin()));

alter policy "practitioners_auth_write" on public.practitioners
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

alter policy "practitioner_locations_auth_write" on public.practitioner_locations
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

alter policy "practitioner_schedules_auth_write" on public.practitioner_schedules
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

alter policy "contact_read_auth" on public.contact_messages
  using ((select public.is_admin()));

alter policy "contact_update_auth" on public.contact_messages
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

alter policy "practitioner_photos_auth_write" on storage.objects
  with check (bucket_id = 'practitioner-photos' and (select public.is_admin()));

alter policy "practitioner_photos_auth_update" on storage.objects
  using (bucket_id = 'practitioner-photos' and (select public.is_admin()))
  with check (bucket_id = 'practitioner-photos' and (select public.is_admin()));

alter policy "practitioner_photos_auth_delete" on storage.objects
  using (bucket_id = 'practitioner-photos' and (select public.is_admin()));

-- Formulaire de contact : ouvert à tous, longueurs bornées.
-- Mêmes limites que CONTACT_LIMITS dans src/lib/contact.ts.
alter policy "contact_insert_anon" on public.contact_messages
  with check (
    char_length(first_name) <= 100
    and char_length(last_name) <= 100
    and char_length(coalesce(phone, '')) <= 50
    and char_length(email) <= 254
    and char_length(message) <= 5000
  );
