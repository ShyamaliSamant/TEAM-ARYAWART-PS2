import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';

const AIAgentPanel = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.surface[700],
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
      gap: 12,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.neon.green + '15',
    },
    headerTitle: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.neon.blue,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    card: {
      backgroundColor: COLORS.surface[800],
      borderRadius: 8,
      padding: 10,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
    },
    label: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginBottom: 6,
    },
    value: {
      ...TYPOGRAPHY.h6,
      color: COLORS.neon.blue,
      fontWeight: '700',
    },
    recommendation: {
      ...TYPOGRAPHY.bodyXSmall,
      color: COLORS.text.secondary,
      lineHeight: 16,
      marginTop: 8,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="robot"
          size={16}
          color={COLORS.neon.blue}
        />
        <Text style={styles.headerTitle}>AI Agent</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Decision</Text>
        <Text style={styles.value}>Continue Operation</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Recommendation</Text>
        <Text style={styles.recommendation}>
          All systems nominal. Vibration within safe parameters. Continue
          monitoring every 5 minutes.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Confidence</Text>
        <Text style={styles.value}>98%</Text>
      </View>
    </View>
  );
};

export default AIAgentPanel;
