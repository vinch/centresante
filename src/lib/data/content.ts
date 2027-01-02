import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '#lib/supabase/types.ts';
import type { Location } from '#lib/types/location.ts';
import type { PractitionerSchedule, PractitionerWithLocation } from '#lib/types/practitioner.ts';
import { SEED_LOCATIONS, SEED_PRACTITIONERS } from '#lib/data/seed.ts';
import { PUBLIC_SUPABASE_URL } from '$app/env/public';
import { practitionerSlug } from '#lib/slugify.ts';

function isSupabaseConfigured(): boolean {
	return Boolean(
		PUBLIC_SUPABASE_URL &&
			!PUBLIC_SUPABASE_URL.includes('your-project') &&
			PUBLIC_SUPABASE_URL.startsWith('http')
	);
}

export async function getLocations(
	supabase: SupabaseClient<Database>
): Promise<Location[]> {
	if (!isSupabaseConfigured()) return SEED_LOCATIONS;

	const { data, error } = await supabase
		.from('locations')
		.select('*')
		.order('display_order');

	if (error || !data?.length) return SEED_LOCATIONS;
	return data;
}

export async function getLocationBySlug(
	supabase: SupabaseClient<Database>,
	slug: string
): Promise<Location | null> {
	const locations = await getLocations(supabase);
	return locations.find((l) => l.slug === slug) ?? null;
}

function locationsFromRow(row: {
	locations?: Location | Location[] | null;
	practitioner_locations?: Array<{ locations: Location | null }> | null;
	location_id?: string | null;
}): Location[] {
	if (Array.isArray(row.practitioner_locations)) {
		return row.practitioner_locations
			.map((pl) => pl.locations)
			.filter((l): l is Location => Boolean(l));
	}
	if (Array.isArray(row.locations)) return row.locations;
	if (row.locations) return [row.locations];
	return [];
}

function schedulesFromRow(row: {
	practitioner_schedules?: Array<{
		practitioner_id: string;
		location_id: string;
		day_of_week: number;
		period: string;
	}> | null;
}): PractitionerSchedule[] {
	if (!Array.isArray(row.practitioner_schedules)) return [];
	return row.practitioner_schedules.filter(
		(s): s is PractitionerSchedule => s.period === 'morning' || s.period === 'afternoon'
	);
}

export async function getPractitioners(
	supabase: SupabaseClient<Database>,
	opts?: { locationId?: string; publishedOnly?: boolean }
): Promise<PractitionerWithLocation[]> {
	if (!isSupabaseConfigured()) {
		let list = SEED_PRACTITIONERS;
		if (opts?.locationId) {
			list = list.filter((p) => p.locations.some((l) => l.id === opts.locationId));
		}
		return list;
	}

	let query = supabase
		.from('practitioners')
		.select(
			'*, practitioner_locations!practitioner_locations_practitioner_id_fkey(locations!practitioner_locations_location_id_fkey(*)), practitioner_schedules!practitioner_schedules_practitioner_id_fkey(*)'
		)
		.order('display_order');

	if (opts?.publishedOnly !== false) {
		query = query.eq('published', true);
	}

	const { data, error } = await query;
	if (error) return SEED_PRACTITIONERS;

	let list = (data || []).map((row) => ({
		...row,
		locations: locationsFromRow(row),
		schedules: schedulesFromRow(row)
	})) as PractitionerWithLocation[];

	if (opts?.locationId) {
		list = list.filter((p) => p.locations.some((l) => l.id === opts.locationId));
	}
	return list;
}

export async function getPractitionerBySlug(
	supabase: SupabaseClient<Database>,
	slug: string
): Promise<PractitionerWithLocation | null> {
	if (!isSupabaseConfigured()) {
		return (
			SEED_PRACTITIONERS.find(
				(p) => p.slug === slug || practitionerSlug(p.first_name, p.last_name) === slug
			) ?? null
		);
	}

	const { data, error } = await supabase
		.from('practitioners')
		.select(
			'*, practitioner_locations!practitioner_locations_practitioner_id_fkey(locations!practitioner_locations_location_id_fkey(*)), practitioner_schedules!practitioner_schedules_practitioner_id_fkey(*)'
		)
		.eq('slug', slug)
		.eq('published', true)
		.maybeSingle();

	if (error || !data) {
		const practitioners = await getPractitioners(supabase, { publishedOnly: true });
		return (
			practitioners.find(
				(p) => p.slug === slug || practitionerSlug(p.first_name, p.last_name) === slug
			) ?? null
		);
	}

	return {
		...data,
		locations: locationsFromRow(data),
		schedules: schedulesFromRow(data)
	} as PractitionerWithLocation;
}

export function photoUrl(path: string | null): string | null {
	if (!path) return null;
	if (path.startsWith('http')) return path;
	if (!isSupabaseConfigured()) return path;
	return `${PUBLIC_SUPABASE_URL}/storage/v1/object/public/practitioner-photos/${path}`;
}

export { isSupabaseConfigured };
