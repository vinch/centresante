<script lang="ts">
	import { NOTHING_CHANGED } from '#lib/admin.ts';
	import { createClient } from '#lib/supabase/client.ts';
	import { onMount } from 'svelte';
	import type { Location, LocationUpdate } from '#lib/types/location.ts';
	import { normalizePhone } from '#lib/phone.ts';

	let supabase = createClient();
	let locations = $state<Location[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let savingId = $state<string | null>(null);
	let failedId = $state<string | null>(null);
	let drafts = $state<Record<string, LocationUpdate>>({});

	onMount(async () => {
		loading = true;
		const { data, error: err } = await supabase.from('locations').select('*').order('display_order');
		if (err) error = err.message;
		locations = data || [];
		drafts = Object.fromEntries(
			locations.map((l) => [
				l.id,
				{
					name: l.name,
					address: l.address,
					city: l.city,
					phone: l.phone || '',
					email: l.email || '',
					description: l.description,
					focus: l.focus,
					maps_embed_url: l.maps_embed_url || '',
					maps_link: l.maps_link || '',
					opening_hours: l.opening_hours || '',
					booking_url: l.booking_url || '',
					display_order: l.display_order
				}
			])
		);
		loading = false;
	});

	async function save(id: string) {
		savingId = id;
		failedId = null;
		error = null;
		const payload = {
			...drafts[id],
			phone: normalizePhone(drafts[id].phone as string),
			updated_at: new Date().toISOString()
		};
		const { data: updated, error: err } = await supabase
			.from('locations')
			.update(payload)
			.eq('id', id)
			.select('id');
		if (err) error = err.message;
		else if (!updated.length) error = NOTHING_CHANGED;
		else {
			const { data } = await supabase.from('locations').select('*').order('display_order');
			locations = data || [];
		}
		if (error) failedId = id;
		savingId = null;
	}
</script>

<div class="admin-page">
	<h1>Implantations</h1>
	<p class="hint">Modifiez les informations affichées sur le site public.</p>

	{#if error && !failedId}
		<p class="error">{error}</p>
	{/if}

	{#if loading}
		<p>Chargement…</p>
	{:else}
		{#each locations as loc}
			<section class="card">
				<h2>{loc.slug}</h2>
				<div class="grid">
					<label
						>Nom<input bind:value={drafts[loc.id].name} /></label
					>
					<label
						>Focus<input bind:value={drafts[loc.id].focus} /></label
					>
					<label
						>Adresse<input bind:value={drafts[loc.id].address} /></label
					>
					<label
						>Ville / CP<input bind:value={drafts[loc.id].city} /></label
					>
					<label
						>Téléphone<input bind:value={drafts[loc.id].phone} /></label
					>
					<label
						>E-mail<input bind:value={drafts[loc.id].email} /></label
					>
					<label class="full"
						>Description<textarea bind:value={drafts[loc.id].description} rows="3"></textarea></label
					>
					<label class="full"
						>Horaires<input bind:value={drafts[loc.id].opening_hours} /></label
					>
					<label class="full"
						>Lien Google Maps<input bind:value={drafts[loc.id].maps_link} /></label
					>
					<label class="full"
						>URL embed Maps<textarea bind:value={drafts[loc.id].maps_embed_url} rows="2"></textarea
						></label
					>
					<label class="full"
						>URL prise de RDV (futur)<input bind:value={drafts[loc.id].booking_url} /></label
					>
				</div>
				{#if failedId === loc.id}
					<p class="error" role="alert">{error}</p>
				{/if}
				<button class="btn" disabled={savingId === loc.id} onclick={() => save(loc.id)}>
					{savingId === loc.id ? 'Enregistrement…' : 'Enregistrer'}
				</button>
			</section>
		{/each}
	{/if}
</div>

<style>
	h1 {
		margin: 0 0 0.35rem;
		color: #0f4f6e;
	}
	.hint {
		color: #5a6b76;
		margin-bottom: 1.5rem;
	}
	.error {
		background: #fdecea;
		color: #8a1f1a;
		padding: 0.75rem 1rem;
		border-radius: 4px;
	}
	.card {
		background: #fff;
		border-radius: 8px;
		padding: 1.5rem;
		margin-bottom: 1.25rem;
		box-shadow: 0 2px 8px rgba(15, 79, 110, 0.05);
	}
	.card h2 {
		margin: 0 0 1rem;
		text-transform: capitalize;
		color: #1a6f9a;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.85rem;
		margin-bottom: 1rem;
	}
	label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.85rem;
		font-weight: 600;
	}
	.full {
		grid-column: 1 / -1;
	}
	input,
	textarea {
		font: inherit;
		font-weight: 400;
		padding: 0.55rem 0.65rem;
		border: 1px solid #d5e0e7;
		border-radius: 4px;
	}
	.btn {
		background: #1a6f9a;
		color: #fff;
		border: none;
		padding: 0.65rem 1.1rem;
		border-radius: 4px;
		cursor: pointer;
		font-weight: 600;
	}
	@media (max-width: 640px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
