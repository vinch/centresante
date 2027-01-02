import { createClient } from '#lib/supabase/server.ts';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, cookies }) => {
	const code = url.searchParams.get('code');
	const requested = url.searchParams.get('next');
	const next = requested?.startsWith('/admin') ? requested : '/admin';

	if (code) {
		const supabase = createClient(cookies);
		const { error } = await supabase.auth.exchangeCodeForSession(code);
		if (!error) {
			throw redirect(303, next);
		}
	}

	throw redirect(303, '/admin/login');
};
