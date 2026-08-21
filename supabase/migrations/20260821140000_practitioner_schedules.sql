-- Horaires d'un praticien sur un cabinet : 7 jours × matin/après-midi.
create table if not exists public.practitioner_schedules (
  practitioner_id uuid not null references public.practitioners(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  period text not null check (period in ('morning', 'afternoon')),
  primary key (practitioner_id, location_id, day_of_week, period),
  foreign key (practitioner_id, location_id)
    references public.practitioner_locations (practitioner_id, location_id)
    on delete cascade
);

create index if not exists practitioner_schedules_location_idx
  on public.practitioner_schedules (location_id, day_of_week, period);

alter table public.practitioner_schedules enable row level security;

create policy "practitioner_schedules_public_read"
  on public.practitioner_schedules for select
  to anon, authenticated
  using (true);

create policy "practitioner_schedules_auth_write"
  on public.practitioner_schedules for all
  to authenticated
  using (true)
  with check (true);
