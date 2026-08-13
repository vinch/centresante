<script lang="ts">
</script>

<svelte:head>
	<title>Mentions légales — Centre Santé</title>
	<meta name="description" content="Mentions légales, confidentialité et cookies — Centre Santé." />
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="legal">
	<div class="container">
		<nav class="nav">
			<a href="#mentions-legales">Mentions légales</a>
			<span>·</span>
			<a href="#politique-confidentialite">Confidentialité</a>
			<span>·</span>
			<a href="#politique-cookies">Cookies</a>
		</nav>

		<section id="mentions-legales" class="block">
			<h1>Mentions légales</h1>
			<h2>Éditeur du site</h2>
			<p>
				<strong>Centre Santé</strong><br />
				Chapelle-lez-Herlaimont — Clos du Chêne au Bois 8, 7160<br />
				Godarville — Rue des Communes 2, 7160<br />
				E-mail : <a href="mailto:info@centresante.be">info@centresante.be</a>
			</p>
			<p class="note">
				Les informations légales précises (raison sociale, BCE, responsable de publication) seront
				complétées avant la mise en ligne définitive.
			</p>
			<h2>Hébergement</h2>
			<p>
				Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA
				91723, États-Unis.
			</p>
		</section>

		<section id="politique-confidentialite" class="block">
			<h2>Politique de confidentialité</h2>
			<p>
				Les données collectées via le formulaire de contact (nom, prénom, téléphone, e-mail, message,
				cabinet) sont utilisées uniquement pour traiter votre demande. Elles ne sont pas vendues à des
				tiers.
			</p>
			<p>
				Vous pouvez exercer vos droits d'accès, de rectification ou de suppression en nous contactant
				à <a href="mailto:info@centresante.be">info@centresante.be</a>.
			</p>
		</section>

		<section id="politique-cookies" class="block">
			<h2>Politique de cookies</h2>
			<p>
				Ce site utilise des cookies techniques nécessaires au fonctionnement (session d'administration)
				et éventuellement des cookies de mesure d'audience. Aucun cookie publicitaire n'est déposé sans
				consentement.
			</p>
		</section>
	</div>
</section>

<style>
	.legal {
		padding: 3rem 0 5rem;
	}
	.nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 2rem;
		color: var(--color-text-muted);
	}
	.nav a {
		color: var(--color-primary);
		text-decoration: none;
		font-weight: 500;
	}
	.block {
		margin-bottom: 3rem;
		max-width: 42rem;
	}
	h1 {
		font-size: 2rem;
	}
	h2 {
		font-size: 1.25rem;
		margin-top: 1.5rem;
	}
	.note {
		background: var(--color-primary-soft);
		padding: 0.85rem 1rem;
		border-radius: var(--radius);
		font-size: 0.9rem;
	}
</style>
