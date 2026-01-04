import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../../app/rootReducer';
import { mockDB } from '../../data/mockDatabase';
import { markConflict, markSuccess } from './scheduleSelectionSlice';

export const submitBookingRequest = createAsyncThunk<void, void, { state: RootState }>(
  'schedule/submitBooking',
  async (_, { getState, dispatch }) => {
    // 1. Simulate Network Delay
    await new Promise<void>(resolve => setTimeout(() => resolve(), 1000));

    const state = getState();
    const { mentorId, selectedSlotId } = state.scheduleSelection;
    
    if (!mentorId || !selectedSlotId) {
        dispatch(markConflict({ reason: "Invalid selection" }));
        return;
    }

    // Parse selected slot
    const parts = selectedSlotId.split('-'); // e.g. mentor_01-1736348400000
    const timestampStr = parts[parts.length - 1]; 
    const slotStartTs = parseInt(timestampStr, 10);
    const slotDurationMs = 60 * 60 * 1000; // Assume 60 mins for now
    const slotEndTs = slotStartTs + slotDurationMs;
    
    const slotStartDate = new Date(slotStartTs);
    
    // 2. Deterministic Conflict Check (Wednesday 10AM)
    // To allow user to reliably test conflict screen.
    const day = slotStartDate.getDay(); // 3 = Wed
    const hours = slotStartDate.getHours();
    
    if (day === 3 && hours === 10) {
        dispatch(markConflict({ reason: "Mentor became unavailable just now." }));
        return;
    }

    // 3. Check against MockDB Bookings (Simulate Backend DB check)
    // Filter bookings for this mentor
    const mentorBookings = mockDB.bookings.filter(b => b.mentor_id === mentorId);
    
    const hasOverlap = mentorBookings.some(booking => {
        const bStart = new Date(booking.start_datetime).getTime();
        const bEnd = new Date(booking.end_datetime).getTime();
        
        // Overlap logic: StartA < EndB && EndA > StartB
        return slotStartTs < bEnd && slotEndTs > bStart;
    });

    if (hasOverlap) {
         dispatch(markConflict({ reason: "This slot matches an existing booking in our database." }));
         return;
    }

    dispatch(markSuccess());
  }
);
