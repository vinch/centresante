import { getLocations } from '#lib/data/content.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	const locations = await getLocations(locals.supabase);
	return { locations };
};
