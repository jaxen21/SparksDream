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
import { resetSelection } from '../store/schedule/scheduleSelectionSlice';
import { selectActiveMentor } from '../store/schedule/selectors';

const EmptyStateScreen = () => {
  const dispatch = useAppDispatch();

  const mentor = useAppSelector(selectActiveMentor);

  return (
    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* ---------- Header ---------- */}
        <MentorCard mentor={mentor} />

        {/* ---------- Empty Icon ---------- */}
        <View style={styles.iconWrap}>
          <View style={styles.iconCircle}>
            <Icon name="empty" size={32} color="#9CA3AF" />
          </View>
        </View>

        {/* ---------- Text ---------- */}
        <Text style={styles.title}>No Available Slots</Text>
        <Text style={styles.subtitle}>
          This mentor doesn’t have any available time slots at the moment. Mentors update their availability frequently, so keep an eye out for updates.
        </Text>

        {/* ---------- CTAs ---------- */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => dispatch(resetSelection())}
        >
          <Text style={styles.primaryBtnText}>Notify Me When Available</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>View Other Mentors</Text>
        </TouchableOpacity>

        {/* ---------- Helper Section ---------- */}
        <View style={styles.helperSection}>
          <Text style={styles.helperTitle}>What you can do:</Text>
          <View style={styles.helperList}>
            <Text style={styles.helperItem}>• Enable notifications to get alerted when new slots open.</Text>
            <Text style={styles.helperItem}>• Browse other mentors in Computer Science.</Text>
            <Text style={styles.helperItem}>• Check this mentor’s availability next week.</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default EmptyStateScreen;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#FFF',
    alignItems: 'center',
  },
  iconWrap: {
    marginTop: 40,
    marginBottom: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  primaryBtn: {
    width: '100%',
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
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  secondaryBtnText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  helperSection: {
    width: '100%',
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#F9FAFB',
  },
  helperTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
  },
  helperList: {
    gap: 8,
  },
  helperItem: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});
