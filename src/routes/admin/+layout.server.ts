import { error, redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	if (url.pathname === '/admin/login') return { session: null };

	const {
		data: { session }
	} = await locals.supabase.auth.getSession();

	if (!session) throw redirect(303, '/admin/login');

	// La base vérifie la signature du jeton, ce que getSession() ne fait pas.
	const { data: isAdmin, error: rpcError, status } = await locals.supabase.rpc('is_admin');
	if (status === 401) throw redirect(303, '/admin/login');
	if (rpcError) {
		console.error('[admin] is_admin', rpcError);
		throw error(503, 'Vérification des droits impossible. Réessayez dans un instant.');
	}
	if (!isAdmin) throw redirect(303, '/admin/login?refused');

	return { session };
};
