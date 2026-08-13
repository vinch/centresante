create table if not exists public.practitioner_locations (
  practitioner_id uuid not null references public.practitioners(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  primary key (practitioner_id, location_id)
);

alter table public.practitioner_locations enable row level security;

create policy "practitioner_locations_public_read"
  on public.practitioner_locations for select
  to anon, authenticated
  using (true);

create policy "practitioner_locations_auth_write"
  on public.practitioner_locations for all
  to authenticated
  using (true)
  with check (true);

insert into public.practitioner_locations (practitioner_id, location_id)
select id, location_id
from public.practitioners
where location_id is not null
on conflict do nothing;
