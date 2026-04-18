import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../styles/colors';

const Badge = ({
  label,
  variant = 'default',
  size = 'md',
  style,
  labelStyle,
  ...props
}) => {
  const variants = {
    default: {
      backgroundColor: COLORS.surface[600],
      textColor: COLORS.text.secondary,
      borderColor: COLORS.surface[600],
    },
    success: {
      backgroundColor: COLORS.neon.green + '20',
      textColor: COLORS.neon.green,
      borderColor: COLORS.neon.green + '40',
    },
    warning: {
      backgroundColor: COLORS.neon.yellow + '20',
      textColor: COLORS.neon.yellow,
      borderColor: COLORS.neon.yellow + '40',
    },
    error: {
      backgroundColor: COLORS.neon.red + '20',
      textColor: COLORS.neon.red,
      borderColor: COLORS.neon.red + '40',
    },
    info: {
      backgroundColor: COLORS.neon.blue + '20',
      textColor: COLORS.neon.blue,
      borderColor: COLORS.neon.blue + '40',
    },
  };

  const sizes = {
    sm: { paddingVertical: 4, paddingHorizontal: 8, fontSize: 10 },
    md: { paddingVertical: 6, paddingHorizontal: 12, fontSize: 11 },
    lg: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 12 },
  };

  const variant_style = variants[variant];
  const size_style = sizes[size];

  const styles = StyleSheet.create({
    badge: {
      backgroundColor: variant_style.backgroundColor,
      borderColor: variant_style.borderColor,
      borderWidth: 1,
      borderRadius: 20,
      paddingVertical: size_style.paddingVertical,
      paddingHorizontal: size_style.paddingHorizontal,
      alignSelf: 'flex-start',
    },
    label: {
      color: variant_style.textColor,
      fontSize: size_style.fontSize,
      fontWeight: '600',
    },
  });

  return (
    <View style={[styles.badge, style]} {...props}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </View>
  );
};

export default Badge;
