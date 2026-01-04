import { createSlice } from '@reduxjs/toolkit';

import { mockDB } from '../../data/mockDatabase';

import { normalizeWeeklyAvailability } from '../../domain/availability/normalize';
import { normalizeAvailabilityOverrides } from '../../domain/availability/normalizeOverrides';
import { normalizeBookings } from '../../domain/booking/normalize';

import { ScheduleDomainState } from './types';

const initialState: ScheduleDomainState = {
  users: mockDB.users,
  weeklyAvailability: normalizeWeeklyAvailability(
    mockDB.mentorWeeklyAvailability,
  ),
  availabilityOverrides: normalizeAvailabilityOverrides(
    mockDB.availabilityOverrides,
  ),
  bookings: normalizeBookings(mockDB.bookings),
};

export const scheduleDomainSlice = createSlice({
  name: 'scheduleDomain',
  initialState,
  reducers: {
    // Intentionally empty
    // This slice is read-only for now
  },
});

const scheduleDomainReducer = scheduleDomainSlice.reducer;
export default scheduleDomainReducer;
