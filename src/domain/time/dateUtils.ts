/**
 * Converts "HH:mm" to minutes since midnight
 * Example: "14:30" -> 870
 */
export function minutesFromHHMM(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);

  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error(`Invalid time format: ${time}`);
  }

  return hours * 60 + minutes;
}

/**
 * Converts minutes since midnight to "HH:mm"
 * Example: 870 -> "14:30"
 */
export function hhmmFromMinutes(minutes: number): string {
  if (minutes < 0 || minutes >= 24 * 60) {
    throw new Error(`Invalid minutes value: ${minutes}`);
  }

  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/**
 * Parses an ISO datetime string into a Date object.
 * Parsing happens ONCE during normalization.
 */
export function parseISOToDate(isoString: string): Date {
  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date string: ${isoString}`);
  }

  return date;
}
