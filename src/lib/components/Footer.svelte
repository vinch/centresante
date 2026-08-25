<footer class="footer">
	<div class="container footer-grid">
		<div class="brand-block">
			<p class="brand-name">Centre Santé</p>
			<p class="brand-tagline">Deux implantations, une même exigence de soin.</p>
			<div class="socials">
				<a
					class="social"
					href="https://www.facebook.com/centresantechapellemonceau"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Facebook"
				>
					<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
						<path
							fill="currentColor"
							d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.4-3.69 3.56-3.69 1.03 0 2.11.19 2.11.19v2.33h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.91h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z"
						/>
					</svg>
				</a>
				<a
					class="social"
					href="https://instagram.com/centre.sante/"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Instagram"
				>
					<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
						<path
							fill="currentColor"
							d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
						/>
					</svg>
				</a>
			</div>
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

	.socials {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin-top: 1.1rem;
	}

	.footer a.social {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		margin: 0;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.25);
		color: rgba(255, 255, 255, 0.9);
		transition:
			color 0.2s ease,
			background 0.2s ease,
			border-color 0.2s ease;
	}

	.footer a.social:hover {
		color: #fff;
		background: rgba(255, 255, 255, 0.12);
		border-color: rgba(255, 255, 255, 0.45);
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
