import { Slot } from '../../domain/availability/slotTypes';

export type BookingStatus =
  | 'IDLE'
  | 'SELECTING'
  | 'CONFIRMING'
  | 'SUCCESS'
  | 'CONFLICT'
  | 'EMPTY'
  | 'ERROR';

export interface ScheduleSelectionState {
  mentorId: string | null;
  selectedDate: string | null; // YYYY-MM-DD
  selectedSlotId: string | null;
  bookingStatus: BookingStatus;
  conflictReason?: string;
  viewDate?: string; // YYYY-MM-DD for pagination
}

export interface DaySlots {
  date: string;
  dayLabel: string;
  slots: Slot[];
}
