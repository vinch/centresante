alter table public.practitioners
  add column if not exists booking_by_url boolean not null default false,
  add column if not exists booking_by_email boolean not null default false,
  add column if not exists booking_by_phone boolean not null default false;

update public.practitioners
set booking_by_url = true
where coalesce(booking_url, '') <> ''
  and booking_by_url = false;
