import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ScheduleSelectionState } from './selectionTypes';

const initialState: ScheduleSelectionState = {
  mentorId: null,
  selectedDate: null,
  selectedSlotId: null,
  bookingStatus: 'IDLE',
  conflictReason: undefined,
  viewDate: '2025-01-06', // Start in Mock Data week
};

export const scheduleSelectionSlice = createSlice({
  name: 'scheduleSelection',
  initialState,
  reducers: {
    selectMentor(state, action: PayloadAction<string>) {
      state.mentorId = action.payload;
      state.bookingStatus = 'SELECTING';
      state.selectedDate = null;
      state.selectedSlotId = null;
      state.conflictReason = undefined;
    },

    selectDate(state, action: PayloadAction<string>) {
      state.selectedDate = action.payload;
      state.selectedSlotId = null;
      state.bookingStatus = 'SELECTING';
      state.conflictReason = undefined;
    },

    selectSlot(state, action: PayloadAction<string>) {
      state.selectedSlotId = action.payload;
      if (state.bookingStatus === 'CONFLICT') {
          state.bookingStatus = 'SELECTING';
          state.conflictReason = undefined;
      }
    },
    confirmBooking(state) {
      state.bookingStatus = 'CONFIRMING';
      state.conflictReason = undefined;
    },

    markEmpty(state) {
      state.bookingStatus = 'EMPTY';
      state.selectedSlotId = null;
    },

    markSuccess(state) {
      state.bookingStatus = 'SUCCESS';
    },

    markConflict(state, action: PayloadAction<{ reason: string }>) {
      state.bookingStatus = 'CONFLICT';
      state.conflictReason = action.payload.reason;
    },

    markError(state) {
      state.bookingStatus = 'ERROR';
    },

    clearDateAndSlot(state) {
      state.selectedDate = null;
      state.selectedSlotId = null;
      state.bookingStatus = 'SELECTING';
      state.conflictReason = undefined;
    },

    changeWeek(state, action: PayloadAction<number>) {
       const currentBase = state.viewDate || (state.selectedDate ? state.selectedDate : new Date().toISOString().slice(0, 10));
       
       // Ensure Local Date construction
       const baseStr = currentBase.includes('T') ? currentBase : `${currentBase}T00:00:00`;
       const d = new Date(baseStr);
       
       // 1. Align current view to Monday (Start of Week)
       // This fixes any drift or timezone shifted starts (e.g. if Jan 6 shifted to Jan 5 Sun)
       const currentDay = d.getDay(); // 0=Sun, 1=Mon...
       const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1;
       d.setDate(d.getDate() - distanceToMonday);
       
       // 2. Add Week Offset (7 days)
       d.setDate(d.getDate() + (action.payload * 7));
       
       // Format back to YYYY-MM-DD (Local)
       const year = d.getFullYear();
       const month = String(d.getMonth() + 1).padStart(2, '0');
       const day = String(d.getDate()).padStart(2, '0');
       
       state.viewDate = `${year}-${month}-${day}`;
    },
    
    resetSelection(state) {
      state.mentorId = null;
      state.selectedDate = null;
      state.selectedSlotId = null;
      state.bookingStatus = 'IDLE';
      state.conflictReason = undefined;
      state.viewDate = undefined;
    },
  },
});

export const {
  selectMentor,
  selectDate,
  selectSlot,
  markEmpty,
  markConflict,
  markError,
  markSuccess,
  confirmBooking,
  clearDateAndSlot,
  changeWeek,
  resetSelection,
} = scheduleSelectionSlice.actions;

const scheduleSelectionReducer = scheduleSelectionSlice.reducer;

export default scheduleSelectionReducer;
