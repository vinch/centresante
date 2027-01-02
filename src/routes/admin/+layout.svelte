<script lang="ts">
	import { page } from '$app/state';
	import { createClient } from '#lib/supabase/client.ts';
	import { onMount } from 'svelte';

	let { data, children } = $props();
	let supabase = createClient();
	let liveSession = $state<typeof data.session | undefined>(undefined);
	let mobileMenuOpen = $state(false);

	onMount(() => {
		liveSession = data.session;
		supabase.auth.onAuthStateChange((_event, newSession) => {
			liveSession = newSession;
		});
	});

	const activeSession = $derived(liveSession === undefined ? data.session : liveSession);

	async function handleSignOut() {
		await supabase.auth.signOut();
		window.location.href = '/admin/login';
	}
</script>

{#if activeSession || page.url.pathname === '/admin/login'}
	<div class="admin-layout">
		{#if activeSession && page.url.pathname !== '/admin/login'}
			<nav class="admin-nav">
				<div class="admin-nav-container">
					<a href="/" class="admin-logo">Centre Santé</a>
					<div class="admin-nav-links desktop-nav">
						<a
							href="/admin/praticiens"
							class={{
								active:
									page.url.pathname.startsWith('/admin/praticiens') || page.url.pathname === '/admin'
							}}
						>
							Praticiens
						</a>
						<a
							href="/admin/implantations"
							class={{ active: page.url.pathname.startsWith('/admin/implantations') }}
						>
							Implantations
						</a>
					</div>
					<div class="admin-nav-right">
						<button class="admin-signout desktop-signout" onclick={handleSignOut}>Déconnexion</button>
						<button
							class="hamburger"
							onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
							aria-label="Menu"
						>
							<span></span><span></span><span></span>
						</button>
					</div>
				</div>
				{#if mobileMenuOpen}
					<div class="mobile-menu">
						<a href="/admin/praticiens" onclick={() => (mobileMenuOpen = false)}>Praticiens</a>
						<a href="/admin/implantations" onclick={() => (mobileMenuOpen = false)}>Implantations</a>
						<button class="admin-signout" onclick={handleSignOut}>Déconnexion</button>
					</div>
				{/if}
			</nav>
		{/if}
		<main class={['admin-main', { 'has-padding': activeSession && page.url.pathname !== '/admin/login' }]}>
			{@render children()}
		</main>
	</div>
{/if}

<style>
	:global(body) {
		margin: 0;
	}

	.admin-layout {
		min-height: 100vh;
		background: #f0f4f7;
		font-family: var(--font-body, system-ui, sans-serif);
	}

	.admin-nav {
		background: var(--color-primary-dark, #0f4f6e);
		color: #fff;
		padding: 1rem 0;
	}

	.admin-nav-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2rem;
	}

	.admin-logo {
		font-family: var(--font-display, Georgia, serif);
		font-size: 1.35rem;
		font-weight: 600;
		color: #fff;
		text-decoration: none;
	}

	.admin-nav-links {
		display: flex;
		gap: 1rem;
		flex: 1;
		justify-content: center;
	}

	.admin-nav-links a {
		color: #fff;
		text-decoration: none;
		padding: 0.5rem 1rem;
		border-radius: 4px;
	}

	.admin-nav-links a:hover,
	.admin-nav-links a.active {
		background: rgba(255, 255, 255, 0.15);
	}

	.admin-nav-right {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.admin-signout {
		background: none;
		border: 1px solid rgba(255, 255, 255, 0.5);
		color: #fff;
		padding: 0.5rem 1rem;
		border-radius: 4px;
		cursor: pointer;
	}

	.hamburger {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0.25rem;
	}

	.hamburger span {
		width: 22px;
		height: 2px;
		background: #fff;
	}

	.mobile-menu {
		display: none;
		flex-direction: column;
		padding: 1rem 2rem;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
	}

	.mobile-menu a,
	.mobile-menu button {
		color: #fff;
		text-decoration: none;
		padding: 0.85rem 0;
		background: none;
		border: none;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		text-align: left;
		cursor: pointer;
		font: inherit;
	}

	.admin-main.has-padding {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	@media (max-width: 768px) {
		.desktop-nav,
		.desktop-signout {
			display: none;
		}
		.hamburger {
			display: flex;
		}
		.mobile-menu {
			display: flex;
		}
		.admin-main.has-padding {
			padding: 1rem;
		}
	}
</style>
