import { getLocations, getPractitioners } from '#lib/data/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const cabinet = url.searchParams.get('cabinet');
	const locations = await getLocations(locals.supabase);
	const all = await getPractitioners(locals.supabase, { publishedOnly: true });
	const location = locations.find((l) => l.slug === cabinet);
	const practitioners = location
		? all.filter((p) => p.locations.some((l) => l.id === location.id))
		: all;

	return {
		practitioners,
		locations,
		activeCabinet: cabinet || 'all'
	};
};
