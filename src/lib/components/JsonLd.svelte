<script lang="ts">
	import { phoneTelHref } from '#lib/phone.ts';
	interface Props {
		locations: Array<{
			name: string;
			address: string;
			city: string;
			phone?: string | null;
			email?: string | null;
			maps_link?: string | null;
		}>;
	}

	let { locations }: Props = $props();

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@graph': locations.map((loc) => ({
			'@type': 'MedicalClinic',
			name: `Centre Santé — ${loc.name}`,
			url: 'https://www.centresante.be',
			address: {
				'@type': 'PostalAddress',
				streetAddress: loc.address,
				addressLocality: loc.city,
				addressCountry: 'BE'
			},
			...(loc.phone ? { telephone: phoneTelHref(loc.phone) } : {}),
			...(loc.email ? { email: loc.email } : {}),
			...(loc.maps_link ? { hasMap: loc.maps_link } : {})
		}))
	});
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>
