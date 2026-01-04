import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import ScheduleRootScreen from './src/screens/ScheduleRootScreen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScheduleRootScreen />
      </SafeAreaView>
    </Provider>
  );
}
