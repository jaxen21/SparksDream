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
import { submitBookingRequest } from '../store/schedule/asyncActions';
import { handleBack } from '../store/schedule/navigationActions';
import {
  changeWeek,
  confirmBooking,
  selectDate,
  selectSlot,
} from '../store/schedule/scheduleSelectionSlice';
import {
  selectActiveMentor,
  selectAvailableSlots,
  selectSelectedDate,
  selectSelectedSlot,
  selectWeeklyAvailabilityView,
} from '../store/schedule/selectors';
import { getUpcomingWeekDays } from '../utils/dateUtils';

const AvailabilityScreen = () => {
  const dispatch = useAppDispatch();

  const week = useAppSelector(selectWeeklyAvailabilityView);
  const slots = useAppSelector(selectAvailableSlots);
  const selectedDate = useAppSelector(selectSelectedDate);
  const selectedSlot = useAppSelector(selectSelectedSlot);

  const isBookingMode = selectedDate !== null;
  const mentor = useAppSelector(selectActiveMentor);

  // Dynamic booking dates derived from selector (week)
  
  const userTimezone = React.useMemo(() => {
    // Get user's local timezone
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ---------- Header ---------- */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => dispatch(handleBack())}
          style={styles.backBtn}
        >
          <Text style={styles.navArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isBookingMode ? 'Book a Session' : 'Mentor Availability'}
        </Text>
      </View>

      {/* ---------- Mentor Card ---------- */}
      <MentorCard mentor={mentor} />

      <View style={styles.bodyContainer}>
        {week.length > 0 && (
          <View style={styles.weekSelector}>
             <TouchableOpacity style={styles.navBtn} onPress={() => dispatch(changeWeek(-1))}>
                <Text style={styles.navArrow}>‹</Text>
             </TouchableOpacity>
             
            <Text style={styles.weekText}>
              {new Date(week[0].date).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              })}
              {' – '}
              {new Date(week[week.length - 1].date).toLocaleDateString(
                undefined,
                { month: 'short', day: 'numeric' },
              )}
            </Text>
            
            <TouchableOpacity style={styles.navBtn} onPress={() => dispatch(changeWeek(1))}>
                <Text style={styles.navArrow}>›</Text>
             </TouchableOpacity>
          </View>
        )}

        {/* ---------- BODY ---------- */}
        {!isBookingMode ? (
          /* ===== READ-ONLY AVAILABILITY MODE ===== */
          <View style={styles.availabilityList}>
            {week.map(day => (
              <TouchableOpacity
                key={day.date}
                style={styles.daySection}
                onPress={() => dispatch(selectDate(day.date))}
                activeOpacity={0.7}
              >
                <View style={styles.dayHeader}>
                  <Text style={styles.dayName}>{day.dayLabel}</Text>
                  <Text style={styles.dayDateSub}>
                    {new Date(day.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Text>
                </View>

                {day.slots.length === 0 ? (
                  <View style={styles.emptySlots}>
                    <Text style={styles.noSlotsText}>No slots available</Text>
                  </View>
                ) : (
                  <View style={styles.slotRow}>
                    {day.slots.map(slot => (
                      <View key={slot.slotId} style={styles.slotPill}>
                        <Icon name="clock" size={12} color="#7C3AED" />
                        <Text style={styles.slotPillText}>
                          {new Date(slot.startTs).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            ))}
            <View style={styles.footerInfo}>
              <Text style={styles.helperText}>
                Viewing read-only schedule. Select a time slot from the booking
                screen to schedule a session.
              </Text>
            </View>
          </View>
        ) : (
          /* ===== BOOKING MODE ===== */
          <View>
            {/* Steps indicator */}
            <View style={styles.steps}>
              <View style={styles.stepItem}>
                <View style={[styles.stepDot, styles.dotActive]} />
                <Text style={styles.stepTextActive}>Date</Text>
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepItem}>
                <View style={[styles.stepDot, styles.dotActive]} />
                <Text style={styles.stepTextActive}>Time</Text>
              </View>
            </View>

            {/* Date Selection */}
            <View style={styles.sectionHeader}>
              <Icon name="calendar" size={14} color="#6B7280" />
              <Text style={styles.sectionTitle}>Select Date</Text>
            </View>
            <View style={styles.pillRow}>
          {week.map(d => (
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
                {d.dayLabel}
              </Text>
              <Text
                style={[
                  styles.datePillValue,
                  selectedDate === d.date && styles.datePillValueActive,
                ]}
              >
                 {new Date(d.date + 'T00:00:00').getDate()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

            {/* Time Selection */}
            <View style={styles.sectionHeader}>
              <Icon name="clock" color="#6B7280" />
              <Text style={styles.sectionTitle}>Select Time</Text>
            </View>
            <Text style={styles.timezoneInfo}>Timezone: {userTimezone}</Text>

            {slots.length === 0 ? (
              <View style={styles.emptyBooking}>
                <Icon name="alert" size={32} color="#D1D5DB" />
                <Text style={styles.noSlotsLarge}>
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

            {/* CTA */}
            <TouchableOpacity
              style={[
                styles.confirmBtn,
                !selectedSlot && styles.confirmBtnDisabled,
              ]}
              disabled={!selectedSlot}
              onPress={() => {
                dispatch(confirmBooking());
                dispatch(submitBookingRequest());
              }}
            >
              <Text style={styles.confirmBtnText}>Confirm Booking</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default AvailabilityScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backBtn: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#171717',
  },
  bodyContainer: {
    padding: 16,
  },
  weekSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderColor: '#F3F4F6',
  },
  weekText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  weekNav: {
    flexDirection: 'row',
    gap: 8,
  },
  navBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navArrow: {
    fontSize: 20,
    color: '#374151',
    lineHeight: 20,
  },
  availabilityList: {
    gap: 16,
  },
  daySection: {
    gap: 12,
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    borderColor: '#F3F4F6',
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  dayDateSub: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  slotRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#E9E3FF',
  },
  slotPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7C3AED',
  },
  emptySlots: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
  },
  noSlotsText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  footerInfo: {
    marginTop: 20,
    paddingHorizontal: 8,
  },
  helperText: {
    fontSize: 12,
    color: '#9CA3AF',
    lineHeight: 18,
    textAlign: 'center',
  },
  steps: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 8,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  dotActive: {
    backgroundColor: '#7C3AED',
  },
  stepTextActive: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  stepLine: {
    width: 20,
    height: 1,
    backgroundColor: '#E5E7EB',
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
  timezoneInfo: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 12,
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
  confirmBtn: {
    backgroundColor: '#7C3AED',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  confirmBtnDisabled: {
    backgroundColor: '#E5E7EB',
  },
  confirmBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyBooking: {
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  noSlotsLarge: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
