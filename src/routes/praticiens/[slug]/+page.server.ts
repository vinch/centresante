import { error, redirect } from '@sveltejs/kit';
import { getPractitionerBySlug } from '#lib/data/content.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	const practitioner = await getPractitionerBySlug(locals.supabase, params.slug);
	if (!practitioner) error(404, 'Praticien introuvable');
	if (practitioner.slug !== params.slug) {
		redirect(301, `/praticiens/${practitioner.slug}`);
	}
	return { practitioner };
};
