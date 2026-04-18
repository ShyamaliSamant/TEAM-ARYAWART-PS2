import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../../styles/colors';
import { FONTS } from '../../styles/colors';

const Button = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  labelStyle,
  ...props
}) => {
  const variants = {
    primary: {
      backgroundColor: COLORS.neon.green,
      borderColor: COLORS.neon.green,
    },
    secondary: {
      backgroundColor: 'transparent',
      borderColor: COLORS.neon.green,
    },
    danger: {
      backgroundColor: COLORS.neon.red,
      borderColor: COLORS.neon.red,
    },
    warning: {
      backgroundColor: COLORS.neon.yellow,
      borderColor: COLORS.neon.yellow,
    },
  };

  const sizes = {
    sm: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
    md: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6 },
    lg: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: 8 },
  };

  const textColors = {
    primary: '#080c14',
    secondary: COLORS.neon.green,
    danger: '#080c14',
    warning: '#080c14',
  };

  const styles = StyleSheet.create({
    button: {
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 8,
      opacity: disabled ? 0.5 : 1,
      ...variants[variant],
      ...sizes[size],
    },
    label: {
      color: textColors[variant],
      fontWeight: '700',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.button, style]}
      activeOpacity={0.7}
      {...props}
    >
      {loading && <ActivityIndicator color={textColors[variant]} size="small" />}
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default Button;
