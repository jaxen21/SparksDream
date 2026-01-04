import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import Icon from '../components/Icon';
import MentorCard from '../components/MentorCard';
import { clearDateAndSlot, resetSelection } from '../store/schedule/scheduleSelectionSlice';
import {
  selectActiveMentor,
  selectBookingStatus,
  selectSelectedSlot,
} from '../store/schedule/selectors';

const ConfirmationScreen = () => {
  const dispatch = useAppDispatch();

  const slot = useAppSelector(selectSelectedSlot);
  const mentor = useAppSelector(selectActiveMentor);
  const status = useAppSelector(selectBookingStatus);

  if (!slot) return null;
  
  if (status === 'CONFIRMING') {
      return (
         <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
             <Text style={styles.title}>Confirming Booking...</Text>
             <Text style={styles.subtitle}>Please wait while we secure your slot.</Text>
         </View>
      );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ---------- Header ---------- */}
        <View style={styles.headerRow}>
          <TouchableOpacity 
            onPress={() => dispatch(clearDateAndSlot())}
            style={styles.closeBtn}
          >
            <Icon name="close" size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        {/* ---------- Success Icon ---------- */}
        <View style={styles.successIconWrapper}>
          <View style={styles.checkCircle}>
            <Icon name="check" size={40} color="#FFF" />
          </View>
        </View>

        {/* ---------- Title & Message ---------- */}
        <Text style={styles.title}>Booking Confirmed</Text>
        <Text style={styles.subtitle}>
          Your session with {mentor?.name} is confirmed!
        </Text>

        {/* ---------- Mentor Card ---------- */}
        <MentorCard mentor={mentor} />

        {/* ---------- Booking Details ---------- */}
        <View style={styles.detailCard}>
          <View style={styles.detailItem}>
            <Icon name="calendar" size={18} color="#6B7280" />
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>Tuesday, January 6, 2026</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Icon name="clock" size={18} color="#6B7280" />
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>
                {new Date(slot.startTs).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}{' '}
                –{' '}
                {new Date(slot.endTs).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          </View>

          <View style={styles.detailItem}>
             <Icon name="alert" size={18} color="#6B7280" />
             <View style={styles.detailTextWrapper}>
               <Text style={styles.detailLabel}>Timezone</Text>
               <Text style={styles.detailValue}>Eastern Standard Time (EST)</Text>
             </View>
          </View>
        </View>

        <View style={styles.infoBox}>
            <Text style={styles.infoBoxText}>
                A calendar invitation has been sent to your email. You’ll receive a reminder 24 hours before the session.
            </Text>
        </View>

        {/* ---------- CTAs ---------- */}
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Add to Calendar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
            style={styles.secondaryBtn}
            onPress={() => dispatch(resetSelection())}
        >
          <Text style={styles.secondaryBtnText}>View My Sessions</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ConfirmationScreen;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#FFF',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  closeBtn: {
    padding: 4,
  },
  successIconWrapper: {
    alignItems: 'center',
    marginBottom: 16,
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 32,
    fontWeight: '500',
  },
  detailCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailTextWrapper: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '600',
  },
  infoBox: {
    paddingHorizontal: 8,
    marginBottom: 32,
  },
  infoBoxText: {
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 20,
    textAlign: 'center',
  },
  primaryBtn: {
    backgroundColor: '#7C3AED',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
