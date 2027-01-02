import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { CONTACT_LIMITS } from '#lib/contact.ts';
import { getLocations, isSupabaseConfigured } from '#lib/data/content.ts';
import { sendContactEmail } from '#lib/server/email.ts';

export const load: PageServerLoad = async ({ locals, url }) => {
	const locations = await getLocations(locals.supabase);
	return {
		locations,
		defaultCabinet: url.searchParams.get('cabinet') || '',
		defaultMessage: url.searchParams.get('praticien')
			? `Bonjour, je souhaite prendre contact avec ${url.searchParams.get('praticien')}.`
			: ''
	};
};

const recentSubmissions = new Map<string, number>();

export const actions: Actions = {
	default: async ({ request, locals, getClientAddress }) => {
		const form = await request.formData();
		const first_name = String(form.get('first_name') || '').trim();
		const last_name = String(form.get('last_name') || '').trim();
		const phone = String(form.get('phone') || '').trim();
		const email = String(form.get('email') || '').trim();
		// Le navigateur envoie les retours à la ligne en CRLF, mais maxlength les compte pour un caractère.
		const message = String(form.get('message') || '')
			.replace(/\r\n/g, '\n')
			.trim();
		const location_id = String(form.get('location_id') || '').trim();
		const company = String(form.get('company') || '').trim();
		const form_started_at = Number(form.get('form_started_at') || 0);

		const values = { first_name, last_name, phone, email, message, location_id };

		// Honeypot
		if (company) {
			return { success: true };
		}

		// Min dwell time (3s)
		if (form_started_at && Date.now() - form_started_at < 3000) {
			return fail(400, { error: 'Veuillez patienter quelques secondes avant d’envoyer.', values });
		}

		if (!first_name || !last_name || !email || !message || !location_id) {
			return fail(400, { error: 'Merci de remplir tous les champs obligatoires.', values });
		}

		const fields = Object.keys(CONTACT_LIMITS) as (keyof typeof CONTACT_LIMITS)[];
		if (fields.some((field) => values[field].length > CONTACT_LIMITS[field])) {
			return fail(400, { error: 'Un des champs est trop long. Merci de le raccourcir.', values });
		}

		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, { error: 'Adresse e-mail invalide.', values });
		}

		const ip = getClientAddress();
		const last = recentSubmissions.get(ip) || 0;
		if (Date.now() - last < 30_000) {
			return fail(429, { error: 'Trop de messages. Réessayez dans un instant.', values });
		}
		recentSubmissions.set(ip, Date.now());

		const locations = await getLocations(locals.supabase);
		const location = locations.find((l) => l.id === location_id);
		if (!location) {
			return fail(400, { error: 'Cabinet invalide.', values });
		}

		if (isSupabaseConfigured()) {
			const { error } = await locals.supabase.from('contact_messages').insert({
				first_name,
				last_name,
				phone: phone || null,
				email,
				message,
				location_id
			});
			if (error) {
				console.error(error);
			}
		}

		const mail = await sendContactEmail({
			firstName: first_name,
			lastName: last_name,
			phone,
			email,
			message,
			locationName: location.name,
			locationEmail: location.email
		});

		if (!mail.ok) {
			return fail(500, {
				error: 'L’envoi a échoué. Réessayez ou contactez-nous par téléphone.',
				values
			});
		}

		return { success: true };
	}
};
