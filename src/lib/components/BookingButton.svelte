<script lang="ts">
	import type { Practitioner } from '#lib/types/practitioner.ts';
	import BookingModal from './BookingModal.svelte';
	import { directBookingUrl, getBookingMethods, hasBookingOptions } from '#lib/booking.ts';

	interface Props {
		practitioner: Pick<
			Practitioner,
			| 'first_name'
			| 'last_name'
			| 'booking_url'
			| 'booking_by_url'
			| 'booking_by_email'
			| 'booking_by_phone'
			| 'email'
			| 'phone'
		>;
		variant?: 'primary' | 'secondary';
	}

	let { practitioner, variant = 'secondary' }: Props = $props();

	const fullName = $derived(`${practitioner.first_name} ${practitioner.last_name}`);
	const methods = $derived(getBookingMethods(practitioner));
	const directUrl = $derived(directBookingUrl(methods));
	let showModal = $state(false);
</script>

{#if hasBookingOptions(practitioner)}
	{#if directUrl}
		<a
			class="btn btn-{variant}"
			href={directUrl}
			target="_blank"
			rel="noopener noreferrer"
		>
			Prendre rendez-vous
		</a>
	{:else}
		<button type="button" class="btn btn-{variant}" onclick={() => (showModal = true)}>
			Prendre rendez-vous
		</button>
		{#if showModal}
			<BookingModal {methods} practitionerName={fullName} onclose={() => (showModal = false)} />
		{/if}
	{/if}
{/if}
