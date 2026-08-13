<script lang="ts">
	import { page } from '$app/stores';
	import Logo from '$lib/components/Logo.svelte';

	interface Props {
		variant?: 'full' | 'simple';
	}

	let { variant = 'full' }: Props = $props();

	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);

	const links = [
		{ href: '/', label: 'Accueil' },
		{ href: '/implantations', label: 'Implantations' },
		{ href: '/praticiens', label: 'Équipe' },
		{ href: '/contact', label: 'Contact' }
	];

	function isActive(href: string) {
		if (href === '/') return $page.url.pathname === '/';
		return $page.url.pathname.startsWith(href);
	}

	$effect(() => {
		const onScroll = () => {
			isScrolled = window.scrollY > 40;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header class="header" class:scrolled={isScrolled} class:simple={variant === 'simple'}>
	<div class="header-inner container">
		<a href="/" class="brand" aria-label="Centre Santé — Accueil">
			<Logo compact={isScrolled} />
		</a>

		{#if variant === 'full'}
			<nav class="nav desktop" aria-label="Navigation principale">
				{#each links as link}
					<a href={link.href} class="nav-link" class:active={isActive(link.href)}>{link.label}</a>
				{/each}
			</nav>
			<button
				class="hamburger"
				type="button"
				aria-label="Menu"
				aria-expanded={mobileMenuOpen}
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				<span></span><span></span><span></span>
			</button>
		{:else}
			<a href="/" class="back">← Retour</a>
		{/if}
	</div>

	{#if variant === 'full' && mobileMenuOpen}
		<nav class="mobile-nav" aria-label="Navigation mobile">
			{#each links as link}
				<a
					href={link.href}
					class="mobile-link"
					class:active={isActive(link.href)}
					onclick={() => (mobileMenuOpen = false)}
				>
					{link.label}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<style>
	.header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 1000;
		height: var(--header-height);
		background: rgba(247, 249, 251, 0.88);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid transparent;
		transition:
			height 0.45s var(--ease),
			background 0.45s var(--ease),
			border-color 0.45s var(--ease),
			box-shadow 0.45s var(--ease);
	}

	.header.scrolled {
		height: 80px;
		background: rgba(255, 255, 255, 0.95);
		border-bottom-color: var(--color-border);
		box-shadow: 0 8px 24px rgba(28, 42, 51, 0.06);
	}

	.header-inner {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.brand {
		display: flex;
		align-items: center;
		text-decoration: none;
		color: inherit;
	}

	.nav {
		display: flex;
		gap: 0.25rem;
	}

	.nav-link {
		color: var(--color-text);
		text-decoration: none;
		padding: 0.5rem 0.9rem;
		font-weight: 500;
		font-size: 0.95rem;
		border-radius: var(--radius);
		transition: color 0.2s ease, background 0.2s ease;
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--color-primary);
		background: var(--color-primary-soft);
	}

	.back {
		color: var(--color-text);
		text-decoration: none;
		font-weight: 500;
	}

	.back:hover {
		color: var(--color-primary);
	}

	.hamburger {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: none;
		padding: 0.4rem;
		cursor: pointer;
	}

	.hamburger span {
		display: block;
		width: 22px;
		height: 2px;
		background: var(--color-text);
		border-radius: 2px;
		transition: transform 0.25s ease, opacity 0.25s ease;
	}

	.hamburger[aria-expanded='true'] span:nth-child(1) {
		transform: translateY(7px) rotate(45deg);
	}
	.hamburger[aria-expanded='true'] span:nth-child(2) {
		opacity: 0;
	}
	.hamburger[aria-expanded='true'] span:nth-child(3) {
		transform: translateY(-7px) rotate(-45deg);
	}

	.mobile-nav {
		display: none;
		flex-direction: column;
		background: var(--color-surface);
		border-bottom: 1px solid var(--color-border);
		padding: 0.5rem 0 1rem;
	}

	.mobile-link {
		padding: 0.9rem 1.25rem;
		color: var(--color-text);
		text-decoration: none;
		font-weight: 500;
	}

	.mobile-link.active,
	.mobile-link:hover {
		color: var(--color-primary);
		background: var(--color-primary-soft);
	}

	@media (max-width: 768px) {
		.desktop {
			display: none;
		}
		.hamburger {
			display: flex;
		}
		.mobile-nav {
			display: flex;
		}
	}
</style>
