import { Slot } from './slotTypes';
import { WeeklyAvailability } from './types';

/**
 * Derives concrete slots for a mentor on a given date
 *
 * @param mentorId
 * @param date YYYY-MM-DD (mentor timezone)
 * @param weeklyAvailability normalized weekly rules
 * @param slotDurationMinutes default = 60
 */
export function deriveDailySlots(
  mentorId: string,
  date: string,
  weeklyAvailability: WeeklyAvailability[],
  mentorTimezone: string,
  slotDurationMinutes = 60,
): Slot[] {
  // User's day start (Local Time)
  const targetDateStart = new Date(`${date}T00:00:00`);
  const startTs = targetDateStart.getTime();

  // We scan the user's day in 15-minute increments to catch timezone-shifted starts
  // (e.g. offset of 30 mins or 45 mins).
  const scanStepMinutes = 15; 
  const dayMinutes = 1440; // 24 hours
  const msPerMinute = 60 * 1000;

  const slots: Slot[] = [];

  // Helper: map weekday string to number
  const dayMap: Record<string, number> = {
    SUNDAY: 0,
    MONDAY: 1,
    TUESDAY: 2,
    WEDNESDAY: 3,
    THURSDAY: 4,
    FRIDAY: 5,
    SATURDAY: 6,
  };

  for (let cursor = 0; cursor < dayMinutes; cursor += scanStepMinutes) {
     const currentTs = startTs + cursor * msPerMinute;
     const slotStart = new Date(currentTs);
     
     // 1. Get Mentor's time for this specific scan point
     let mentorParts;
     try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: mentorTimezone,
        weekday: 'long',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      });
      const parts = formatter.formatToParts(slotStart);
      const weekdayStr = parts.find(p => p.type === 'weekday')?.value.toUpperCase() || 'MONDAY';
      
      let hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
      if (hour === 24) hour = 0;
      
      const minute = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
      
      mentorParts = {
          weekday: dayMap[weekdayStr],
          minutes: hour * 60 + minute
      };
    } catch (e) {
        // console.warn('DeriveSlots timezone error', e);
        // Fallback to local if invalid
         mentorParts = { 
             weekday: slotStart.getDay(), 
             minutes: slotStart.getHours() * 60 + slotStart.getMinutes() 
         };
    }

    // 2. Check availability rules
    // We only create a slot if:
    // a. The Mentor Time falls inside a rule.
    // b. The Mentor Time aligns with the rule start (or intervals of slotDuration).
    //    e.g. if rule is 9:00-12:00, we accept 9:00, 10:00, 11:00.
    //    We reject 9:15.
    
    const validRule = weeklyAvailability.find(rule => {
        if (rule.mentorId !== mentorId) return false;
        if (rule.weekday !== mentorParts.weekday) return false;
        
        // Check containment [Start, End]
        // But also check ALIGNMENT.
        // Calculates offset from start
        const offset = mentorParts.minutes - rule.startMinutes;
        
        if (offset < 0) return false; // Before rule starts
        
        // Check alignment
        if (offset % slotDurationMinutes !== 0) return false;
        
        // Check if slot fits
        const slotEndMinutes = mentorParts.minutes + slotDurationMinutes;
        if (slotEndMinutes > rule.endMinutes) return false;
        
        return true;
    });

    if (validRule) {
        // Found a valid slot start!
        const slotEnd = new Date(currentTs + slotDurationMinutes * msPerMinute);
        const slotId = `${mentorId}-${slotStart.getTime()}`;
        
        // Avoid duplicates if weird overlaps occur (unlikely with strict stepping but safe)
        if (!slots.some(s => s.slotId === slotId)) {
            slots.push({
                slotId,
                mentorId,
                startTs: slotStart.getTime(),
                endTs: slotEnd.getTime(),
            });
        }
    }
  }

  return slots;
}
