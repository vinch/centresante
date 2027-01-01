/** Longueurs maximales du formulaire de contact, aussi imposées par la policy `contact_insert_anon`. */
export const CONTACT_LIMITS = {
	first_name: 100,
	last_name: 100,
	phone: 50,
	email: 254,
	message: 5000
} as const;
