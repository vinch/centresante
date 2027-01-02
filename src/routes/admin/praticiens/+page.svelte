<script lang="ts">
	import { NOTHING_CHANGED } from '#lib/admin.ts';
	import { createClient } from '#lib/supabase/client.ts';
	import { onMount } from 'svelte';
	import type {
		PractitionerInsert,
		PractitionerSchedule,
		PractitionerWithLocation,
		SchedulePeriod
	} from '#lib/types/practitioner.ts';
	import type { Location } from '#lib/types/location.ts';
	import { photoUrl } from '#lib/data/content.ts';
	import { practitionerSlug } from '#lib/slugify.ts';
	import { normalizePhone } from '#lib/phone.ts';
	import { PERIODS, WEEKDAYS, slotKey, slotsFromSchedules, schedulesFromSlots, otherLocationForSlot, findDoubleBookedSlots, locationIdsMissingSlots, slotLabel } from '#lib/schedule.ts';

	let supabase = createClient();
	let practitioners = $state<PractitionerWithLocation[]>([]);
	let locations = $state<Location[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let showModal = $state(false);
	let editingId = $state<string | null>(null);
	let saving = $state(false);
	let photoFile = $state<File | null>(null);

	let formData = $state<PractitionerInsert>({
		first_name: '',
		last_name: '',
		title: '',
		specialties: [],
		phone: '',
		email: '',
		booking_url: '',
		photo_path: null,
		bio: '',
		display_order: 0,
		published: true
	});

	let specialtiesText = $state('');
	let published = $state(true);
	let selectedLocationIds = $state<string[]>([]);
	let slots = $state<Record<string, boolean>>({});
	let formError = $state<string | null>(null);

	let bookingByUrl = $state(false);
	let bookingByEmail = $state(false);
	let bookingByPhone = $state(false);

	onMount(() => loadData());

	$effect(() => {
		document.body.style.overflow = showModal ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});

	async function loadData() {
		loading = true;
		error = null;
		try {
			const [{ data: locs, error: locErr }, { data: prats, error: pratErr }] = await Promise.all([
				supabase.from('locations').select('*').order('display_order'),
				supabase
					.from('practitioners')
					.select(
						'*, practitioner_locations!practitioner_locations_practitioner_id_fkey(locations!practitioner_locations_location_id_fkey(*)), practitioner_schedules!practitioner_schedules_practitioner_id_fkey(*)'
					)
					.order('display_order')
			]);
			if (locErr) throw locErr;
			if (pratErr) throw pratErr;
			locations = locs || [];
			practitioners = (prats || []).map((row) => ({
				...row,
				locations: (row.practitioner_locations || [])
					.map((pl) => pl.locations)
					.filter((l): l is Location => Boolean(l)),
				schedules: ((row.practitioner_schedules || []) as PractitionerSchedule[]).filter(
					(s) => s.period === 'morning' || s.period === 'afternoon'
				)
			})) as PractitionerWithLocation[];
		} catch (err: unknown) {
			error =
				err instanceof Error
					? err.message
					: err && typeof err === 'object' && 'message' in err && typeof err.message === 'string'
						? err.message
						: 'Erreur de chargement';
		} finally {
			loading = false;
		}
	}

	function startAdd() {
		editingId = null;
		formData = {
			first_name: '',
			last_name: '',
			title: '',
			specialties: [],
			phone: '',
			email: '',
			booking_url: '',
			photo_path: null,
			bio: '',
			display_order: practitioners.length,
			published: true
		};
		specialtiesText = '';
		published = true;
		selectedLocationIds = locations.map((l) => l.id);
		slots = {};
		formError = null;
		photoFile = null;
		bookingByUrl = false;
		bookingByEmail = false;
		bookingByPhone = false;
		showModal = true;
	}

	function startEdit(p: PractitionerWithLocation) {
		editingId = p.id;
		formData = {
			first_name: p.first_name,
			last_name: p.last_name,
			title: p.title,
			specialties: p.specialties || [],
			phone: p.phone || '',
			email: p.email || '',
			booking_url: p.booking_url || '',
			photo_path: p.photo_path,
			bio: p.bio || '',
			display_order: p.display_order,
			published: p.published
		};
		specialtiesText = (p.specialties || []).join(', ');
		published = p.published;
		selectedLocationIds = p.locations.map((l) => l.id);
		slots = slotsFromSchedules(p.schedules ?? []);
		formError = null;
		photoFile = null;
		bookingByUrl = p.booking_by_url;
		bookingByEmail = p.booking_by_email;
		bookingByPhone = p.booking_by_phone;
		showModal = true;
	}

	function locationName(id: string): string {
		return locations.find((l) => l.id === id)?.name ?? 'un autre cabinet';
	}

	function syncBookingDefaults() {
		if (formData.booking_url?.trim()) bookingByUrl = true;
		if (formData.email?.trim()) bookingByEmail = true;
		if (formData.phone?.trim()) bookingByPhone = true;
		if (!formData.booking_url?.trim()) bookingByUrl = false;
		if (!formData.email?.trim()) bookingByEmail = false;
		if (!formData.phone?.trim()) bookingByPhone = false;
	}

	function toggleSlot(locationId: string, day: number, period: SchedulePeriod) {
		const key = slotKey(locationId, day, period);
		const turningOn = !slots[key];
		if (turningOn) {
			const otherId = otherLocationForSlot(slots, selectedLocationIds, day, period, locationId);
			if (otherId) {
				formError = `Impossible d’être à deux endroits : déjà présent à ${locationName(otherId)} ${slotLabel(day, period)}.`;
				return;
			}
		}
		formError = null;
		slots = { ...slots, [key]: turningOn };
	}

	async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
		let slug = base;
		let suffix = 2;
		while (true) {
			let query = supabase.from('practitioners').select('id').eq('slug', slug);
			if (excludeId) query = query.neq('id', excludeId);
			const { data } = await query.maybeSingle();
			if (!data) return slug;
			slug = `${base}-${suffix++}`;
		}
	}

	async function uploadPhoto(file: File): Promise<string | null> {
		const ext = file.name.split('.').pop() || 'jpg';
		const path = `${crypto.randomUUID()}.${ext}`;
		const { error: upErr } = await supabase.storage
			.from('practitioner-photos')
			.upload(path, file, { upsert: true });
		if (upErr) throw upErr;
		return path;
	}

	async function save() {
		if (!formData.first_name || !formData.last_name || !formData.title) {
			formError = 'Prénom, nom et fonction sont obligatoires';
			error = formError;
			return;
		}
		if (!selectedLocationIds.length) {
			formError = 'Sélectionnez au moins un cabinet et cochez au moins un créneau.';
			return;
		}
		const missingSlots = locationIdsMissingSlots(slots, selectedLocationIds);
		if (missingSlots.length) {
			const names = missingSlots.map(locationName).join(' et ');
			formError = `Ajoutez au moins un créneau pour ${names}, ou décochez ce cabinet.`;
			return;
		}
		const doubles = findDoubleBookedSlots(slots, selectedLocationIds);
		if (doubles.length) {
			const first = doubles[0];
			const names = first.locationIds.map(locationName).join(' et ');
			formError = `Impossible d’être à deux endroits : ${slotLabel(first.day, first.period)} est coché à ${names}.`;
			return;
		}
		saving = true;
		error = null;
		formError = null;
		try {
			let photo_path = formData.photo_path;
			if (photoFile) {
				photo_path = await uploadPhoto(photoFile);
			}
			const baseSlug = practitionerSlug(
				formData.first_name.trim(),
				formData.last_name.trim()
			);
			const slug = await uniqueSlug(baseSlug, editingId ?? undefined);
			const payload = {
				first_name: formData.first_name.trim(),
				last_name: formData.last_name.trim(),
				title: formData.title.trim(),
				slug,
				specialties: specialtiesText
					.split(',')
					.map((s) => s.trim())
					.filter(Boolean),
				phone: normalizePhone(formData.phone),
				email: formData.email || null,
				booking_url: formData.booking_url?.trim() || null,
				booking_by_url: bookingByUrl && Boolean(formData.booking_url?.trim()),
				booking_by_email: bookingByEmail && Boolean(formData.email?.trim()),
				booking_by_phone: bookingByPhone && Boolean(formData.phone?.trim()),
				photo_path,
				bio: formData.bio || null,
				display_order: Number(formData.display_order) || 0,
				published,
				updated_at: new Date().toISOString()
			};

			let practitionerId = editingId;
			if (editingId) {
				const { data: updated, error: uErr } = await supabase
					.from('practitioners')
					.update(payload)
					.eq('id', editingId)
					.select('id');
				if (uErr) throw uErr;
				if (!updated.length) throw new Error(NOTHING_CHANGED);
			} else {
				const { data: inserted, error: iErr } = await supabase
					.from('practitioners')
					.insert([payload])
					.select('id')
					.single();
				if (iErr) throw iErr;
				practitionerId = inserted.id;
			}

			if (practitionerId) {
				const { error: delErr } = await supabase
					.from('practitioner_locations')
					.delete()
					.eq('practitioner_id', practitionerId);
				if (delErr) throw delErr;
				if (selectedLocationIds.length) {
					const { error: insErr } = await supabase.from('practitioner_locations').insert(
						selectedLocationIds.map((location_id) => ({
							practitioner_id: practitionerId as string,
							location_id
						}))
					);
					if (insErr) throw insErr;
				}
				const scheduleRows = schedulesFromSlots(practitionerId, selectedLocationIds, slots);
				if (scheduleRows.length) {
					const { error: schedErr } = await supabase.from('practitioner_schedules').insert(scheduleRows);
					if (schedErr) {
						if (schedErr.code === '23505') {
							throw new Error(
								'Impossible d’être à deux endroits en même temps. Vérifiez les créneaux entre les cabinets.'
							);
						}
						throw schedErr;
					}
				}
			}
			showModal = false;
			await loadData();
		} catch (err: unknown) {
			formError = err instanceof Error ? err.message : 'Erreur lors de la sauvegarde';
			error = formError;
		} finally {
			saving = false;
		}
	}

	async function remove(id: string) {
		if (!confirm('Supprimer ce praticien ?')) return;
		const { data: deleted, error: dErr } = await supabase
			.from('practitioners')
			.delete()
			.eq('id', id)
			.select('id');
		if (dErr || !deleted.length) {
			error = dErr?.message ?? NOTHING_CHANGED;
			return;
		}
		await loadData();
	}
