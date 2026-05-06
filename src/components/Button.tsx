import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
  ActivityIndicator,
  View
} from 'react-native';
import { ReactNode } from 'react';

interface ButtonProps extends TouchableOpacityProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  disabled = false,
  style,
  ...props
}: ButtonProps) => {
  const styles = StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 24,
      flexDirection: 'row',
      gap: 8,
    },
    primary: {
      backgroundColor: '#FF6B6B',
      height: 48,
      paddingHorizontal: 20,
    },
    secondary: {
      backgroundColor: '#F5F5F5',
      height: 48,
      paddingHorizontal: 20,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: '#FF6B6B',
      height: 48,
      paddingHorizontal: 20,
    },
    sm: { height: 36, paddingHorizontal: 16 },
    md: { height: 48, paddingHorizontal: 20 },
    lg: { height: 56, paddingHorizontal: 24 },
    disabled: { opacity: 0.5 },
  });

  const textStyles = StyleSheet.create({
    base: {
      fontWeight: '600',
      textAlign: 'center',
    },
    primary: { color: '#FFF' },
    secondary: { color: '#000' },
    outline: { color: '#FF6B6B' },
    sm: { fontSize: 12 },
    md: { fontSize: 14 },
    lg: { fontSize: 16 },
  });

  const sizeStyles = {
    sm: styles.sm,
    md: styles.md,
    lg: styles.lg,
  };

  const variantStyles = {
    primary: styles.primary,
    secondary: styles.secondary,
    outline: styles.outline,
  };

  const variantTextStyles = {
    primary: textStyles.primary,
    secondary: textStyles.secondary,
    outline: textStyles.outline,
  };

  return (
    <TouchableOpacity
      {...props}
      disabled={disabled || isLoading}
      style={[
        styles.base,
        variantStyles[variant],
        sizeStyles[size],
        disabled && styles.disabled,
        style,
      ]}
      activeOpacity={0.7}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'secondary' ? '#000' : '#FFF'}
          size="small"
        />
      ) : (
        <>
          {icon}
          {typeof children === 'string' ? (
            <Text style={[textStyles.base, variantTextStyles[variant], textStyles[size]]}>
              {children}
            </Text>
          ) : (
            children
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
