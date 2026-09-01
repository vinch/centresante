<script lang="ts">
	import type { PractitionerWithLocation } from '$lib/types/practitioner';
	import { photoUrl } from '$lib/data/content';
	import ScheduleGrid from './ScheduleGrid.svelte';
	import PhoneLink from './PhoneLink.svelte';

	interface Props {
		practitioner: PractitionerWithLocation;
		locationId?: string;
	}

	let { practitioner, locationId }: Props = $props();

	const photo = $derived(photoUrl(practitioner.photo_path));
	const profileHref = $derived(`/praticiens/${practitioner.slug}`);
	const hasSchedules = $derived((practitioner.schedules ?? []).length > 0);
	const locationLabel = $derived(practitioner.locations.map((l) => l.name).join(' · '));
</script>

<article class="card">
	<a class="photo-wrap" href={profileHref} aria-label="Voir la fiche de {practitioner.first_name} {practitioner.last_name}">
		{#if photo}
			<img src={photo} alt="{practitioner.first_name} {practitioner.last_name}" class="photo" />
		{:else}
			<div class="photo placeholder" aria-hidden="true">
				<span>{practitioner.first_name[0]}{practitioner.last_name[0]}</span>
			</div>
		{/if}
	</a>
	<div class="body">
		<h3><a href={profileHref}>{practitioner.first_name} {practitioner.last_name}</a></h3>
		<p class="title">{practitioner.title}</p>
		{#if locationLabel && !locationId && !hasSchedules}
			<p class="loc">{locationLabel}</p>
		{/if}
		{#if practitioner.specialties?.length}
			<ul class="specs">
				{#each practitioner.specialties as spec}
					<li>{spec}</li>
				{/each}
			</ul>
		{/if}
		<ScheduleGrid
			schedules={practitioner.schedules ?? []}
			locations={practitioner.locations}
			{locationId}
		/>
		<div class="contacts">
			{#if practitioner.phone}
				<PhoneLink phone={practitioner.phone} />
			{/if}
			{#if practitioner.email}
				<a href="mailto:{practitioner.email}">{practitioner.email}</a>
			{/if}
		</div>
		<div class="actions">
			{#if practitioner.booking_url}
				<a
					class="btn btn-secondary"
					href={practitioner.booking_url}
					target="_blank"
					rel="noopener noreferrer"
				>
					Prendre rendez-vous
				</a>
			{/if}
			<a class="btn btn-primary" href={profileHref}>Voir la fiche</a>
		</div>
	</div>
</article>

<style>
	.card {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		overflow: hidden;
		display: flex;
		flex-direction: column;
		height: 100%;
		transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
	}

	.card:hover {
		transform: translateY(-4px);
		box-shadow: 0 16px 40px rgba(26, 111, 154, 0.1);
	}

	.photo-wrap {
		display: block;
		aspect-ratio: 4 / 5;
		background: var(--color-bg-alt);
		overflow: hidden;
		text-decoration: none;
	}

	.photo {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.placeholder {
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
		background: linear-gradient(145deg, var(--color-primary-soft), var(--color-bg-alt));
		color: var(--color-primary);
		font-family: var(--font-display);
		font-size: 2.5rem;
	}

	.body {
		padding: 1.35rem 1.25rem 1.5rem;
		display: flex;
		flex-direction: column;
		flex: 1;
		gap: 0.35rem;
	}

	h3 {
		font-size: 1.25rem;
		margin: 0;
	}

	h3 a {
		color: inherit;
		text-decoration: none;
	}

	h3 a:hover {
		color: var(--color-primary);
	}

	.title {
		color: var(--color-primary);
		font-weight: 600;
		margin: 0;
		font-size: 0.95rem;
	}

	.loc {
		color: var(--color-text-muted);
		font-size: 0.875rem;
		margin: 0;
	}

	.specs {
		list-style: none;
		padding: 0;
		margin: 0.5rem 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.specs li {
		font-size: 0.75rem;
		background: var(--color-primary-soft);
		color: var(--color-primary-dark);
		padding: 0.25rem 0.55rem;
		border-radius: 2px;
	}

	.contacts {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		margin: 0.35rem 0 1rem;
		font-size: 0.875rem;
	}

	.contacts a {
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.contacts a:hover {
		color: var(--color-primary);
	}

	.actions {
		margin-top: auto;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.actions .btn {
		align-self: stretch;
	}
</style>