</script>

<div class="admin-page">
	<div class="header-row">
		<h1>Praticiens</h1>
		<button class="btn" onclick={startAdd}>+ Ajouter</button>
	</div>

	{#if error}
		<p class="error">{error}</p>
	{/if}

	{#if loading}
		<p>Chargement…</p>
	{:else if practitioners.length === 0}
		<p class="empty">Aucun praticien. Ajoutez le premier membre de l'équipe.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Photo</th>
					<th>Nom</th>
					<th>Fonction</th>
					<th>Cabinet</th>
					<th>Publié</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#each practitioners as p}
					<tr>
						<td>
							{#if photoUrl(p.photo_path)}
								<img class="thumb" src={photoUrl(p.photo_path)} alt="" />
							{:else}
								<span class="no-photo">—</span>
							{/if}
						</td>
						<td>{p.first_name} {p.last_name}</td>
						<td>{p.title}</td>
						<td>{p.locations.map((l) => l.name).join(' · ') || '—'}</td>
						<td>{p.published ? 'Oui' : 'Non'}</td>
						<td class="actions">
							<button onclick={() => startEdit(p)}>Modifier</button>
							<button class="danger" onclick={() => remove(p.id)}>Supprimer</button>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>

{#if showModal}
	<div
		class="overlay"
		role="presentation"
		onclick={() => (showModal = false)}
		onkeydown={(e) => e.key === 'Escape' && (showModal = false)}
	>
		<div
			class="modal"
			role="dialog"
			aria-modal="true"
			aria-labelledby="prat-modal-title"
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => e.stopPropagation()}
		>
			<h2 id="prat-modal-title">{editingId ? 'Modifier' : 'Ajouter'} un praticien</h2>
			<div class="grid">
				<label
					>Prénom<input bind:value={formData.first_name} required /></label
				>
				<label
					>Nom<input bind:value={formData.last_name} required /></label
				>
				<label class="full"
					>Fonction<input bind:value={formData.title} required /></label
				>
				<label class="full"
					>Spécialités (séparées par des virgules)<input bind:value={specialtiesText} /></label
				>
				<label
					>Téléphone<input
						bind:value={formData.phone as string}
						type="tel"
						oninput={syncBookingDefaults}
					/></label
				>
				<label
					>E-mail<input
						bind:value={formData.email as string}
						type="email"
						oninput={syncBookingDefaults}
					/></label
				>
				<label class="full"
					>URL prise de RDV (Doctolib, Doctoranytime…)<input
						bind:value={formData.booking_url as string}
						type="url"
						placeholder="https://"
						oninput={syncBookingDefaults}
					/></label
				>
				<div class="full booking-methods">
					<p class="booking-title">Prise de rendez-vous</p>
					<p class="booking-hint">
						Choisissez par quels moyens les patients peuvent prendre rendez-vous.
					</p>
					<label class="check">
						<input
							type="checkbox"
							bind:checked={bookingByUrl}
							disabled={!formData.booking_url?.trim()}
						/>
						En ligne
					</label>
					<label class="check">
						<input
							type="checkbox"
							bind:checked={bookingByEmail}
							disabled={!formData.email?.trim()}
						/>
						Par e-mail
					</label>
					<label class="check">
						<input
							type="checkbox"
							bind:checked={bookingByPhone}
							disabled={!formData.phone?.trim()}
						/>
						Par téléphone
					</label>
				</div>
				<label class="full">
					Cabinets
					<div class="cabs">
						{#each locations as loc}
							<label class="check">
								<input
									type="checkbox"
									checked={selectedLocationIds.includes(loc.id)}
									onchange={() => {
										selectedLocationIds = selectedLocationIds.includes(loc.id)
											? selectedLocationIds.filter((id) => id !== loc.id)
											: [...selectedLocationIds, loc.id];
									}}
								/>
								{loc.name}
							</label>
						{/each}
					</div>
				</label>
				{#if selectedLocationIds.length > 1}
					<p class="full sched-hint">
						Chaque cabinet coché doit avoir au moins un créneau. Un même créneau ne peut pas
						être coché sur deux cabinets.
					</p>
				{:else if selectedLocationIds.length === 1}
					<p class="full sched-hint">Chaque cabinet coché doit avoir au moins un créneau.</p>
				{/if}
				{#each locations.filter((loc) => selectedLocationIds.includes(loc.id)) as loc}
					<div class="full sched-block">
						<p class="sched-title">Horaires — {loc.name}</p>
						<div class="sched" role="group" aria-label="Horaires {loc.name}">
							<span></span>
							{#each WEEKDAYS as day}
								<span class="sched-day">{day.short}</span>
							{/each}
							{#each PERIODS as period}
								<span class="sched-period">{period.label}</span>
								{#each WEEKDAYS as day}
									<label class="sched-cell">
										<span class="sr-only">{day.full} {period.label}</span>
										<input
											type="checkbox"
											checked={Boolean(slots[slotKey(loc.id, day.value, period.value)])}
											onchange={() => toggleSlot(loc.id, day.value, period.value)}
										/>
									</label>
								{/each}
							{/each}
						</div>
					</div>
				{/each}
				<label
					>Ordre<input type="number" bind:value={formData.display_order} /></label
				>
				<label class="full"
					>Bio<textarea bind:value={formData.bio as string} rows="3"></textarea></label
				>
				<label class="full"
					>Photo<input
						type="file"
						accept="image/*"
						onchange={(e) => {
							const f = (e.currentTarget as HTMLInputElement).files?.[0];
							photoFile = f || null;
						}}
					/></label
				>
				<label class="check"
					><input type="checkbox" bind:checked={published} /> Publié</label
				>
			</div>
			{#if formError}
				<p class="error form-error">{formError}</p>
			{/if}
			<div class="modal-actions">
				<button class="ghost" onclick={() => (showModal = false)}>Annuler</button>
				<button class="btn" disabled={saving} onclick={save}
					>{saving ? 'Enregistrement…' : 'Enregistrer'}</button
				>
			</div>
		</div>
	</div>
{/if}

<style>
	.header-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.5rem;
	}
	h1 {
		margin: 0;
		color: #0f4f6e;
	}
	.btn {
		background: #1a6f9a;
		color: #fff;
		border: none;
		padding: 0.65rem 1.1rem;
		border-radius: 4px;
		cursor: pointer;
		font-weight: 600;
	}
	.error {
		background: #fdecea;
		color: #8a1f1a;
		padding: 0.75rem 1rem;
		border-radius: 4px;
	}
	.empty {
		background: #fff;
		padding: 2rem;
		border-radius: 8px;
		color: #5a6b76;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		background: #fff;
		border-radius: 8px;
		overflow: hidden;
	}
	th,
	td {
		text-align: left;
		padding: 0.85rem 1rem;
		border-bottom: 1px solid #e8eef2;
		font-size: 0.925rem;
	}
	th {
		background: #e8f3f8;
		color: #0f4f6e;
	}
	.thumb {
		width: 40px;
		height: 40px;
		object-fit: cover;
		border-radius: 4px;
	}
	.actions {
		display: flex;
		gap: 0.5rem;
	}
	.actions button {
		border: 1px solid #d5e0e7;
		background: #fff;
		padding: 0.35rem 0.65rem;
		border-radius: 4px;
		cursor: pointer;
	}
	.actions .danger {
		color: #8a1f1a;
		border-color: #f5c6cb;
	}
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
		background: #fff;
		border-radius: 8px;
		padding: 1.5rem;
		width: min(100%, 640px);
		max-height: 90vh;
		overflow: auto;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.85rem;
	}
	.grid label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.85rem;
		font-weight: 600;
	}
	.grid .full {
		grid-column: 1 / -1;
	}
	.cabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.25rem;
		font-weight: 400;
	}
	.grid .check {
		flex-direction: row;
		align-items: center;
		gap: 0.5rem;
	}
	.booking-methods {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 0.85rem;
		background: #f7f9fb;
		border-radius: 4px;
		border: 1px solid #d5e0e7;
	}
	.booking-title {
		margin: 0;
		font-size: 0.85rem;
		font-weight: 600;
		color: #0f4f6e;
	}
	.booking-hint {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 400;
		color: #5a6b76;
	}
	.grid input,
	.grid select,
	.grid textarea {
		font: inherit;
		padding: 0.55rem 0.65rem;
		border: 1px solid #d5e0e7;
		border-radius: 4px;
		font-weight: 400;
	}
	.sched-block {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.sched-title {
		margin: 0;
		font-size: 0.85rem;
		font-weight: 600;
		color: #0f4f6e;
	}
	.sched-hint {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 400;
		color: #5a6b76;
	}
	.form-error {
		margin: 1rem 0 0;
	}
	.sched {
		display: grid;
		grid-template-columns: 6.5rem repeat(7, 1fr);
		gap: 0.2rem;
		align-items: center;
		font-weight: 400;
		font-size: 0.75rem;
		text-align: center;
		background: #f7f9fb;
		padding: 0.65rem;
		border-radius: 4px;
	}
	.sched-day,
	.sched-period {
		color: #0f4f6e;
		font-weight: 600;
	}
	.sched-period {
		text-align: left;
	}
	.grid .sched-cell {
		display: grid;
		place-items: center;
		margin: 0;
		font-weight: 400;
		flex-direction: unset;
		gap: 0;
	}
	.grid .sched-cell input {
		margin: 0;
		width: 1rem;
		height: 1rem;
		padding: 0;
	}
	.modal-actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.75rem;
		margin-top: 1.25rem;
	}
	.ghost {
		background: none;
		border: 1px solid #d5e0e7;
		padding: 0.65rem 1rem;
		border-radius: 4px;
		cursor: pointer;
	}
	@media (max-width: 640px) {
		.grid {
			grid-template-columns: 1fr;
		}
		table {
			display: block;
			overflow-x: auto;
		}
	}
</style>
