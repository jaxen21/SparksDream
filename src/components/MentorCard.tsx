import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { User } from '../domain/user/types';

interface MentorCardProps {
  mentor: User | null;
}

const MentorCard: React.FC<MentorCardProps> = ({ mentor }) => {
  if (!mentor) return null;

  return (
    <View style={styles.card}>
      <View style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{mentor.name}</Text>
        <Text style={styles.role}>Computer Science</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E7EB',
  },
  info: {
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  role: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
});

export default MentorCard;
