<script lang="ts">
	import PractitionerCard from '#lib/components/PractitionerCard.svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	let { data } = $props();

	const activeCabinet = $derived(page.url.searchParams.get('cabinet') || 'all');
	const location = $derived(data.locations.find((l) => l.slug === activeCabinet));
	const practitioners = $derived(
		location
			? data.practitioners.filter((p) => p.locations.some((l) => l.id === location.id))
			: data.practitioners
	);

	function filter(slug: string) {
		const q = slug === 'all' ? '/praticiens' : `/praticiens?cabinet=${slug}`;
		goto(q);
	}
</script>

<svelte:head>
	<title>Notre équipe — Centre Santé</title>
	<meta
		name="description"
		content="Découvrez les praticiens du Centre Santé à Chapelle-lez-Herlaimont et Godarville : kinésithérapeutes et spécialistes paramédicaux."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<h1>Notre équipe</h1>
		<p>Des praticiens à votre écoute sur nos deux implantations.</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="filters" role="tablist" aria-label="Filtrer par cabinet">
			<button
				type="button"
				class={['filter', { active: activeCabinet === 'all' }]}
				onclick={() => filter('all')}
			>
				Tous
			</button>
			{#each data.locations as loc}
				<button
					type="button"
					class={['filter', { active: activeCabinet === loc.slug }]}
					onclick={() => filter(loc.slug)}
				>
					{loc.name}
				</button>
			{/each}
		</div>

		{#if practitioners.length === 0}
			<p class="empty">
				L'équipe sera bientôt présentée ici. En attendant,
				<a href="/contact">contactez-nous</a>.
			</p>
		{:else}
			<div class="grid">
				{#each practitioners as practitioner (practitioner.id)}
					<PractitionerCard {practitioner} />
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.page-hero {
		padding: 3.5rem 0 1rem;
		background: linear-gradient(180deg, var(--color-primary-soft), transparent);
	}
	.page-hero h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		margin-bottom: 0.5rem;
	}
	.page-hero p {
		color: var(--color-text-muted);
		margin: 0;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 2rem;
	}
	.filter {
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		color: var(--color-text);
		padding: 0.55rem 1rem;
		border-radius: var(--radius);
		cursor: pointer;
		font-weight: 500;
	}
	.filter.active,
	.filter:hover {
		background: var(--color-primary);
		border-color: var(--color-primary);
		color: #fff;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1.25rem;
	}
	.empty {
		color: var(--color-text-muted);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		padding: 2rem;
	}
</style>
