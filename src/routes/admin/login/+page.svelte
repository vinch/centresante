<script lang="ts">
	import { page } from '$app/state';
	import { createClient } from '#lib/supabase/client.ts';

	let email = $state('');
	let loading = $state(false);
	let message = $state<{ type: 'success' | 'error'; text: string } | null>(
		page.url.searchParams.has('refused')
			? { type: 'error', text: 'Ce compte n’a pas accès à l’administration.' }
			: null
	);
	let supabase = createClient();

	async function handleLogin(e: SubmitEvent) {
		e.preventDefault();
		loading = true;
		message = null;

		try {
			const { error } = await supabase.auth.signInWithOtp({
				email,
				options: {
					shouldCreateUser: false,
					emailRedirectTo: `${window.location.origin}/auth/callback?next=/admin`
				}
			});

			if (error) {
				message = { type: 'error', text: error.message };
			} else {
				message = {
					type: 'success',
					text: 'Un lien de connexion a été envoyé à votre adresse email.'
				};
				email = '';
			}
		} catch {
			message = { type: 'error', text: 'Une erreur est survenue. Veuillez réessayer.' };
		} finally {
			loading = false;
		}
	}
</script>

<div class="login-container">
	<div class="login-card">
		<h1>Connexion admin</h1>
		<p class="login-subtitle">Entrez votre adresse email pour recevoir un lien de connexion.</p>

		<form onsubmit={handleLogin}>
			<div class="form-group">
				<label for="email">Email</label>
				<input
					type="email"
					id="email"
					bind:value={email}
					required
					disabled={loading}
					placeholder="votre@email.com"
				/>
			</div>

			{#if message}
				<div class="message message-{message.type}">{message.text}</div>
			{/if}

			<button type="submit" disabled={loading} class="submit-button">
				{loading ? 'Envoi...' : 'Envoyer le lien de connexion'}
			</button>
		</form>

		<a href="/" class="back-link">← Retour au site</a>
	</div>
</div>

<style>
	.login-container {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #f0f4f7;
		padding: 1rem;
	}

	.login-card {
		background: white;
		padding: 2.5rem;
		border-radius: 8px;
		box-shadow: 0 8px 24px rgba(15, 79, 110, 0.08);
		max-width: 400px;
		width: 100%;
	}

	h1 {
		margin: 0 0 0.5rem;
		color: #0f4f6e;
		font-size: 1.75rem;
		font-family: Georgia, serif;
	}

	.login-subtitle {
		color: #5a6b76;
		margin-bottom: 1.75rem;
		font-size: 0.9rem;
	}

	.form-group {
		margin-bottom: 1.25rem;
	}

	label {
		display: block;
		margin-bottom: 0.4rem;
		font-weight: 600;
	}

	input {
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #d5e0e7;
		border-radius: 4px;
		box-sizing: border-box;
	}

	input:focus {
		outline: none;
		border-color: #1a6f9a;
	}

	.message {
		padding: 0.85rem;
		border-radius: 4px;
		margin-bottom: 1rem;
		font-size: 0.9rem;
	}

	.message-success {
		background: #e6f6ec;
		color: #1d6b3a;
	}

	.message-error {
		background: #fdecea;
		color: #8a1f1a;
	}

	.submit-button {
		width: 100%;
		padding: 0.85rem;
		background: #1a6f9a;
		color: #fff;
		border: none;
		border-radius: 4px;
		font-weight: 600;
		cursor: pointer;
	}

	.submit-button:disabled {
		opacity: 0.6;
	}

	.back-link {
		display: block;
		text-align: center;
		margin-top: 1.25rem;
		color: #5a6b76;
		text-decoration: none;
		font-size: 0.9rem;
	}
</style>
