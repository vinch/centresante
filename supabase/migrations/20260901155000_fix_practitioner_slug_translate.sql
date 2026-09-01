-- Regénérer les slugs avec translittération explicite (unaccent + [a-z] ASCII échouaient sur É, etc.).

create or replace function public.slugify_text(input text)
returns text
language sql
immutable
as $$
  select lower(
    trim(
      both '-'
      from regexp_replace(
        regexp_replace(
          translate(
            input,
            'ÀÁÂÃÄÅàáâãäåÆæÒÓÔÕÖØòóôõöøŒœÈÉÊËèéêëÇçÌÍÎÏìíîïÙÚÛÜùúûüŸÿÑñŴŵẂẃẄẅ',
            'AAAAAAaaaaaaAaOOOOOOooooooOoEEEEeeeeCcIIIIiiiiUUUUuuuuyyNnWwWwWw'
          ),
          '[^a-zA-Z0-9]+',
          '-',
          'g'
        ),
        '-+',
        '-',
        'g'
      )
    )
  );
$$;

with base as (
  select
    id,
    public.slugify_text(first_name || '-' || last_name) as base_slug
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
