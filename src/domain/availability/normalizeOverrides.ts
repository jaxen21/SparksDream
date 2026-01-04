import { minutesFromHHMM } from '../time/dateUtils';
import { RawAvailabilityOverride, AvailabilityOverride } from './types';

/**
 * Normalizes mentor availability overrides
 */
export function normalizeAvailabilityOverrides(
  raw: RawAvailabilityOverride[],
): AvailabilityOverride[] {
  return raw.map(item => {
    const startMinutes = minutesFromHHMM(item.slot_start);
    const endMinutes = minutesFromHHMM(item.slot_end);

    if (startMinutes >= endMinutes) {
      throw new Error(
        `Invalid override range: ${item.slot_start} - ${item.slot_end}`,
      );
    }

    return {
      mentorId: item.mentor_id,
      date: item.date,
      startMinutes,
      endMinutes,
      reason: item.reason,
    };
  });
}
