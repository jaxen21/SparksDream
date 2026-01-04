import { RootState } from '../../app/rootReducer';
import { AppDispatch } from '../../app/store';
import { clearDateAndSlot, resetSelection } from './scheduleSelectionSlice';

export const handleBack =
  () => (dispatch: AppDispatch, getState: () => RootState) => {
    const state = getState();
    const { selectedDate } = state.scheduleSelection;
    const flowState = state.scheduleSelection.bookingStatus;

    // Booking mode → go back to availability view
    if (flowState === 'SELECTING' && selectedDate) {
      dispatch(clearDateAndSlot());
      return;
    }

    // Availability root → go back to mentor selection
    if (flowState === 'SELECTING') {
      dispatch(resetSelection());
      return;
    }

    // Confirmation / Reschedule / Empty → back to availability
    dispatch(clearDateAndSlot());
  };
