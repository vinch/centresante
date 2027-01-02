import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { PHOTO_WIDTHS } from './src/lib/photo-sizes.ts';

export default defineConfig({
	// Les navigateurs visés par défaut par Vite 7. Ceux de Vite 8 (Safari 16.4) donnent des
	// `@media (width<=768px)` que les iPhone d'avant iOS 16.4 ignorent : ils recevraient la
	// mise en page d'ordinateur.
	build: { target: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
	plugins: [
		sveltekit({
			adapter: adapter({
				// Dublin, là où est la base (eu-west-1). Sans ça, Vercel calcule les pages à
				// Washington et chaque lecture de la base traverse deux fois l'Atlantique.
				regions: ['dub1'],
				images: {
					sizes: PHOTO_WIDTHS,
					formats: ['image/avif', 'image/webp'],
					// Une photo remplacée change de nom : l'ancienne peut rester en cache un mois.
					minimumCacheTTL: 60 * 60 * 24 * 31,
					domains: [],
					remotePatterns: [
						{
							protocol: 'https',
							hostname: '^dajyjjogenpgkekgzxou\\.supabase\\.co$',
							pathname: '^/storage/v1/object/public/practitioner-photos/.*$'
						}
					]
				}
			})
		})
	]
});
