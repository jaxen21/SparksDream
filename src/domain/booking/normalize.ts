import { parseISOToDate } from '../time/dateUtils';
import { Booking, BookingStatus, RawBooking } from './types';

/**
 * Normalizes bookings for conflict detection
 */
export function normalizeBookings(raw: RawBooking[]): Booking[] {
  return raw.map(item => {
    const startDate = parseISOToDate(item.start_datetime);
    const endDate = parseISOToDate(item.end_datetime);

    const startTs = startDate.getTime();
    const endTs = endDate.getTime();

    if (startTs >= endTs) {
      throw new Error(
        `Invalid booking interval: ${item.start_datetime} - ${item.end_datetime}`,
      );
    }

    return {
      bookingId: item.booking_id,
      mentorId: item.mentor_id,
      startTs,
      endTs,
      status: item.status as BookingStatus,
    };
  });
}
