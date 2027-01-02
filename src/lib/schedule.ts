import type { PractitionerSchedule, PractitionerWithLocation, SchedulePeriod } from '#lib/types/practitioner.ts';

export const WEEKDAYS = [
	{ value: 0, short: 'Lun', full: 'Lundi' },
	{ value: 1, short: 'Mar', full: 'Mardi' },
	{ value: 2, short: 'Mer', full: 'Mercredi' },
	{ value: 3, short: 'Jeu', full: 'Jeudi' },
	{ value: 4, short: 'Ven', full: 'Vendredi' },
	{ value: 5, short: 'Sam', full: 'Samedi' },
	{ value: 6, short: 'Dim', full: 'Dimanche' }
] as const;

export const PERIODS: { value: SchedulePeriod; label: string; short: string }[] = [
	{ value: 'morning', label: 'Matin', short: 'Mat.' },
	{ value: 'afternoon', label: 'Après-midi', short: 'A-m.' }
];

export function slotKey(locationId: string, day: number, period: SchedulePeriod): string {
	return `${locationId}:${day}:${period}`;
}

export function parseSlotKey(key: string): {
	locationId: string;
	day: number;
	period: SchedulePeriod;
} | null {
	const [locationId, dayStr, period] = key.split(':');
	const day = Number(dayStr);
	if (!locationId || Number.isNaN(day) || (period !== 'morning' && period !== 'afternoon')) {
		return null;
	}
	return { locationId, day, period };
}

export function slotsFromSchedules(schedules: PractitionerSchedule[]): Record<string, boolean> {
	const slots: Record<string, boolean> = {};
	for (const s of schedules) {
		slots[slotKey(s.location_id, s.day_of_week, s.period)] = true;
	}
	return slots;
}

export function schedulesFromSlots(
	practitionerId: string,
	locationIds: string[],
	slots: Record<string, boolean>
): PractitionerSchedule[] {
	const allowed = new Set(locationIds);
	const rows: PractitionerSchedule[] = [];
	for (const [key, on] of Object.entries(slots)) {
		if (!on) continue;
		const parsed = parseSlotKey(key);
		if (!parsed || !allowed.has(parsed.locationId)) continue;
		rows.push({
			practitioner_id: practitionerId,
			location_id: parsed.locationId,
			day_of_week: parsed.day,
			period: parsed.period
		});
	}
	return rows;
}

export function schedulesForLocation(
	schedules: PractitionerSchedule[],
	locationId?: string
): PractitionerSchedule[] {
	if (!locationId) return schedules;
	return schedules.filter((s) => s.location_id === locationId);
}

export function hasSlot(
	schedules: PractitionerSchedule[],
	day: number,
	period: SchedulePeriod,
	locationId?: string
): boolean {
	return schedules.some(
		(s) =>
			s.day_of_week === day &&
			s.period === period &&
			(!locationId || s.location_id === locationId)
	);
}

export function hasAnySchedule(schedules: PractitionerSchedule[], locationId?: string): boolean {
	return schedulesForLocation(schedules, locationId).length > 0;
}

export function otherLocationForSlot(
	slots: Record<string, boolean>,
	locationIds: string[],
	day: number,
	period: SchedulePeriod,
	currentLocationId: string
): string | null {
	for (const id of locationIds) {
		if (id === currentLocationId) continue;
		if (slots[slotKey(id, day, period)]) return id;
	}
	return null;
}

export function locationIdsMissingSlots(
	slots: Record<string, boolean>,
	locationIds: string[]
): string[] {
	return locationIds.filter((id) => {
		for (const day of WEEKDAYS) {
			for (const period of PERIODS) {
				if (slots[slotKey(id, day.value, period.value)]) return false;
			}
		}
		return true;
	});
}

export function findDoubleBookedSlots(
	slots: Record<string, boolean>,
	locationIds: string[]
): { day: number; period: SchedulePeriod; locationIds: string[] }[] {
	const groups = new Map<string, string[]>();
	for (const id of locationIds) {
		for (const day of WEEKDAYS) {
			for (const period of PERIODS) {
				if (!slots[slotKey(id, day.value, period.value)]) continue;
				const key = `${day.value}:${period.value}`;
				const list = groups.get(key) ?? [];
				list.push(id);
				groups.set(key, list);
			}
		}
	}
	return [...groups.entries()]
		.filter(([, ids]) => ids.length > 1)
		.map(([key, ids]) => {
			const [day, period] = key.split(':');
			return {
				day: Number(day),
				period: period as SchedulePeriod,
				locationIds: ids
			};
		});
}

export function slotLabel(day: number, period: SchedulePeriod): string {
	const weekday = WEEKDAYS.find((d) => d.value === day);
	const slot = PERIODS.find((p) => p.value === period);
	return `${weekday?.full ?? ''} ${slot?.label ?? ''}`.trim().toLowerCase();
}

export function formatScheduleText(schedules: PractitionerSchedule[]): string {
	const text = [...schedules]
		.sort((a, b) => a.day_of_week - b.day_of_week || a.period.localeCompare(b.period))
		.map((s) => slotLabel(s.day_of_week, s.period))
		.join(', ');
	if (!text) return '';
	return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

export type ScheduleDayRow = {
	day: number;
	dayLabel: string;
	periodLabel: string;
};

/** Group slots by weekday with labels like "matin", "après-midi", "matin et après-midi". */
export function scheduleRowsByDay(schedules: PractitionerSchedule[]): ScheduleDayRow[] {
	const byDay = new Map<number, Set<SchedulePeriod>>();
	for (const s of schedules) {
		const set = byDay.get(s.day_of_week) ?? new Set();
		set.add(s.period);
		byDay.set(s.day_of_week, set);
	}
	return [...byDay.entries()]
		.sort((a, b) => a[0] - b[0])
		.map(([day, periods]) => {
			const weekday = WEEKDAYS.find((d) => d.value === day);
			const hasMorning = periods.has('morning');
			const hasAfternoon = periods.has('afternoon');
			let periodLabel = '';
			if (hasMorning && hasAfternoon) periodLabel = 'matin et après-midi';
			else if (hasMorning) periodLabel = 'matin';
			else if (hasAfternoon) periodLabel = 'après-midi';
			return {
				day,
				dayLabel: weekday?.full ?? '',
				periodLabel
			};
		})
		.filter((row) => row.periodLabel);
}

export function practitionersAt(
	practitioners: PractitionerWithLocation[],
	locationId: string,
	day: number,
	period: SchedulePeriod
): PractitionerWithLocation[] {
	return practitioners.filter((p) => hasSlot(p.schedules, day, period, locationId));
}
