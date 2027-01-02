import { getPractitioners } from '#lib/data/content.ts';
import type { PageServerLoad } from './$types';

// Toute l'équipe, sans lire `url` : le filtre par cabinet se fait dans la page, sans rappeler le serveur.
export const load: PageServerLoad = async ({ locals }) => ({
	practitioners: await getPractitioners(locals.supabase, { publishedOnly: true })
});
