import { intervalsOverlap } from '../booking/intervalUtils';
import { Slot } from './slotTypes.ts';
import { AvailabilityOverride } from './types';

/**
 * Removes slots that overlap with mentor availability overrides
 */
export function filterSlotsByOverrides(
  slots: Slot[],
  overrides: AvailabilityOverride[],
  mentorId: string,
  mentorTimezone: string,
): Slot[] {
  // We can't pre-filter overrides by date easily because a single User Date slot might span 
  // into two Mentor Dates (or vice versa). 
  // So we check against all overrides for this mentor? 
  // Optimization: Filter overrides to reasonably close dates if expected? 
  // For now, simple filter by mentorId.
  const mentorOverrides = overrides.filter(o => o.mentorId === mentorId);

  if (mentorOverrides.length === 0) {
    return slots;
  }

  // Helper to get formatted Mentor Date YYYY-MM-DD
  const getMentorDateParts = (ts: number) => {
      try {
        const formatter = new Intl.DateTimeFormat('en-CA', { // en-CA gives YYYY-MM-DD
            timeZone: mentorTimezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: 'numeric',
            minute: 'numeric',
            hour12: false
        });
        const parts = formatter.formatToParts(new Date(ts));
        
        // en-CA is standard YYYY-MM-DD. But formatToParts safe extraction:
        const year = parts.find(p => p.type === 'year')?.value;
        const month = parts.find(p => p.type === 'month')?.value;
        const day = parts.find(p => p.type === 'day')?.value;
        const dateStr = `${year}-${month}-${day}`;
        
        // Time
        let hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
        if (hour === 24) hour = 0;
        const minute = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
        const minutesOfDay = hour * 60 + minute;
        
        return { dateStr, minutesOfDay };
      } catch (e) {
          return { dateStr: '', minutesOfDay: 0 };
      }
  };

  return slots.filter(slot => {
    // Check if this slot overlaps with any override
    const { dateStr, minutesOfDay } = getMentorDateParts(slot.startTs);
    // Note: If slot duration goes to next day? Usually overrides cover full blocks.
    // Assume slot fits within one day for simplicity, or start time determines "date" ownership.
    
    // Find overrides for this *Mentor Date*
    const dailyOverrides = mentorOverrides.filter(o => o.date === dateStr);
    
    // Check if slot start overlaps override window
    // Slot covers [minutesOfDay, minutesOfDay + duration] approx?
    // We strictly check if slot *start* is cancelled? 
    // Or if any part overlaps. 
    // Let's check overlap.
    const slotDuration = (slot.endTs - slot.startTs) / 60000;
    
    return !dailyOverrides.some(override => {
        // Override Range (Mentor Minutes): [start, end]
        // Slot Range (Mentor Minutes): [minutesOfDay, minutesOfDay + duration]
        
        const slotStart = minutesOfDay;
        const slotEnd = minutesOfDay + slotDuration;
        
        return (slotStart < override.endMinutes && slotEnd > override.startMinutes);
    });
  });
}
