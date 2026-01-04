import React, { useEffect } from 'react';
import { BackHandler, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { handleBack } from '../store/schedule/navigationActions';
import { selectBookingStatus } from '../store/schedule/selectors';
import AvailabilityScreen from './AvailabilityScreen';
import ConfirmationScreen from './ConfirmationScreen';
import EmptyStateScreen from './EmptyStateScreen';
import MentorSelectionScreen from './MentorSelectionScreen';
import ReScheduleScreen from './ReScheduleScreen';

const ScheduleRootScreen = () => {
  const dispatch = useAppDispatch();

  const bookingStatus = useAppSelector(selectBookingStatus);

  useEffect(() => {
    const onBackPress = () => {
      dispatch(handleBack());
      return true; // we handled it
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );
    return () => subscription.remove();
  }, [dispatch]);

  switch (bookingStatus) {
    case 'IDLE':
      return <MentorSelectionScreen />;
    case 'SELECTING':
      return <AvailabilityScreen />;
    case 'CONFIRMING':
    case 'SUCCESS':
      return <ConfirmationScreen />;
    case 'CONFLICT':
      return <ReScheduleScreen />;
    case 'EMPTY':
    case 'ERROR':
      return <EmptyStateScreen />;
    default:
      return <View />;
  }
};

export default ScheduleRootScreen;
