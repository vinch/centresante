<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { page } from '$app/stores';

	let { children } = $props();

	const isAdmin = $derived($page.url.pathname.startsWith('/admin'));
</script>

<svelte:head>
	<title>Centre Santé — Kinésithérapie & centre paramédical</title>
	<meta
		name="description"
		content="Centre Santé : kinésithérapie sportive à Chapelle-lez-Herlaimont et centre paramédical femmes & enfants à Godarville."
	/>
	<meta
		name="keywords"
		content="Centre Santé, Kinésithérapeute Chapelle-lez-Herlaimont, Kiné sportive Chapelle-lez-Herlaimont, Centre paramédical Godarville, Rééducation périnéale Godarville, Kinésithérapie périnatale Godarville"
	/>
	<meta name="author" content="Centre Santé" />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://www.centresante.be{$page.url.pathname}" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://www.centresante.be{$page.url.pathname}" />
	<meta property="og:title" content="Centre Santé" />
	<meta
		property="og:description"
		content="Deux implantations en Hainaut : kinésithérapie sportive et centre paramédical dédié aux femmes et aux enfants."
	/>
	<meta property="og:image" content="https://www.centresante.be/og.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{#if isAdmin}
	{@render children()}
{:else}
	<div class="site">
		<Header />
		<main class="main">
			{@render children()}
		</main>
		<Footer />
	</div>
{/if}

<style>
	.site {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.main {
		flex: 1;
		padding-top: var(--header-height);
	}
</style>
