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
import { handleBack } from '../store/schedule/navigationActions';
import {
  confirmBooking,
  selectDate,
  selectSlot,
} from '../store/schedule/scheduleSelectionSlice';
import {
  selectActiveMentor,
  selectAvailableSlots,
  selectSelectedDate,
  selectSelectedSlot,
} from '../store/schedule/selectors';
import { submitBookingRequest } from '../store/schedule/asyncActions';
import { getUpcomingWeekDays } from '../utils/dateUtils';

const RescheduleScreen = () => {
  const dispatch = useAppDispatch();

  const selectedDate = useAppSelector(selectSelectedDate);
  const selectedSlot = useAppSelector(selectSelectedSlot);
  const slots = useAppSelector(selectAvailableSlots);
  const mentor = useAppSelector(selectActiveMentor);
  
  const bookingDates = React.useMemo(() => getUpcomingWeekDays(new Date()), []);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------- Header ---------- */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => dispatch(handleBack())}
          style={styles.backBtn}
        >
          <Icon name="back" size={18} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reschedule Session</Text>
      </View>

      {/* ---------- Current Booking ---------- */}
      <View style={styles.currentCard}>
        <Text style={styles.currentLabel}>Current booking</Text>
        <MentorCard mentor={mentor} />

        <View style={styles.currentDetails}>
          <View style={styles.detailItem}>
            <Icon name="calendar" size={16} color="#4B5563" />
            <Text style={styles.detailText}>Tuesday, January 6, 2026</Text>
          </View>
          <View style={styles.detailItem}>
            <Icon name="clock" size={16} color="#4B5563" />
            <Text style={styles.detailText}>10:00 AM - 11:00 AM EST</Text>
          </View>
        </View>
      </View>

      {/* ---------- Info Banner ---------- */}
      <View style={styles.infoBanner}>
        <Icon name="alert" size={16} color="#92400E" />
        <Text style={styles.infoText}>
          Your mentor will be notified of the reschedule request.
        </Text>
      </View>

      {/* ---------- Date Selection ---------- */}
      <View style={styles.sectionHeader}>
        <Icon name="calendar" size={14} color="#6B7280" />
        <Text style={styles.sectionTitle}>Select New Date</Text>
      </View>
      <View style={styles.pillRow}>
        {bookingDates.map(d => (
          <TouchableOpacity
            key={d.date}
            style={[
              styles.datePill,
              selectedDate === d.date && styles.datePillActive,
            ]}
            onPress={() => dispatch(selectDate(d.date))}
          >
            <Text
              style={[
                styles.datePillLabel,
                selectedDate === d.date && styles.datePillLabelActive,
              ]}
            >
              {d.label}
            </Text>
            <Text
              style={[
                styles.datePillValue,
                selectedDate === d.date && styles.datePillValueActive,
              ]}
            >
              {new Date(d.date).getDate()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ---------- Time Slots ---------- */}
      <View style={styles.sectionHeader}>
        <Icon name="clock" size={14} color="#6B7280" />
        <Text style={styles.sectionTitle}>Select New Time</Text>
      </View>

      {slots.length === 0 ? (
        <View style={styles.emptySlots}>
          <Text style={styles.noSlotsText}>
            No slots available for this date
          </Text>
        </View>
      ) : (
        <View style={styles.slotGrid}>
          {slots.map(slot => (
            <TouchableOpacity
              key={slot.slotId}
              style={[
                styles.bookingSlot,
                selectedSlot?.slotId === slot.slotId &&
                  styles.bookingSlotActive,
              ]}
              onPress={() => dispatch(selectSlot(slot.slotId))}
            >
              <Text
                style={[
                  styles.bookingSlotText,
                  selectedSlot?.slotId === slot.slotId &&
                    styles.bookingSlotTextActive,
                ]}
              >
                {new Date(slot.startTs).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}


      <TouchableOpacity
        style={[styles.primaryBtn, !selectedSlot && styles.primaryDisabled]}
        disabled={!selectedSlot}
        onPress={() => {
            dispatch(confirmBooking());
            dispatch(submitBookingRequest());
        }}
      >
        <Text style={styles.primaryText}>Confirm Reschedule</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => dispatch(handleBack())}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default RescheduleScreen;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#FFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backBtn: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#171717',
  },
  currentCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  currentLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  currentDetails: {
    gap: 8,
    marginTop: -10, // Adjust due to MentorCard margin
    paddingLeft: 4,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FEF3C7',
    marginBottom: 24,
  },
  infoText: {
    fontSize: 13,
    color: '#92400E',
    fontWeight: '500',
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
  pillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  datePill: {
    width: 54,
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  datePillActive: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  datePillLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  datePillLabelActive: {
    color: '#DDD6FE',
  },
  datePillValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  datePillValueActive: {
    color: '#FFF',
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 32,
  },
  bookingSlot: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFF',
    minWidth: '30%',
    alignItems: 'center',
  },
  bookingSlotActive: {
    borderColor: '#7C3AED',
    backgroundColor: '#F5F3FF',
  },
  bookingSlotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  bookingSlotTextActive: {
    color: '#7C3AED',
  },
  emptySlots: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 24,
  },
  noSlotsText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  primaryBtn: {
    backgroundColor: '#7C3AED',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryDisabled: {
    backgroundColor: '#E5E7EB',
  },
  primaryText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
  },
});
