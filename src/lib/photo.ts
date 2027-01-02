import { dev } from '$app/env';
import { photoUrl } from '#lib/data/content.ts';
import { PHOTO_WIDTHS } from '#lib/photo-sizes.ts';

/** Attributs d'image d'une photo de praticien, réduite par Vercel à la taille affichée. */
export function photoAttributes(
	path: string | null
): { src: string; srcset?: string } | null {
	const url = photoUrl(path);
	if (!url) return null;
	// Vercel ne réduit que les photos de notre stockage, et seulement en ligne.
	if (dev || !path || url === path) return { src: url };

	const resized = (width: number) =>
		`/_vercel/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
	return {
		src: resized(640),
		srcset: PHOTO_WIDTHS.map((width) => `${resized(width)} ${width}w`).join(', ')
	};
}
