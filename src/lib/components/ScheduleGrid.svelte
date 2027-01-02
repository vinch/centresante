<script lang="ts">
	import type { PractitionerSchedule } from '#lib/types/practitioner.ts';
	import type { Location } from '#lib/types/location.ts';
	import { hasAnySchedule, scheduleRowsByDay, schedulesForLocation } from '#lib/schedule.ts';

	interface Props {
		schedules: PractitionerSchedule[];
		locations?: Location[];
		locationId?: string;
	}

	let { schedules, locations = [], locationId }: Props = $props();

	const groups = $derived.by(() => {
		if (locationId) {
			const slots = schedulesForLocation(schedules, locationId);
			if (!hasAnySchedule(schedules, locationId)) return [];
			const loc = locations.find((l) => l.id === locationId);
			return [
				{
					id: locationId,
					name: loc?.name ?? '',
					rows: scheduleRowsByDay(slots)
				}
			];
		}
		const scheduledIds = new Set(schedules.map((s) => s.location_id));
		const orderedIds = [
			...locations.map((l) => l.id).filter((id) => scheduledIds.has(id)),
			...[...scheduledIds].filter((id) => !locations.some((l) => l.id === id))
		];
		return orderedIds
			.map((id) => {
				const loc = locations.find((l) => l.id === id);
				const slots = schedules.filter((s) => s.location_id === id);
				return {
					id,
					name: loc?.name ?? '',
					rows: scheduleRowsByDay(slots)
				};
			})
			.filter((g) => g.rows.length);
	});
</script>

{#if groups.length}
	<div class="schedules">
		{#each groups as group}
			<section class="group">
				{#if group.name}
					<p class="loc">
						<svg
							class="pin"
							viewBox="0 0 24 24"
							width="14"
							height="14"
							aria-hidden="true"
							focusable="false"
						>
							<path
								fill="currentColor"
								d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"
							/>
						</svg>
						<span>{group.name}</span>
					</p>
				{/if}
				<ul class="days">
					{#each group.rows as row}
						<li>
							<span class="day">{row.dayLabel}&nbsp;:</span>
							<span class="period">{row.periodLabel}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
{/if}

<style>
	.schedules {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		margin: 0.55rem 0 0.15rem;
		font-size: 0.82rem;
		line-height: 1.35;
		color: var(--color-primary-dark);
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.loc {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		margin: 0;
		padding-bottom: 0.4rem;
		border-bottom: 1px solid var(--color-border);
		font-weight: 700;
		color: var(--color-primary-dark);
	}

	.pin {
		flex-shrink: 0;
		color: var(--color-primary-dark);
	}

	.days {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.days li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		padding: 0.4rem 0;
		border-bottom: 1px solid var(--color-border);
	}

	.day {
		font-weight: 700;
		color: var(--color-primary-dark);
	}

	.period {
		font-weight: 400;
		text-align: right;
		color: var(--color-primary-dark);
	}
</style>
