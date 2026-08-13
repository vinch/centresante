import type { Database } from '$lib/supabase/types';
import type { Location } from './location';

export type Practitioner = Database['public']['Tables']['practitioners']['Row'];
export type PractitionerInsert = Database['public']['Tables']['practitioners']['Insert'];
export type PractitionerUpdate = Database['public']['Tables']['practitioners']['Update'];

export type PractitionerWithLocation = Practitioner & {
	locations: Location[];
};
