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
import { selectMentor } from '../store/schedule/scheduleSelectionSlice';
import { selectMentors } from '../store/schedule/selectors';

const MentorSelectionScreen = () => {
  const dispatch = useAppDispatch();

  const mentors = useAppSelector(selectMentors);

  return (
    <ScrollView style={styles.container}>
      {/* ---------- Header ---------- */}
      <Text style={styles.title}>Choose a Mentor</Text>
      <Text style={styles.subtitle}>
        Select a mentor to view their availability and book a session.
      </Text>

      {/* ---------- Mentor Cards ---------- */}
      {mentors.map(mentor => (
        <TouchableOpacity
          key={mentor.user_id}
          style={styles.card}
          onPress={() => dispatch(selectMentor(mentor.user_id))}
        >
          <View style={styles.avatar} />

          <View style={styles.cardContent}>
            <Text style={styles.name}>{mentor.name}</Text>
            <Text style={styles.subject}>Computer Science</Text>

            <View style={styles.metaRow}>
              <Icon name="calendar" size={14} />
              <Text style={styles.metaText}>Timezone: {mentor.timezone}</Text>
            </View>
          </View>

          <Icon name="back" style={styles.chevron} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default MentorSelectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#FFF',
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F9F9F9',
    marginBottom: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DDD',
    marginRight: 12,
  },

  cardContent: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },

  subject: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  metaText: {
    fontSize: 12,
    color: '#555',
  },

  chevron: {
    transform: [{ rotate: '180deg' }],
    opacity: 0.5,
  },
});
