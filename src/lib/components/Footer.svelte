<footer class="footer">
	<div class="container footer-grid">
		<div class="brand-block">
			<p class="brand-name">Centre Santé</p>
			<p class="brand-tagline">Deux implantations, une même exigence de soin.</p>
		</div>
		<div>
			<p class="col-title">Implantations</p>
			<a href="/implantations/chapelle">Chapelle-lez-Herlaimont</a>
			<a href="/implantations/godarville">Godarville</a>
		</div>
		<div>
			<p class="col-title">Liens</p>
			<a href="/praticiens">Équipe</a>
			<a href="/contact">Contact</a>
			<a href="/legal">Mentions légales</a>
		</div>
	</div>
	<div class="container footer-bottom">
		<p>© {new Date().getFullYear()} Centre Santé</p>
	</div>
</footer>

<style>
	.footer {
		background: var(--color-primary-dark);
		color: rgba(255, 255, 255, 0.85);
		padding: 3.5rem 0 1.5rem;
		margin-top: auto;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 2rem;
		padding-bottom: 2.5rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.12);
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: 1.5rem;
		color: #fff;
		margin: 0 0 0.5rem;
	}

	.brand-tagline {
		margin: 0;
		max-width: 18rem;
		color: rgba(255, 255, 255, 0.7);
	}

	.col-title {
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: rgba(255, 255, 255, 0.55);
		margin: 0 0 0.85rem;
	}

	.footer a {
		display: block;
		color: rgba(255, 255, 255, 0.88);
		text-decoration: none;
		margin-bottom: 0.45rem;
		transition: color 0.2s ease;
	}

	.footer a:hover {
		color: #fff;
	}

	.footer-bottom {
		padding-top: 1.25rem;
		font-size: 0.875rem;
		color: rgba(255, 255, 255, 0.55);
	}

	.footer-bottom p {
		margin: 0;
	}

	@media (max-width: 768px) {
		.footer-grid {
			grid-template-columns: 1fr;
			gap: 1.75rem;
		}
	}
</style>
