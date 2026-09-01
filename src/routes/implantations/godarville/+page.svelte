<script lang="ts">
	import MapEmbed from '$lib/components/MapEmbed.svelte';
	import PractitionerCard from '$lib/components/PractitionerCard.svelte';
	import LocationPresence from '$lib/components/LocationPresence.svelte';
	import PhoneLink from '$lib/components/PhoneLink.svelte';

	let { data } = $props();
	const loc = $derived(data.location);
</script>

<svelte:head>
	<title>Centre paramédical Godarville — Rééducation périnéale & périnatale</title>
	<meta
		name="description"
		content="Centre paramédical à Godarville dédié aux femmes et aux enfants : rééducation périnéale, kinésithérapie périnatale. Rue des Communes 2 — Centre Santé."
	/>
	<meta
		name="keywords"
		content="Centre paramédical Godarville, Rééducation périnéale Godarville, Kinésithérapie périnatale Godarville, Centre Santé"
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<p class="eyebrow">{loc.focus}</p>
		<h1>{loc.name}</h1>
		<p class="addr">{loc.address}, {loc.city}</p>
	</div>
</section>

<section class="section">
	<div class="container split">
		<div>
			<h2>Le cabinet</h2>
			<p>{loc.description}</p>
			{#if loc.opening_hours}
				<p><strong>Horaires :</strong> {loc.opening_hours}</p>
			{/if}
			{#if loc.phone}
				<p><strong>Téléphone :</strong> <PhoneLink phone={loc.phone} /></p>
			{/if}
			{#if loc.email}
				<p><strong>E-mail :</strong> <a href="mailto:{loc.email}">{loc.email}</a></p>
			{/if}
			<div class="actions">
				<a class="btn btn-primary" href="/contact?cabinet={loc.slug}">Contacter ce cabinet</a>
				{#if loc.booking_url}
					<a class="btn btn-secondary" href={loc.booking_url} target="_blank" rel="noopener noreferrer"
						>Prendre rendez-vous</a
					>
				{/if}
			</div>
		</div>
		<MapEmbed embedUrl={loc.maps_embed_url} link={loc.maps_link} title={loc.name} />
	</div>
</section>

{#if data.practitioners.length}
	<section class="section team">
		<div class="container">
			<LocationPresence practitioners={data.practitioners} locationId={loc.id} />
			<h2 class="section-title">Praticiens sur place</h2>
			<div class="grid">
				{#each data.practitioners as practitioner}
					<PractitionerCard {practitioner} locationId={loc.id} />
				{/each}
			</div>
		</div>
	</section>
{/if}

<style>
	.page-hero {
		padding: 3.5rem 0 1.5rem;
		background: linear-gradient(180deg, var(--color-primary-soft), transparent);
	}
	.eyebrow {
		color: var(--color-primary);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		font-size: 0.8rem;
		margin: 0 0 0.5rem;
	}
	h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		margin-bottom: 0.5rem;
	}
	.addr {
		color: var(--color-text-muted);
		margin: 0;
	}
	.split {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2.5rem;
		align-items: start;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.5rem;
	}
	.team {
		background: var(--color-bg-alt);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1.25rem;
	}
	@media (max-width: 800px) {
		.split {
			grid-template-columns: 1fr;
		}
	}
</style>
