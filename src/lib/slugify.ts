/** Slug URL-safe à partir de segments (prénom, nom, etc.). */
export function slugify(...parts: string[]): string {
	return parts
		.join('-')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function practitionerSlug(firstName: string, lastName: string): string {
	return slugify(firstName, lastName);
}
