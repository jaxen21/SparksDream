import { combineReducers } from '@reduxjs/toolkit';
import scheduleDomainReducer from '../store/schedule/scheduleDomainSlice';
import scheduleSelectionReducer from '../store/schedule/scheduleSelectionSlice';

export const rootReducer = combineReducers({
  scheduleDomain: scheduleDomainReducer,
  scheduleSelection: scheduleSelectionReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
