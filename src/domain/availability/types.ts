/**
 * Numeric weekday aligned with JS Date.getDay()
 * 0 = Sunday, 1 = Monday, ... 6 = Saturday
 */
export enum Weekday {
  SUNDAY = 0,
  MONDAY = 1,
  TUESDAY = 2,
  WEDNESDAY = 3,
  THURSDAY = 4,
  FRIDAY = 5,
  SATURDAY = 6,
}

/**
 * Raw weekly availability as it comes from DB
 */
export interface RawWeeklyAvailability {
  mentor_id: string;
  day_of_week: string; // "MONDAY", "TUESDAY", etc.
  slot_start: string; // "HH:mm"
  slot_end: string; // "HH:mm"
}

/**
 * Normalized weekly availability window
 */
export interface WeeklyAvailability {
  mentorId: string;
  weekday: Weekday;
  startMinutes: number;
  endMinutes: number;
}

/**
 * Raw availability override as it comes from DB
 */
export interface RawAvailabilityOverride {
  mentor_id: string;
  date: string; // YYYY-MM-DD (mentor timezone)
  slot_start: string; // "HH:mm"
  slot_end: string; // "HH:mm"
  reason: string;
}

/**
 * Normalized availability override
 * Represents negative availability
 */
export interface AvailabilityOverride {
  mentorId: string;
  date: string; // YYYY-MM-DD (mentor timezone)
  startMinutes: number;
  endMinutes: number;
  reason: string;
}
