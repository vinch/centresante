<script lang="ts">
	import ContactForm from '$lib/components/ContactForm.svelte';
	import MapEmbed from '$lib/components/MapEmbed.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Contact — Centre Santé</title>
	<meta
		name="description"
		content="Contactez le Centre Santé à Chapelle-lez-Herlaimont ou Godarville. Formulaire, adresses et cartes Google Maps."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<h1>Contact</h1>
		<p>Écrivez-nous : nous vous orientons vers le bon cabinet.</p>
	</div>
</section>

<section class="section">
	<div class="container split">
		<div class="form-wrap">
			<h2>Formulaire</h2>
			<ContactForm
				locations={data.locations}
				defaultCabinet={data.defaultCabinet}
				defaultMessage={data.defaultMessage}
				{form}
			/>
		</div>
		<div class="maps">
			<h2>Nos adresses</h2>
			{#each data.locations as loc}
				<div class="map-block">
					<h3>{loc.name}</h3>
					<p>{loc.address}<br />{loc.city}</p>
					<MapEmbed embedUrl={loc.maps_embed_url} link={loc.maps_link} title={loc.name} />
				</div>
			{/each}
		</div>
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
	.split {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: start;
	}
	.form-wrap,
	.maps {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		padding: 1.75rem;
	}
	.map-block {
		margin-bottom: 1.75rem;
	}
	.map-block h3 {
		font-size: 1.15rem;
		margin-bottom: 0.35rem;
	}
	.map-block p {
		color: var(--color-text-muted);
		font-size: 0.95rem;
	}
	@media (max-width: 900px) {
		.split {
			grid-template-columns: 1fr;
		}
	}
</style>
