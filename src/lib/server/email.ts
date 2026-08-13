import { env } from '$env/dynamic/private';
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
	const apiKey = env.RESEND_API_KEY;
	const from = env.CONTACT_FROM_EMAIL || 'noreply@centresante.be';
	const fallbackTo = env.CONTACT_TO_EMAIL || from;

	if (!apiKey || apiKey.startsWith('re_xxxxx')) {
		console.info('[contact] Resend non configuré — message loggé:', payload);
		return { ok: true };
	}

	const resend = new Resend(apiKey);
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
