-- Un praticien ne peut pas être à deux cabinets le même créneau (jour + matin/après-midi).
create unique index if not exists practitioner_schedules_unique_slot
  on public.practitioner_schedules (practitioner_id, day_of_week, period);
