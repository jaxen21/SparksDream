export enum BookingStatus {
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
}

/**
 * Raw booking from DB
 */
export interface RawBooking {
  booking_id: string;
  mentor_id: string;
  mentee_id: string;
  start_datetime: string; // ISO string
  end_datetime: string; // ISO string
  status: BookingStatus;
}

/**
 * Normalized booking used for conflict detection
 */
export interface Booking {
  bookingId: string;
  mentorId: string;
  startTs: number;
  endTs: number;
  status: BookingStatus;
}
