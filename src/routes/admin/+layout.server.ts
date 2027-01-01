import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (url.pathname === '/admin/login') return { session: null };

	const {
		data: { session }
	} = await locals.supabase.auth.getSession();

	if (!session) throw redirect(303, '/admin/login');

	// La base vérifie la signature du jeton, ce que getSession() ne fait pas.
	const { data: isAdmin, error } = await locals.supabase.rpc('is_admin');
	if (error) console.error('[admin] is_admin', error);
	if (!isAdmin) throw redirect(303, '/admin/login?refused');

	return { session };
};
