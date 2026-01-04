import { Slot } from '../availability/slotTypes';
import { intervalsOverlap } from './intervalUtils';
import { Booking, BookingStatus } from './types';

/**
 * Removes slots that overlap with CONFIRMED bookings
 */
export function filterSlotsByBookings(
  slots: Slot[],
  bookings: Booking[],
  mentorId: string,
): Slot[] {
  const relevantBookings = bookings.filter(
    b => b.mentorId === mentorId && b.status === BookingStatus.CONFIRMED,
  );

  if (relevantBookings.length === 0) {
    return slots;
  }

  return slots.filter(slot => {
    return !relevantBookings.some(booking =>
      intervalsOverlap(
        slot.startTs,
        slot.endTs,
        booking.startTs,
        booking.endTs,
      ),
    );
  });
}
