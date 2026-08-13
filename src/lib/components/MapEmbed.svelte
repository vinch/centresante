<script lang="ts">
	interface Props {
		embedUrl: string | null;
		link: string | null;
		title: string;
	}

	let { embedUrl, link, title }: Props = $props();

	function toEmbed(src: string | null, mapsLink: string | null): string | null {
		if (src) return src;
		if (!mapsLink) return null;
		try {
			const url = new URL(mapsLink);
			const q = url.searchParams.get('query') || url.searchParams.get('q');
			if (q) {
				return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=fr&z=16&output=embed`;
			}
		} catch {
			return null;
		}
		return null;
	}

	const src = $derived(toEmbed(embedUrl, link));
</script>

<div class="map">
	{#if src}
		<iframe
			title="Carte — {title}"
			{src}
			loading="lazy"
			referrerpolicy="no-referrer-when-downgrade"
			allowfullscreen
		></iframe>
	{:else if link}
		<a class="fallback" href={link} target="_blank" rel="noopener noreferrer">
			Ouvrir {title} dans Google Maps
		</a>
	{:else}
		<p class="fallback">Carte bientôt disponible</p>
	{/if}
</div>

<style>
	.map {
		width: 100%;
		aspect-ratio: 16 / 10;
		background: var(--color-bg-alt);
		border: 1px solid var(--color-border);
		overflow: hidden;
	}

	iframe {
		width: 100%;
		height: 100%;
		border: 0;
	}

	.fallback {
		display: grid;
		place-items: center;
		height: 100%;
		min-height: 220px;
		color: var(--color-primary);
		text-decoration: none;
		font-weight: 600;
		padding: 1.5rem;
		text-align: center;
	}
</style>
