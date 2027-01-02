<script lang="ts">
	import LocationCard from '#lib/components/LocationCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Nos implantations — Centre Santé</title>
	<meta
		name="description"
		content="Centre Santé à Chapelle-lez-Herlaimont (kinésithérapie sportive) et Godarville (centre paramédical femmes & enfants)."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<h1>Nos implantations</h1>
		<p>Deux cabinets, une même exigence de qualité et d'écoute.</p>
	</div>
</section>

<section class="section">
	<div class="container grid">
		{#each data.locations as location}
			<LocationCard {location} />
		{/each}
	</div>
</section>

<style>
	.page-hero {
		padding: 3.5rem 0 1rem;
		background:
			linear-gradient(180deg, var(--color-primary-soft), transparent);
	}

	.page-hero h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		margin-bottom: 0.5rem;
	}

	.page-hero p {
		color: var(--color-text-muted);
		margin: 0;
		font-size: 1.1rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem;
	}

	@media (max-width: 768px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
