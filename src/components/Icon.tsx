import { Text, TextStyle } from 'react-native';

const ICONS: Record<string, string> = {
  Eye: '👁',
  EyeOff: '🙈',
  Lock: '🔒',
  Bell: '🔔',
  BarChart3: '📊',
  Calendar: '📅',
  Percent: '%',
  LogIn: '↪',
  LogOut: '↩',
  Clock: '🕐',
  Home: '🏠',
  History: '📋',
  User: '👤',
};

interface IconProps {
  name: keyof typeof ICONS;
  size?: number;
  color?: string;
  style?: TextStyle;
}

export default function Icon({ name, size = 16, color, style }: IconProps) {
  return (
    <Text style={[{ fontSize: size, color, lineHeight: size * 1.2 }, style]}>
      {ICONS[name] || '•'}
    </Text>
  );
}
