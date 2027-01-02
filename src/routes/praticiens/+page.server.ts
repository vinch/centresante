import { getPractitioners } from '#lib/data/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url, parent }) => {
	const cabinet = url.searchParams.get('cabinet');
	// Les implantations viennent de la mise en page : les deux lectures se font en même temps.
	const [all, { locations }] = await Promise.all([
		getPractitioners(locals.supabase, { publishedOnly: true }),
		parent()
	]);
	const location = locations.find((l) => l.slug === cabinet);
	const practitioners = location
		? all.filter((p) => p.locations.some((l) => l.id === location.id))
		: all;

	return {
		practitioners,
		activeCabinet: cabinet || 'all'
	};
};
