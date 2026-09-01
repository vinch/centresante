import { error } from '@sveltejs/kit';
import { getPractitionerBySlug } from '$lib/data/content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const practitioner = await getPractitionerBySlug(locals.supabase, params.slug);
	if (!practitioner) error(404, 'Praticien introuvable');
	return { practitioner };
};
