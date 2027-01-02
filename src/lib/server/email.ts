import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from '$app/env/private';
import { Resend } from 'resend';

export type ContactPayload = {
	firstName: string;
	lastName: string;
	phone: string;
	email: string;
	message: string;
	locationName: string;
	locationEmail: string | null;
};

export async function sendContactEmail(
	payload: ContactPayload
): Promise<{ ok: boolean; error?: string }> {
	const from = CONTACT_FROM_EMAIL || 'noreply@centresante.be';
	const fallbackTo = CONTACT_TO_EMAIL || from;

	if (!RESEND_API_KEY || RESEND_API_KEY.startsWith('re_xxxxx')) {
		console.warn('[contact] Resend non configuré : e-mail non envoyé pour', payload.locationName);
		return { ok: true };
	}

	const resend = new Resend(RESEND_API_KEY);
	const to = payload.locationEmail || fallbackTo;

	const { error } = await resend.emails.send({
		from,
		to: [to],
		replyTo: payload.email,
		subject: `[Centre Santé] Message — ${payload.locationName}`,
		text: [
			`Nouveau message depuis centresante.be`,
			``,
			`Cabinet : ${payload.locationName}`,
			`Nom : ${payload.firstName} ${payload.lastName}`,
			`Téléphone : ${payload.phone || '—'}`,
			`Email : ${payload.email}`,
			``,
			`Message :`,
			payload.message
		].join('\n')
	});

	if (error) return { ok: false, error: error.message };
	return { ok: true };
}
