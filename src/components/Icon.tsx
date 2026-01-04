import React from 'react';
import { Text, View } from 'react-native';

export type IconName =
  | 'back'
  | 'close'
  | 'check'
  | 'calendar'
  | 'clock'
  | 'alert'
  | 'empty';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: object;
}

const ICON_MAP: Record<IconName, string> = {
  back: '‹',
  close: '✕',
  check: '✓',
  calendar: '📅',
  clock: '🕒',
  alert: '⚠️',
  empty: '📭',
};

const Icon: React.FC<IconProps> = ({
  name,
  size,
  color = '#333',
  style = {},
}) => {
  return (
    <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Text style={{ fontSize: size, color: color }}>
        {ICON_MAP[name]}
      </Text>
    </View>
  );
};

export default Icon;
