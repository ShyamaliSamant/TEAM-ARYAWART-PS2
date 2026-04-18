import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';
import Card from '../../components/common/Card';

export default function Logs() {
  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: COLORS.surface[900],
    },
    scrollContent: {
      flexGrow: 1,
      padding: 16,
      gap: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 12,
    },
    title: {
      ...TYPOGRAPHY.h5,
      color: COLORS.text.primary,
      fontWeight: '700',
    },
    subtitle: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      marginBottom: 16,
    },
    logEntry: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.surface[600],
    },
    logTime: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      minWidth: 60,
    },
    logContent: {
      flex: 1,
      gap: 2,
    },
    logTitle: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.text.primary,
      fontWeight: '600',
    },
    logDescription: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.secondary,
    },
    logSeverity: {
      fontSize: 10,
      fontWeight: '700',
      textTransform: 'uppercase',
      minWidth: 50,
      textAlign: 'right',
    },
  });

  const logs = [
    {
      time: '14:32:01',
      title: 'Critical Alert',
      description: 'Bearing failure detected on Machine #12',
      severity: 'CRITICAL',
      color: COLORS.neon.red,
    },
    {
      time: '14:30:15',
      title: 'Warning Level Exceeded',
      description: 'Vibration amplitude above threshold (Machine #8)',
      severity: 'WARNING',
      color: COLORS.neon.yellow,
    },
    {
      time: '14:28:42',
      title: 'Pattern Detected',
      description: 'Harmonic distortion increasing trend (Machine #3)',
      severity: 'INFO',
      color: COLORS.neon.blue,
    },
    {
      time: '14:25:10',
      title: 'Maintenance Completed',
      description: 'Scheduled maintenance finished for Machine #5',
      severity: 'SUCCESS',
      color: COLORS.neon.green,
    },
    {
      time: '14:20:33',
      title: 'System Check',
      description: 'All monitoring systems operational',
      severity: 'INFO',
      color: COLORS.neon.blue,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="file-document"
            size={24}
            color={COLORS.neon.blue}
          />
          <Text style={styles.title}>System Logs</Text>
        </View>

        <Text style={styles.subtitle}>
          Recent events and system activities
        </Text>

        <Card title="Event History">
          {logs.map((log, idx) => (
            <View
              key={idx}
              style={[
                styles.logEntry,
                idx === logs.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <Text style={styles.logTime}>{log.time}</Text>
              <View style={styles.logContent}>
                <Text style={styles.logTitle}>{log.title}</Text>
                <Text style={styles.logDescription}>{log.description}</Text>
              </View>
              <Text style={[styles.logSeverity, { color: log.color }]}>
                {log.severity}
              </Text>
            </View>
          ))}
        </Card>

        <Card title="Statistics">
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Total Events (24h)
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.text.primary, fontWeight: '700' }}>
                1,247
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Critical Events
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.neon.red, fontWeight: '700' }}>
                3
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Warnings
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.neon.yellow, fontWeight: '700' }}>
                12
              </Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
