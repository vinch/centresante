<script lang="ts">
	import type { Location } from '#lib/types/location.ts';
	import { enhance } from '$app/forms';
	import { CONTACT_LIMITS } from '#lib/contact.ts';

	interface Props {
		locations: Location[];
		defaultCabinet?: string;
		defaultMessage?: string;
		form?: {
			success?: boolean;
			error?: string;
			values?: Record<string, string>;
		} | null;
	}

	let { locations, defaultCabinet = '', defaultMessage = '', form = null }: Props = $props();

	let submitting = $state(false);
	let formStartedAt = $state(Date.now());

	$effect(() => {
		formStartedAt = Date.now();
	});
</script>

<form
	method="POST"
	class="form"
	{@attach enhance(() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	})}
>
	<input type="hidden" name="form_started_at" value={formStartedAt} />
	{#if form?.success}
		<p class="success" role="status">Merci — votre message a bien été envoyé. Nous vous répondrons rapidement.</p>
	{:else}
		{#if form?.error}
			<p class="error" role="alert">{form.error}</p>
		{/if}

		<div class="row">
			<div class="field">
				<label for="first_name">Prénom</label>
				<input
					id="first_name"
					name="first_name"
					maxlength={CONTACT_LIMITS.first_name}
					required
					value={form?.values?.first_name || ''}
					autocomplete="given-name"
				/>
			</div>
			<div class="field">
				<label for="last_name">Nom</label>
				<input
					id="last_name"
					name="last_name"
					maxlength={CONTACT_LIMITS.last_name}
					required
					value={form?.values?.last_name || ''}
					autocomplete="family-name"
				/>
			</div>
		</div>

		<div class="row">
			<div class="field">
				<label for="phone">Téléphone</label>
				<input
					id="phone"
					name="phone"
					maxlength={CONTACT_LIMITS.phone}
					type="tel"
					value={form?.values?.phone || ''}
					autocomplete="tel"
				/>
			</div>
			<div class="field">
				<label for="email">E-mail</label>
				<input
					id="email"
					name="email"
					maxlength={CONTACT_LIMITS.email}
					type="email"
					required
					value={form?.values?.email || ''}
					autocomplete="email"
				/>
			</div>
		</div>

		<div class="field">
			<label for="location_id">Cabinet concerné</label>
			<select id="location_id" name="location_id" required>
				<option value="" disabled selected={!defaultCabinet && !form?.values?.location_id}>
					Choisir un cabinet
				</option>
				{#each locations as loc}
					<option
						value={loc.id}
						selected={form?.values?.location_id === loc.id ||
							(!form?.values?.location_id && (defaultCabinet === loc.slug || defaultCabinet === loc.id))}
					>
						{loc.name}
					</option>
				{/each}
			</select>
		</div>

		<div class="field">
			<label for="message">Message</label>
			<textarea
				id="message"
				name="message"
				maxlength={CONTACT_LIMITS.message}
				rows="5"
				required
				value={form?.values?.message || defaultMessage}
			></textarea>
		</div>

		<!-- Honeypot anti-spam -->
		<div class="hp" aria-hidden="true">
			<label for="company">Société</label>
			<input id="company" name="company" tabindex="-1" autocomplete="off" />
		</div>

		<button class="btn btn-primary" type="submit" disabled={submitting}>
			{submitting ? 'Envoi…' : 'Envoyer le message'}
		</button>
	{/if}
</form>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	label {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text);
	}

	input,
	select,
	textarea {
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		color: var(--color-text);
	}

	input:focus,
	select:focus,
	textarea:focus {
		outline: 2px solid var(--color-primary-soft);
		border-color: var(--color-primary);
	}

	.hp {
		position: absolute;
		left: -9999px;
		opacity: 0;
		height: 0;
		overflow: hidden;
	}

	.success {
		background: #e6f6ec;
		color: #1d6b3a;
		padding: 1rem 1.15rem;
		border-radius: var(--radius);
		margin: 0;
	}

	.error {
		background: #fdecea;
		color: #8a1f1a;
		padding: 1rem 1.15rem;
		border-radius: var(--radius);
		margin: 0;
	}

	.btn {
		align-self: flex-start;
		margin-top: 0.25rem;
	}

	@media (max-width: 640px) {
		.row {
			grid-template-columns: 1fr;
		}
	}
</style>
