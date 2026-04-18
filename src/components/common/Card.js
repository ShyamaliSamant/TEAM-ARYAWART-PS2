import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

const Card = ({
  title,
  children,
  variant = 'default',
  style,
  contentStyle,
  ...props
}) => {
  const variants = {
    default: {
      backgroundColor: COLORS.surface[700],
      borderColor: COLORS.surface[600],
    },
    elevated: {
      backgroundColor: COLORS.surface[700],
      borderColor: COLORS.neon.green + '30',
      shadowColor: COLORS.neon.green,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    critical: {
      backgroundColor: COLORS.surface[700],
      borderColor: COLORS.neon.red + '50',
    },
  };

  const styles = StyleSheet.create({
    card: {
      borderRadius: 12,
      borderWidth: 1,
      padding: 16,
      ...variants[variant],
    },
    titleText: {
      ...TYPOGRAPHY.h6,
      color: COLORS.text.primary,
      marginBottom: 12,
    },
  });

  return (
    <View style={[styles.card, style]} {...props}>
      {title && <Text style={styles.titleText}>{title}</Text>}
      <View style={contentStyle}>{children}</View>
    </View>
  );
};

export default Card;
