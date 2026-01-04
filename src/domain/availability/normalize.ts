import { minutesFromHHMM } from '../time/dateUtils';
import { RawWeeklyAvailability, Weekday, WeeklyAvailability } from './types';

const WEEKDAY_MAP: Record<string, Weekday> = {
  SUNDAY: Weekday.SUNDAY,
  MONDAY: Weekday.MONDAY,
  TUESDAY: Weekday.TUESDAY,
  WEDNESDAY: Weekday.WEDNESDAY,
  THURSDAY: Weekday.THURSDAY,
  FRIDAY: Weekday.FRIDAY,
  SATURDAY: Weekday.SATURDAY,
};

/**
 * Normalizes and deduplicates weekly availability rules
 */
export function normalizeWeeklyAvailability(
  raw: RawWeeklyAvailability[],
): WeeklyAvailability[] {
  const seen = new Set<string>();

  return raw.reduce<WeeklyAvailability[]>((acc, item) => {
    const weekday = WEEKDAY_MAP[item.day_of_week];

    if (weekday === undefined) {
      throw new Error(`Invalid weekday: ${item.day_of_week}`);
    }

    const startMinutes = minutesFromHHMM(item.slot_start);
    const endMinutes = minutesFromHHMM(item.slot_end);

    if (startMinutes >= endMinutes) {
      throw new Error(
        `Invalid slot range: ${item.slot_start} - ${item.slot_end}`,
      );
    }

    // Deduplication key
    const key = `${item.mentor_id}-${weekday}-${startMinutes}-${endMinutes}`;

    if (seen.has(key)) {
      return acc; // skip duplicates
    }

    seen.add(key);

    acc.push({
      mentorId: item.mentor_id,
      weekday,
      startMinutes,
      endMinutes,
    });

    return acc;
  }, []);
}
