<script lang="ts">
	import type { PractitionerSchedule } from '$lib/types/practitioner';
	import type { Location } from '$lib/types/location';
	import { formatScheduleText, hasAnySchedule, schedulesForLocation } from '$lib/schedule';

	interface Props {
		schedules: PractitionerSchedule[];
		locations?: Location[];
		locationId?: string;
	}

	let { schedules, locations = [], locationId }: Props = $props();

	const groups = $derived.by(() => {
		if (locationId) {
			const slots = schedulesForLocation(schedules, locationId);
			return hasAnySchedule(schedules, locationId)
				? [{ id: locationId, name: '', text: formatScheduleText(slots) }]
				: [];
		}
		const ids = [...new Set(schedules.map((s) => s.location_id))];
		return ids
			.map((id) => {
				const loc = locations.find((l) => l.id === id);
				const slots = schedules.filter((s) => s.location_id === id);
				return {
					id,
					name: loc?.name ?? '',
					text: formatScheduleText(slots)
				};
			})
			.filter((g) => g.text);
	});
</script>

{#if groups.length}
	<ul class="schedules">
		{#each groups as group}
			<li>
				{#if group.name && groups.length > 1}
					<span class="loc">{group.name}</span>
					<span class="sep"> · </span>
				{/if}
				<span class="slots">{group.text}</span>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.schedules {
		list-style: none;
		padding: 0;
		margin: 0.45rem 0 0.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-size: 0.8rem;
		line-height: 1.4;
		color: var(--color-text);
	}

	.loc {
		font-weight: 600;
		color: var(--color-primary-dark);
	}

	.sep {
		color: var(--color-text-muted);
	}
</style>
