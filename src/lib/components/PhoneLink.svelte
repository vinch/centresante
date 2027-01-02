<script lang="ts">
	import { formatPhoneDisplay, phoneTelHref } from '#lib/phone.ts';

	interface Props {
		phone: string;
	}

	let { phone }: Props = $props();
</script>

<a href="tel:{phoneTelHref(phone)}">{formatPhoneDisplay(phone)}</a>

<style>
	a {
		color: var(--color-text-muted);
		text-decoration: none;
	}

	a:hover {
		color: var(--color-primary);
	}
</style>
