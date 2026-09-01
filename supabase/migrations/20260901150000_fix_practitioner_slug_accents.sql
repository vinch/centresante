-- Corriger les slugs : la migration initiale supprimait les lettres accentuées
-- (ex. Élodie → lodie-wautier au lieu de elodie-wautier).

create extension if not exists unaccent;

with base as (
  select
    id,
    lower(
      trim(
        both '-'
        from regexp_replace(
          regexp_replace(unaccent(first_name || '-' || last_name), '[^a-z0-9]+', '-', 'g'),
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
where p.id = n.id;
