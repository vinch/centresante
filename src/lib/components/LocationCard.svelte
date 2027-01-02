<script lang="ts">
	import type { Location } from '#lib/types/location.ts';

	interface Props {
		location: Location;
	}

	let { location }: Props = $props();
</script>

<article class="card">
	<p class="eyebrow">{location.focus}</p>
	<h3>{location.name}</h3>
	<p class="address">{location.address}<br />{location.city}</p>
	<p class="desc">{location.description}</p>
	<a class="btn btn-secondary" href="/implantations/{location.slug}">Découvrir</a>
</article>

<style>
	.card {
		background: var(--color-surface);
		padding: 2rem 1.75rem;
		border: 1px solid var(--color-border);
		height: 100%;
		display: flex;
		flex-direction: column;
		animation: rise 0.7s var(--ease) both;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.eyebrow {
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-primary);
		font-weight: 600;
		margin: 0 0 0.6rem;
	}

	h3 {
		font-size: 1.45rem;
		margin-bottom: 0.75rem;
	}

	.address {
		color: var(--color-text-muted);
		font-size: 0.95rem;
		margin-bottom: 1rem;
	}

	.desc {
		flex: 1;
		color: var(--color-text-muted);
		margin-bottom: 1.5rem;
	}

	.btn {
		align-self: flex-start;
	}
</style>
