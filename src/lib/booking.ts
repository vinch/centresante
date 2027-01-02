import type { Practitioner } from '#lib/types/practitioner.ts';
import { formatPhoneDisplay, phoneTelHref } from '#lib/phone.ts';

export type BookingMethodType = 'url' | 'email' | 'phone';

export type BookingMethod = {
	type: BookingMethodType;
	href: string;
	prefix: string;
	highlight: string;
};

type BookingPractitioner = Pick<
	Practitioner,
	| 'booking_url'
	| 'booking_by_url'
	| 'booking_by_email'
	| 'booking_by_phone'
	| 'email'
	| 'phone'
>;

export function bookingDomain(url: string): string {
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch {
		return url;
	}
}

export function getBookingMethods(practitioner: BookingPractitioner): BookingMethod[] {
	const methods: BookingMethod[] = [];

	if (practitioner.booking_by_url && practitioner.booking_url?.trim()) {
		const href = practitioner.booking_url.trim();
		methods.push({
			type: 'url',
			href,
			prefix: 'En ligne, via ',
			highlight: bookingDomain(href)
		});
	}

	if (practitioner.booking_by_email && practitioner.email?.trim()) {
		const email = practitioner.email.trim();
		methods.push({
			type: 'email',
			href: `mailto:${email}`,
			prefix: 'Envoyer un e-mail à ',
			highlight: email
		});
	}

	if (practitioner.booking_by_phone && practitioner.phone?.trim()) {
		const phone = practitioner.phone.trim();
		methods.push({
			type: 'phone',
			href: `tel:${phoneTelHref(phone)}`,
			prefix: 'Appeler le ',
			highlight: formatPhoneDisplay(phone)
		});
	}

	return methods;
}

export function hasBookingOptions(practitioner: BookingPractitioner): boolean {
	return getBookingMethods(practitioner).length > 0;
}

/** Lien direct si une seule option et c’est une URL. */
export function directBookingUrl(methods: BookingMethod[]): string | null {
	if (methods.length === 1 && methods[0].type === 'url') {
		return methods[0].href;
	}
	return null;
}
