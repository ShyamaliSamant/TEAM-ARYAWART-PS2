import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';
import Card from '../../components/common/Card';

export default function Technician() {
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
    taskItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.surface[600],
    },
    taskIcon: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: COLORS.neon.blue + '20',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: COLORS.neon.blue + '40',
    },
    taskContent: {
      flex: 1,
      gap: 4,
    },
    taskTitle: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.text.primary,
      fontWeight: '600',
    },
    taskDescription: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.secondary,
    },
    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: COLORS.neon.green + '20',
      borderWidth: 1,
      borderColor: COLORS.neon.green + '40',
    },
    statusText: {
      ...TYPOGRAPHY.caption,
      color: COLORS.neon.green,
      fontWeight: '700',
    },
  });

  const tasks = [
    {
      title: 'Review Critical Anomaly',
      description: 'Machine #12 detected critical bearing wear pattern',
      status: 'Urgent',
      icon: 'alert-circle',
    },
    {
      title: 'Verify Maintenance Schedule',
      description: 'Confirm preventive maintenance for Machine #8',
      status: 'Scheduled',
      icon: 'calendar-check',
    },
    {
      title: 'Trend Analysis',
      description: 'Analyze 30-day vibration patterns for compliance',
      status: 'In Progress',
      icon: 'chart-line',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="cpu-64-bit"
            size={24}
            color={COLORS.neon.blue}
          />
          <Text style={styles.title}>Technician Dashboard</Text>
        </View>

        <Text style={styles.subtitle}>
          Your assigned tasks and recommended actions
        </Text>

        <Card title="Critical Tasks">
          {tasks.map((task, idx) => (
            <View
              key={idx}
              style={[
                styles.taskItem,
                idx === tasks.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.taskIcon}>
                <MaterialCommunityIcons
                  name={task.icon}
                  size={18}
                  color={COLORS.neon.blue}
                />
              </View>
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDescription}>{task.description}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{task.status}</Text>
              </View>
            </View>
          ))}
        </Card>

        <Card title="Machine Health Summary">
          <View style={{ gap: 10 }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 8,
              }}
            >
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Machines Online
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.neon.green, fontWeight: '700' }}>
                12/12
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 8,
              }}
            >
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Requiring Attention
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.neon.yellow, fontWeight: '700' }}>
                2
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 8,
              }}
            >
              <Text style={{ ...TYPOGRAPHY.bodySmall, color: COLORS.text.secondary }}>
                Critical Status
              </Text>
              <Text style={{ ...TYPOGRAPHY.h6, color: COLORS.neon.red, fontWeight: '700' }}>
                1
              </Text>
            </View>
          </View>
        </Card>

        <Card title="Recommended Actions">
          <View style={{ gap: 10 }}>
            <Text
              style={{
                ...TYPOGRAPHY.bodySmall,
                color: COLORS.text.secondary,
              }}
            >
              • Schedule bearing replacement for Machine #12 within 24 hours
            </Text>
            <Text
              style={{
                ...TYPOGRAPHY.bodySmall,
                color: COLORS.text.secondary,
              }}
            >
              • Replace cooling fluid in Machine #8 (overdue by 2 days)
            </Text>
            <Text
              style={{
                ...TYPOGRAPHY.bodySmall,
                color: COLORS.text.secondary,
              }}
            >
              • Verify alignment of Machine #3 (vibration offset detected)
            </Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
