<script lang="ts">
	import logo1 from '#lib/assets/logo1-large.webp';
	import logo2 from '#lib/assets/logo2-large.webp';
	import LocationCard from '#lib/components/LocationCard.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Centre Santé — Soins paramédicaux à Chapelle & Godarville</title>
	<meta
		name="description"
		content="Centre Santé : kinésithérapie sportive à Chapelle-lez-Herlaimont et centre paramédical femmes & enfants à Godarville. Découvrez l'équipe et prenez contact."
	/>
</svelte:head>

<JsonLd locations={data.locations} />

<section class="hero">
	<div class="hero-bg" aria-hidden="true"></div>
	<div class="container hero-grid">
		<div class="hero-content">
			<p class="eyebrow">Chapelle-lez-Herlaimont · Godarville</p>
			<h1>Des soins paramédicaux accessibles, à deux pas de chez vous</h1>
			<p class="lead">
				Kinésithérapie sportive et générale d’un côté, centre dédié aux femmes et aux enfants de
				l’autre — une même exigence de soin.
			</p>
			<div class="cta">
				<a class="btn btn-primary" href="/contact">Nous contacter</a>
				<a class="btn btn-ghost" href="/praticiens">Découvrir l'équipe</a>
			</div>
		</div>

		<div class="hero-visual">
			<div class="col col-left">
				<img src={logo1} alt="" class="hex" />
				<a class="float" href="/implantations/chapelle">
					<span>Chapelle</span>
					<strong>Kiné sportive &amp; générale</strong>
				</a>
			</div>
			<div class="col col-right">
				<a class="float" href="/implantations/godarville">
					<span>Godarville</span>
					<strong>Femmes &amp; enfants</strong>
				</a>
				<img src={logo2} alt="" class="hex" />
			</div>
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<h2 class="section-title">Nos implantations</h2>
		<p class="section-lead">Choisissez le cabinet le plus adapté à vos besoins.</p>
		<div class="loc-grid">
			{#each data.locations as location, i}
				<div style="animation-delay: {i * 0.12}s">
					<LocationCard {location} />
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section gallery-section">
	<div class="container">
		<h2 class="section-title">L'ambiance des cabinets</h2>
		<p class="section-lead">Des espaces pensés pour vous accueillir en toute sérénité.</p>
		<div class="gallery">
			{#each [1, 2, 3, 4] as n, i}
				<div class="gallery-item" style="animation-delay: {0.1 + i * 0.08}s">
					<img
						src="/gallery/{n}.jpg"
						alt="Ambiance cabinet Centre Santé — photo {n}"
						class="gallery-img"
						loading="lazy"
						width="1600"
						height="900"
					/>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section cta-band">
	<div class="container band">
		<div class="band-copy">
			<h2>Une question ? Un rendez-vous ?</h2>
			<p>Notre équipe vous répond et vous oriente vers le bon praticien.</p>
		</div>
		<a class="btn btn-primary" href="/contact">Formulaire de contact</a>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: calc(100vh - var(--header-height));
		display: flex;
		align-items: center;
		padding: 3.5rem 0;
		overflow: hidden;
		color: #fff;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse at 78% 42%, rgba(255, 255, 255, 0.22), transparent 42%),
			linear-gradient(115deg, #0d4763 0%, #1a6f9a 52%, #4aa3c7 100%);
	}

	.hero-grid {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(280px, 0.95fr);
		align-items: center;
		gap: 3rem;
	}

	.hero-content {
		animation: fadeUp 0.9s var(--ease) both;
	}

	@keyframes fadeUp {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.eyebrow {
		margin: 0 0 0.85rem;
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.72);
	}

	h1 {
		font-size: clamp(2rem, 4.2vw, 3.15rem);
		letter-spacing: -0.03em;
		color: #fff;
		margin: 0 0 1.1rem;
		max-width: 14ch;
	}

	.hero-visual {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.25rem 1.5rem;
		align-items: start;
		animation: fadeUp 1s var(--ease) 0.12s both;
	}

	.col {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.85rem;
	}

	.col-right {
		margin-top: 7.5rem;
	}

	.hex {
		height: min(34vh, 260px);
		width: auto;
		max-width: 100%;
		object-fit: contain;
		align-self: center;
		filter: drop-shadow(0 18px 36px rgba(8, 40, 58, 0.28));
	}

	.float {
		background: rgba(255, 255, 255, 0.94);
		color: var(--color-text);
		padding: 0.75rem 1rem;
		border-radius: var(--radius);
		box-shadow: 0 12px 32px rgba(8, 40, 58, 0.16);
		width: 13.5rem;
		max-width: 100%;
		align-self: center;
		text-align: center;
		box-sizing: border-box;
		text-decoration: none;
		transition:
			transform 0.25s var(--ease),
			box-shadow 0.25s var(--ease);
	}

	.float:hover {
		transform: translateY(-2px);
		box-shadow: 0 16px 36px rgba(8, 40, 58, 0.22);
	}

	.float span {
		display: block;
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-primary);
		margin-bottom: 0.15rem;
	}

	.float strong {
		font-size: 0.92rem;
		font-weight: 650;
	}

	.lead {
		color: rgba(255, 255, 255, 0.82);
		font-size: 1.05rem;
		margin-bottom: 2rem;
		max-width: 32rem;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.loc-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem;
	}

	.gallery-section {
		background: var(--color-bg-alt);
	}

	.gallery {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.85rem;
	}

	.gallery-item {
		animation: fadeUp 0.7s var(--ease) both;
	}

	.gallery-img {
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		background: var(--color-bg-alt);
	}

	.cta-band {
		padding-top: 4rem;
		padding-bottom: 4rem;
	}

	.band {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		padding: 2.5rem;
	}

	.band-copy {
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.band-copy h2,
	.band-copy p {
		margin: 0;
	}

	.band-copy h2 {
		margin-bottom: 0.4rem;
		font-size: 1.5rem;
	}

	.band-copy p {
		color: var(--color-text-muted);
	}

	@media (max-width: 900px) {
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.hero-visual {
			max-width: 100%;
			gap: 0.75rem 0.85rem;
		}

		.float {
			width: 100%;
		}

		.loc-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (max-width: 640px) {
		.hero {
			min-height: auto;
			padding: 2.5rem 0 3rem;
		}

		.hero-grid {
			gap: 1.75rem;
		}

		h1 {
			max-width: none;
		}

		.col-right {
			margin-top: 3.5rem;
		}

		.hex {
			height: 150px;
		}

		.loc-grid,
		.gallery {
			grid-template-columns: 1fr;
		}
		.band {
			flex-direction: column;
			align-items: flex-start;
			padding: 2rem 1.5rem;
		}
	}
</style>
