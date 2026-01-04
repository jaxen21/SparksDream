import { getUpcomingWeekDays } from '../../utils/dateUtils';
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/rootReducer';
import { getAvailableSlots } from '../../domain/availability/getAvailableSlots';
import { Slot } from '../../domain/availability/slotTypes';
import { User } from '../../domain/user/types';
import { DaySlots } from './selectionTypes';

/**
 * Base selectors
 */
export const selectUsers = (state: RootState) => state.scheduleDomain.users;

export const selectScheduleDomain = (state: RootState) => state.scheduleDomain;

export const selectScheduleSelection = (state: RootState) =>
  state.scheduleSelection;

/**
 * Primitive selections
 */
export const selectMentorId = (state: RootState) =>
  state.scheduleSelection.mentorId;

export const selectSelectedDate = (state: RootState) =>
  state.scheduleSelection.selectedDate;

export const selectBookingStatus = (state: RootState) =>
  state.scheduleSelection.bookingStatus;

export const selectWeeklyAvailability = (state: RootState) =>
  state.scheduleDomain.weeklyAvailability;

export const selectAvailabilityOverrides = (state: RootState) =>
  state.scheduleDomain.availabilityOverrides;

export const selectBookings = (state: RootState) =>
  state.scheduleDomain.bookings;

/**
 * Derived: available slots for current mentor & date
 */
export const selectAvailableSlots = createSelector(
  [
    selectMentorId,
    selectSelectedDate,
    selectWeeklyAvailability,
    selectAvailabilityOverrides,
    selectBookings,
    selectUsers,
  ],
  (
    mentorId,
    date,
    weeklyAvailability,
    availabilityOverrides,
    bookings,
    users,
  ): Slot[] => {
    if (!mentorId || !date) return [];
    
    const mentor = users.find(u => u.user_id === mentorId);
    if (!mentor) return [];

    return getAvailableSlots(
      mentorId,
      date,
      weeklyAvailability,
      availabilityOverrides,
      [], // Pass empty bookings to simulate stale frontend cache, allowing user to triggering backend conflict
      mentor.timezone
    );
  },
);

/**
 * Derived: should show empty state
 */
export const selectIsEmptyState = (state: RootState): boolean => {
  const status = selectBookingStatus(state);

  if (status !== 'SELECTING') {
    return false;
  }

  const slots = selectAvailableSlots(state);
  return slots.length === 0;
};

/**
 * Derived: selected slot details
 */
export const selectSelectedSlot = (state: RootState): Slot | null => {
  const slotId = state.scheduleSelection.selectedSlotId;
  if (!slotId) return null;

  const slots = selectAvailableSlots(state);
  return slots.find(slot => slot.slotId === slotId) || null;
};

// Add selector for viewDate
export const selectViewDate = (state: RootState) => state.scheduleSelection.viewDate;

export const selectWeeklyAvailabilityView = createSelector(
  [
    selectMentorId,
    selectSelectedDate,
    selectViewDate,
    selectWeeklyAvailability,
    selectAvailabilityOverrides,
    selectBookings,
    selectUsers,
  ],
  (
    mentorId,
    selectedDate,
    viewDate,
    weeklyAvailability,
    availabilityOverrides,
    bookings,
    users,
  ): DaySlots[] => {
    if (!mentorId) return [];
    
    const mentor = users.find(u => u.user_id === mentorId);
    if (!mentor) return [];

    let baseDate = new Date();
    
    // Priority: viewDate > selectedDate > today
    if (viewDate) {
        baseDate = new Date(`${viewDate}T00:00:00`);
    } else if (selectedDate) {
        baseDate = new Date(`${selectedDate}T00:00:00`);
    }

    // Generate week days starting from baseDate (or next Monday relative to baseDate)
    const weekDays = getUpcomingWeekDays(baseDate);

    return weekDays.map(dayInfo => {
       const slots = getAvailableSlots(
        mentorId,
        dayInfo.date,
        weeklyAvailability,
        availabilityOverrides,
        [], // Simulate stale cache
        mentor.timezone
      );

      return {
        date: dayInfo.date,
        dayLabel: dayInfo.label,
        slots,
      };
    });
  },
);

export const selectActiveMentor = (state: RootState): User | null => {
  const mentorId = state.scheduleSelection.mentorId;
  if (!mentorId) return null;

  return (
    state.scheduleDomain.users.find(user => user.user_id === mentorId) || null
  );
};

export const selectMentors = createSelector([selectUsers], (users): User[] =>
  users.filter(user => user.role === 'MENTOR'),
);
