import type { Database } from '#lib/supabase/types.ts';
import type { Location } from './location';

export type Practitioner = Database['public']['Tables']['practitioners']['Row'];
export type PractitionerInsert = Database['public']['Tables']['practitioners']['Insert'];
export type PractitionerUpdate = Database['public']['Tables']['practitioners']['Update'];

export type SchedulePeriod = 'morning' | 'afternoon';

export type PractitionerSchedule = {
	practitioner_id: string;
	location_id: string;
	day_of_week: number;
	period: SchedulePeriod;
};

export type PractitionerWithLocation = Practitioner & {
	locations: Location[];
	schedules: PractitionerSchedule[];
};
