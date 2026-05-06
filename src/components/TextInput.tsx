import {
  View,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { ReactNode, useState } from 'react';

interface TextInputProps extends RNTextInputProps {
  label?: string;
  placeholder?: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
  onRightIconPress?: () => void;
  error?: string;
  helperText?: string;
}

const TextInput = ({
  label,
  placeholder,
  icon,
  rightIcon,
  onRightIconPress,
  error,
  helperText,
  secureTextEntry = false,
  style,
  ...props
}: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    labelContainer: {
      marginBottom: 8,
    },
    label: {
      fontSize: 12,
      fontWeight: '600',
      color: '#666',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FFF',
      borderRadius: 12,
      borderWidth: 1,
      paddingHorizontal: 12,
      height: 48,
      borderColor: error ? '#FF6B6B' : isFocused ? '#FF6B6B' : '#E0E0E0',
    },
    icon: {
      marginRight: 8,
      justifyContent: 'center',
    },
    input: {
      flex: 1,
      fontSize: 14,
      color: '#000',
      paddingVertical: 12,
    },
    rightIconButton: {
      padding: 8,
      marginLeft: 8,
    },
    errorText: {
      fontSize: 12,
      color: '#FF6B6B',
      marginTop: 4,
    },
    helperText: {
      fontSize: 12,
      color: '#999',
      marginTop: 4,
    },
  });

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <RNTextInput
          {...props}
          placeholder={placeholder}
          placeholderTextColor="#999"
          secureTextEntry={isSecure}
          style={[styles.input, style]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {rightIcon && (
          <TouchableOpacity
            style={styles.rightIconButton}
            onPress={onRightIconPress}
            activeOpacity={0.7}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
};

export default TextInput;
