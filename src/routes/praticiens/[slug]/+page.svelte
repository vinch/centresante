<script lang="ts">
	import ScheduleGrid from '#lib/components/ScheduleGrid.svelte';
	import BookingButton from '#lib/components/BookingButton.svelte';
	import { photoAttributes } from '#lib/photo.ts';

	let { data } = $props();

	const practitioner = $derived(data.practitioner);
	const photo = $derived(photoAttributes(practitioner.photo_path));
	const fullName = $derived(`${practitioner.first_name} ${practitioner.last_name}`);
	const hasSchedules = $derived((practitioner.schedules ?? []).length > 0);
</script>

<svelte:head>
	<title>{fullName} — {practitioner.title} | Centre Santé</title>
	<meta
		name="description"
		content="{fullName}, {practitioner.title} au Centre Santé. Consultations à Chapelle-lez-Herlaimont et Godarville."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<a class="back" href="/praticiens">← Notre équipe</a>
	</div>
</section>

<section class="section profile">
	<div class="container split">
		<aside class="sidebar">
			<div class="photo-wrap">
				{#if photo}
					<img {...photo} sizes="(max-width: 800px) 90vw, 320px" alt={fullName} class="photo" />
				{:else}
					<div class="photo placeholder" aria-hidden="true">
						<span>{practitioner.first_name[0]}{practitioner.last_name[0]}</span>
					</div>
				{/if}
			</div>

			<div class="actions">
				<BookingButton {practitioner} variant="primary" />
			</div>
		</aside>

		<div class="content">
			<h1>{fullName}</h1>
			<p class="title">{practitioner.title}</p>

			{#if practitioner.specialties?.length}
				<ul class="specs">
					{#each practitioner.specialties as spec}
						<li>{spec}</li>
					{/each}
				</ul>
			{/if}

			{#if practitioner.bio}
				<div class="bio">
					{#each practitioner.bio.split('\n\n') as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>
			{/if}

			{#if hasSchedules}
				<div class="schedules">
					<h2>Horaires</h2>
					<ScheduleGrid
						schedules={practitioner.schedules ?? []}
						locations={practitioner.locations}
					/>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.page-hero {
		padding: 2rem 0 0;
		background: linear-gradient(180deg, var(--color-primary-soft), transparent);
	}

	.back {
		display: inline-block;
		color: var(--color-text-muted);
		text-decoration: none;
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}

	.back:hover {
		color: var(--color-primary);
	}

	.profile {
		padding-top: 1.5rem;
	}

	.split {
		display: grid;
		grid-template-columns: minmax(240px, 320px) 1fr;
		gap: 3rem;
		align-items: start;
	}

	.sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.photo-wrap {
		aspect-ratio: 4 / 5;
		background: var(--color-bg-alt);
		overflow: hidden;
		border: 1px solid var(--color-border);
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
		font-size: 3rem;
	}

	.content h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		margin-bottom: 0.35rem;
	}

	.title {
		color: var(--color-primary);
		font-weight: 600;
		font-size: 1.05rem;
		margin: 0 0 1rem;
	}

	.specs {
		list-style: none;
		padding: 0;
		margin: 0 0 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.specs li {
		font-size: 0.8rem;
		background: var(--color-primary-soft);
		color: var(--color-primary-dark);
		padding: 0.3rem 0.65rem;
		border-radius: 2px;
	}

	.bio {
		margin-bottom: 2rem;
		color: var(--color-text);
	}

	.bio p:last-child {
		margin-bottom: 0;
	}

	.schedules {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 0.5rem;
	}

	.schedules h2 {
		font-size: 1.15rem;
		margin: 0;
	}

	.schedules :global(.schedules) {
		margin: 0;
	}

	.actions {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.actions .btn {
		width: 100%;
	}

	@media (max-width: 800px) {
		.split {
			grid-template-columns: 1fr;
		}

		.sidebar {
			max-width: 320px;
		}
	}
</style>
