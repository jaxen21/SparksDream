import { filterSlotsByBookings } from '../booking/filterByBookings';
import { Booking } from '../booking/types';
import { deriveDailySlots } from './deriveSlots';
import { filterSlotsByOverrides } from './filterByOverrides';
import { Slot } from './slotTypes';
import { AvailabilityOverride, WeeklyAvailability } from './types';

/**
 * Returns final available slots for a mentor on a given date
 */
export function getAvailableSlots(
  mentorId: string,
  date: string,
  weeklyAvailability: WeeklyAvailability[],
  overrides: AvailabilityOverride[],
  bookings: Booking[],
  mentorTimezone: string,
): Slot[] {
  let slots = deriveDailySlots(mentorId, date, weeklyAvailability, mentorTimezone);

  slots = filterSlotsByOverrides(slots, overrides, mentorId, mentorTimezone);

  slots = filterSlotsByBookings(slots, bookings, mentorId);

  return slots;
}
