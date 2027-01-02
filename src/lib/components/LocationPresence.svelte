<script lang="ts">
	import type { PractitionerWithLocation } from '#lib/types/practitioner.ts';
	import { WEEKDAYS, PERIODS, practitionersAt, hasAnySchedule } from '#lib/schedule.ts';

	interface Props {
		practitioners: PractitionerWithLocation[];
		locationId: string;
	}

	let { practitioners, locationId }: Props = $props();

	const visible = $derived(
		practitioners.filter((p) => hasAnySchedule(p.schedules ?? [], locationId))
	);

	function names(day: number, period: (typeof PERIODS)[number]['value']) {
		return practitionersAt(practitioners, locationId, day, period);
	}
</script>

{#if visible.length}
	<section class="presence" aria-label="Présences de la semaine">
		<h2 class="section-title">Présences</h2>
		<p class="hint">Créneaux habituels — sur rendez-vous.</p>

		<div class="table-wrap">
			<table class="table">
				<thead>
					<tr>
						<th></th>
						{#each WEEKDAYS as day}
							<th>{day.short}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each PERIODS as period}
						<tr>
							<th scope="row">{period.label}</th>
							{#each WEEKDAYS as day}
								{const people = $derived(names(day.value, period.value))}
								<td>
									{#if people.length}
										<ul>
											{#each people as p}
												<li>{p.first_name} {p.last_name[0]}.</li>
											{/each}
										</ul>
									{:else}
										<span class="empty">—</span>
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div class="list">
			{#each WEEKDAYS as day}
				{const morning = $derived(names(day.value, 'morning'))}
				{const afternoon = $derived(names(day.value, 'afternoon'))}
				{#if morning.length || afternoon.length}
					<div class="day">
						<h3>{day.full}</h3>
						<p>
							<strong>Matin :</strong>
							{morning.length
								? morning.map((p) => `${p.first_name} ${p.last_name}`).join(', ')
								: '—'}
						</p>
						<p>
							<strong>Après-midi :</strong>
							{afternoon.length
								? afternoon.map((p) => `${p.first_name} ${p.last_name}`).join(', ')
								: '—'}
						</p>
					</div>
				{/if}
			{/each}
		</div>
	</section>
{/if}

<style>
	.presence {
		margin: 0 0 2.75rem;
	}

	.hint {
		color: var(--color-text-muted);
		margin: -0.5rem 0 1.25rem;
		font-size: 0.9rem;
	}

	.table-wrap {
		overflow-x: auto;
		background: var(--color-surface);
		border: 1px solid var(--color-border);
	}

	.table {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		min-width: 640px;
		font-size: 0.85rem;
	}

	th,
	td {
		padding: 0.7rem 0.4rem;
		border-bottom: 1px solid var(--color-border);
		text-align: left;
		vertical-align: top;
		word-break: break-word;
	}

	thead th {
		background: var(--color-primary-soft);
		color: var(--color-primary-dark);
		font-weight: 600;
		text-align: center;
	}

	thead th:first-child,
	tbody th {
		width: 7rem;
	}

	tbody th {
		color: var(--color-primary-dark);
		background: var(--color-bg-alt);
	}

	td {
		text-align: center;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.empty {
		color: var(--color-text-muted);
	}

	.list {
		display: none;
	}

	.day {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		padding: 0.9rem 1rem;
		margin-bottom: 0.5rem;
	}

	.day h3 {
		font-size: 1rem;
		margin: 0 0 0.35rem;
	}

	.day p {
		margin: 0.15rem 0;
		font-size: 0.9rem;
	}

	@media (max-width: 720px) {
		.table-wrap {
			display: none;
		}
		.list {
			display: block;
		}
	}
</style>
