import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// Les navigateurs visés par défaut par Vite 7. Ceux de Vite 8 (Safari 16.4) donnent des
	// `@media (width<=768px)` que les iPhone d'avant iOS 16.4 ignorent : ils recevraient la
	// mise en page d'ordinateur.
	build: { target: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
	plugins: [sveltekit({ adapter: adapter() })]
});
