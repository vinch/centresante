<script lang="ts">
	import logo1 from '#lib/assets/logo1-small.webp';
	import logo2 from '#lib/assets/logo2-small.webp';

	interface Props {
		compact?: boolean;
	}

	let { compact = false }: Props = $props();
</script>

<span class={['logo', { compact }]}>
	<img src={logo1} alt="" class="mark" />
	<span class="wordmark">Centre Santé</span>
	<img src={logo2} alt="" class="mark" />
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		text-decoration: none;
		color: inherit;
		line-height: 1;
		transform-origin: left center;
		transition:
			transform 0.45s var(--ease),
			gap 0.45s var(--ease);
	}

	.mark {
		height: 58px;
		width: auto;
		display: block;
		object-fit: contain;
		transition: height 0.45s var(--ease);
	}

	.wordmark {
		font-family: var(--font-body);
		font-weight: 700;
		font-size: 1.35rem;
		letter-spacing: -0.03em;
		color: var(--color-text);
		white-space: nowrap;
		transition: font-size 0.45s var(--ease);
	}

	.compact {
		gap: 0.55rem;
		transform: scale(0.82);
	}

	@media (max-width: 768px) {
		.mark {
			height: 46px;
		}

		.wordmark {
			font-size: 1.1rem;
		}

		.logo {
			gap: 0.5rem;
		}
	}
</style>
