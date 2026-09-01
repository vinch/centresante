-- Cocher par défaut les moyens de RDV lorsque les coordonnées existent.

update public.practitioners
set booking_by_email = true
where coalesce(email, '') <> ''
  and not booking_by_email;

update public.practitioners
set booking_by_phone = true
where coalesce(phone, '') <> ''
  and not booking_by_phone;
