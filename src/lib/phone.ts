/** Chiffres uniquement, sans le 0 initial belge ni l’indicatif. */
function belgianNationalDigits(phone: string): string | null {
	const digits = phone.replace(/\D/g, '');
	if (!digits) return null;

	if (digits.startsWith('0032')) return digits.slice(4);
	if (digits.startsWith('32') && digits.length >= 10) return digits.slice(2);
	if (digits.startsWith('0') && digits.length >= 9) return digits.slice(1);

	return digits;
}

/** Numéro au format E.164 pour les liens tel: (+32492946987). */
export function phoneTelHref(phone: string): string {
	const national = belgianNationalDigits(phone);
	if (!national) return phone;
	return `+32${national}`;
}

/** Affichage public cohérent (+32 492 94 69 87). */
export function formatPhoneDisplay(phone: string): string {
	const national = belgianNationalDigits(phone);
	if (!national) return phone;

	const grouped =
		national.length === 9
			? `${national.slice(0, 3)} ${national.slice(3, 5)} ${national.slice(5, 7)} ${national.slice(7)}`
			: national.length === 8
				? `${national.slice(0, 2)} ${national.slice(2, 4)} ${national.slice(4, 6)} ${national.slice(6)}`
				: national.replace(/(\d{2})(?=\d)/g, '$1 ').trim();

	return `+32 ${grouped}`;
}

/** Normalise pour stockage (E.164). Retourne null si vide. */
export function normalizePhone(phone: string | null | undefined): string | null {
	if (!phone?.trim()) return null;
	const national = belgianNationalDigits(phone);
	if (!national) return phone.trim();
	return `+32${national}`;
}
