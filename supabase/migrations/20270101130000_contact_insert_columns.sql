-- Le formulaire de contact ne remplit que ses propres champs :
-- id, created_at et handled gardent leur valeur par défaut.
revoke insert on table public.contact_messages from anon, authenticated;
grant insert (first_name, last_name, phone, email, message, location_id)
  on table public.contact_messages
  to anon, authenticated;
