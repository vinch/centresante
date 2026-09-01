<script lang="ts">
	import ScheduleGrid from '$lib/components/ScheduleGrid.svelte';
	import { photoUrl } from '$lib/data/content';

	let { data } = $props();

	const practitioner = $derived(data.practitioner);
	const photo = $derived(photoUrl(practitioner.photo_path));
	const fullName = $derived(`${practitioner.first_name} ${practitioner.last_name}`);
	const cabinetSlug = $derived(
		practitioner.locations.length === 1 ? practitioner.locations[0].slug : ''
	);
	const contactHref = $derived(
		`/contact?praticien=${encodeURIComponent(fullName)}${
			cabinetSlug ? `&cabinet=${cabinetSlug}` : ''
		}`
	);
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
		<div class="photo-wrap">
			{#if photo}
				<img src={photo} alt={fullName} class="photo" />
			{:else}
				<div class="photo placeholder" aria-hidden="true">
					<span>{practitioner.first_name[0]}{practitioner.last_name[0]}</span>
				</div>
			{/if}
		</div>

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

			{#if practitioner.locations.length}
				<div class="locations">
					<h2>Cabinets</h2>
					<ul>
						{#each practitioner.locations as loc}
							<li>
								<a href="/implantations/{loc.slug}">{loc.name}</a>
								<span class="addr">{loc.address}, {loc.city}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/if}

			<ScheduleGrid
				schedules={practitioner.schedules ?? []}
				locations={practitioner.locations}
			/>

			{#if practitioner.phone || practitioner.email}
				<div class="contacts">
					<h2>Contact</h2>
					{#if practitioner.phone}
						<p><a href="tel:{practitioner.phone}">{practitioner.phone}</a></p>
					{/if}
					{#if practitioner.email}
						<p><a href="mailto:{practitioner.email}">{practitioner.email}</a></p>
					{/if}
				</div>
			{/if}

			<div class="actions">
				{#if practitioner.booking_url}
					<a
						class="btn btn-primary"
						href={practitioner.booking_url}
						target="_blank"
						rel="noopener noreferrer"
					>
						Prendre rendez-vous
					</a>
				{/if}
				<a class="btn btn-secondary" href={contactHref}>Prendre contact</a>
			</div>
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

	.locations,
	.contacts {
		margin-bottom: 1.75rem;
	}

	.locations h2,
	.contacts h2 {
		font-size: 1.15rem;
		margin-bottom: 0.65rem;
	}

	.locations ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.locations li {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.addr {
		color: var(--color-text-muted);
		font-size: 0.875rem;
	}

	.contacts p {
		margin: 0;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	@media (max-width: 800px) {
		.split {
			grid-template-columns: 1fr;
		}

		.photo-wrap {
			max-width: 320px;
		}
	}
</style>
