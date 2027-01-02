<script lang="ts">
	import type { BookingMethod } from '#lib/booking.ts';
	import { portal } from '#lib/attachments/portal.ts';

	interface Props {
		practitionerName: string;
		methods: BookingMethod[];
		onclose: () => void;
	}

	let { practitionerName, methods, onclose }: Props = $props();

	$effect(() => {
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = '';
		};
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') onclose();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
<div class="overlay" {@attach portal} onclick={onclose}>
	<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
	<div
		class="modal"
		role="dialog"
		aria-modal="true"
		aria-labelledby="booking-modal-title"
		onclick={(e) => e.stopPropagation()}
	>
		<h2 id="booking-modal-title">Pour prendre rendez-vous avec {practitionerName}</h2>
		<ul class="methods">
			{#each methods as method}
				<li>
					<a
						href={method.href}
						target={method.type === 'url' ? '_blank' : undefined}
						rel={method.type === 'url' ? 'noopener noreferrer' : undefined}
						onclick={() => onclose()}
					>
						{method.prefix}<strong>{method.highlight}</strong>
					</a>
				</li>
			{/each}
		</ul>
		<div class="modal-actions">
			<button type="button" class="ghost" onclick={onclose}>Fermer</button>
		</div>
	</div>
</div>

<style>
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(15, 79, 110, 0.45);
		display: grid;
		place-items: center;
		z-index: 2000;
		padding: 1rem;
	}

	.modal {
		background: var(--color-surface);
		border-radius: var(--radius);
		padding: 1.5rem;
		width: min(100%, 480px);
		max-height: 90vh;
		overflow: auto;
		box-shadow: 0 20px 50px rgba(26, 111, 154, 0.15);
	}

	h2 {
		font-size: 1.25rem;
		margin: 0 0 1.25rem;
	}

	.methods {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.methods a {
		display: block;
		padding: 0.85rem 1rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		color: var(--color-text);
		text-decoration: none;
		transition:
			border-color 0.2s var(--ease),
			background 0.2s var(--ease);
	}

	.methods a:hover {
		border-color: var(--color-primary);
		background: var(--color-primary-soft);
		color: var(--color-primary-dark);
	}

	.methods strong {
		font-weight: 600;
	}

	.modal-actions {
		display: flex;
		justify-content: flex-end;
		margin-top: 1.25rem;
	}

	.ghost {
		background: none;
		border: none;
		color: var(--color-text-muted);
		cursor: pointer;
		font: inherit;
		padding: 0.5rem 0.75rem;
	}

	.ghost:hover {
		color: var(--color-primary);
	}
</style>
