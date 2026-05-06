import { View, ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const backgroundColor = true ? lightColor : darkColor; // TODO: Implement theme detection

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
