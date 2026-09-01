alter table public.practitioners
  add column if not exists slug text;

-- Backfill depuis prénom + nom (suffixe id si doublon)
with base as (
  select
    id,
    lower(
      trim(
        both '-'
        from regexp_replace(
          regexp_replace(first_name || '-' || last_name, '[^a-zA-Z0-9]+', '-', 'g'),
          '-+',
          '-',
          'g'
        )
      )
    ) as base_slug
  from public.practitioners
),
numbered as (
  select
    id,
    case
      when count(*) over (partition by base_slug) > 1
        then base_slug || '-' || left(id::text, 8)
      else base_slug
    end as computed_slug
  from base
)
update public.practitioners p
set slug = n.computed_slug
from numbered n
where p.id = n.id
  and p.slug is null;

alter table public.practitioners
  alter column slug set not null;

create unique index if not exists practitioners_slug_key on public.practitioners (slug);
