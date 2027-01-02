import { getLocationBySlug, getPractitioners } from '#lib/data/content.ts';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const location = await getLocationBySlug(locals.supabase, 'godarville');
	if (!location) throw error(404, 'Implantation introuvable');
	const practitioners = await getPractitioners(locals.supabase, {
		locationId: location.id,
		publishedOnly: true
	});
	return { location, practitioners };
};
