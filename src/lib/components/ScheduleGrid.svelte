<script lang="ts">
	import type { PractitionerSchedule } from '$lib/types/practitioner';
	import type { Location } from '$lib/types/location';
	import { WEEKDAYS, PERIODS, hasSlot, hasAnySchedule } from '$lib/schedule';

	interface Props {
		schedules: PractitionerSchedule[];
		locations?: Location[];
		locationId?: string;
	}

	let { schedules, locations = [], locationId }: Props = $props();

	const groups = $derived.by(() => {
		if (locationId) {
			return hasAnySchedule(schedules, locationId)
				? [{ id: locationId, name: '', slots: schedules }]
				: [];
		}
		const ids = [...new Set(schedules.map((s) => s.location_id))];
		return ids
			.map((id) => {
				const loc = locations.find((l) => l.id === id);
				return {
					id,
					name: loc?.name ?? '',
					slots: schedules.filter((s) => s.location_id === id)
				};
			})
			.filter((g) => g.slots.length > 0);
	});
</script>

{#if groups.length}
	<div class="schedules">
		{#each groups as group}
			<div class="block">
				{#if group.name && groups.length > 1}
					<p class="loc">{group.name}</p>
				{/if}
				<table class="grid">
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
								<th scope="row">{period.short}</th>
								{#each WEEKDAYS as day}
									{@const on = hasSlot(group.slots, day.value, period.value, group.id)}
									<td class:on title={on ? `${day.full} ${period.label}` : undefined}>
										{#if on}
											<span class="sr-only">{day.full} {period.label}</span>
										{/if}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/each}
	</div>
{/if}

<style>
	.schedules {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		margin: 0.35rem 0 0.15rem;
	}

	.loc {
		margin: 0 0 0.2rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--color-primary-dark);
	}

	.grid {
		width: 100%;
		border-collapse: collapse;
		table-layout: fixed;
		font-size: 0.68rem;
	}

	th,
	td {
		padding: 0.2rem 0.1rem;
		text-align: center;
		font-weight: 500;
		color: var(--color-text-muted);
	}

	th:first-child,
	td:first-child {
		text-align: left;
		width: 2.4rem;
		padding-left: 0;
	}

	td {
		height: 1.15rem;
	}

	td.on {
		background: var(--color-primary-soft);
		box-shadow: inset 0 0 0 1px rgba(26, 111, 154, 0.18);
	}

	td.on::after {
		content: '';
		display: block;
		width: 0.45rem;
		height: 0.45rem;
		margin: 0 auto;
		border-radius: 50%;
		background: var(--color-primary);
	}
</style>
