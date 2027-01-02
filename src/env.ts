/** Les variables d'environnement du site, lues via `$app/env/public` et `$app/env/private`. */
import { defineEnvVars } from '@sveltejs/kit/env';

/** Sans `schema`, une variable absente empêche le site de démarrer. */
const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
	// L'administration lit Supabase depuis le navigateur : ces deux-là sont publiques.
	PUBLIC_SUPABASE_URL: { public: true, static: true },
	PUBLIC_SUPABASE_ANON_KEY: { public: true, static: true },
	// Sans clé, le message du formulaire de contact est gardé en base mais aucun e-mail ne part.
	RESEND_API_KEY: { schema: optional },
	CONTACT_FROM_EMAIL: { schema: optional },
	CONTACT_TO_EMAIL: { schema: optional }
});
