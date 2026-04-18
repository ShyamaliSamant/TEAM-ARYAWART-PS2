import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Pressable,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSimulation } from '../../context/SimulationContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const FLOW_STEPS = [
  {
    icon: 'microphone',
    label: 'Capture Sound',
    description:
      'Industrial microphone array captures high-frequency acoustic emissions',
    color: COLORS.neon.blue,
  },
  {
    icon: 'chart-box',
    label: 'Extract Features',
    description: 'MFCC, Mel-spectrogram, and FFT feature extraction pipeline',
    color: COLORS.neon.purple,
  },
  {
    icon: 'brain',
    label: 'AI Detection',
    description:
      'CNN + LSTM model classifies defect type with confidence scoring',
    color: COLORS.neon.green,
  },
  {
    icon: 'flash',
    label: 'Smart Decision',
    description:
      'AI agent evaluates risk and dispatches automated or manual response',
    color: COLORS.neon.yellow,
  },
  {
    icon: 'account-check',
    label: 'Human Verification',
    description: 'Technician dashboard for review, override, and escalation',
    color: COLORS.neon.red,
  },
];

const FEATURES = [
  {
    icon: 'microphone',
    title: 'Real-Time Monitoring',
    description:
      'Continuous acoustic surveillance at 44.1kHz with sub-second anomaly detection latency.',
    color: COLORS.neon.blue,
  },
  {
    icon: 'brain',
    title: 'CNN + LSTM Model',
    description:
      'Deep learning pipeline trained on 50k+ labeled industrial defect signals.',
    color: COLORS.neon.green,
  },
  {
    icon: 'flash',
    title: 'AI Agent Decisions',
    description:
      'Autonomous decision engine selects optimal corrective action in milliseconds.',
    color: COLORS.neon.yellow,
  },
  {
    icon: 'cpu-64-bit',
    title: 'Digital Twin',
    description:
      'Real-time virtual machine replica reflects live operational state and predicted failure modes.',
    color: COLORS.neon.purple,
  },
  {
    icon: 'eye',
    title: 'Predictive Maintenance',
    description:
      'Failure forecasting up to 72 hours in advance using temporal acoustic patterns.',
    color: COLORS.neon.red,
  },
  {
    icon: 'source-branch',
    title: 'Human-in-the-Loop',
    description:
      'Technician workflow integration ensures critical decisions include expert oversight.',
    color: COLORS.neon.blue,
  },
];

const IMPACTS = [
  {
    icon: 'trending-down',
    value: '73%',
    label: 'Defect Reduction',
    description: 'Catch defects before they propagate to final product',
    color: COLORS.neon.green,
  },
  {
    icon: 'chart-line',
    value: '2.4×',
    label: 'Efficiency Gain',
    description: 'Optimized uptime via predictive rather than reactive maintenance',
    color: COLORS.neon.blue,
  },
  {
    icon: 'cash',
    value: '60%',
    label: 'Cost Savings',
    description: 'Reduced unplanned downtime and emergency maintenance spend',
    color: COLORS.neon.yellow,
  },
  {
    icon: 'clock-fast',
    value: '<100ms',
    label: 'Response Time',
    description: 'From acoustic event to AI decision to operator alert',
    color: COLORS.neon.purple,
  },
];

function FeatureCard({ icon, title, description, color, index }) {
  const styles = StyleSheet.create({
    card: {
      backgroundColor: COLORS.surface[700],
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
      gap: 8,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: color + '20',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: color + '40',
    },
    content: {
      flex: 1,
      gap: 4,
    },
    title: {
      ...TYPOGRAPHY.h6,
      color: COLORS.text.primary,
      fontWeight: '700',
    },
    description: {
      ...TYPOGRAPHY.bodyXSmall,
      color: COLORS.text.secondary,
      lineHeight: 18,
    },
  });

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)}
      style={styles.card}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name={icon} size={20} color={color} />
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

function FlowStep({ icon, label, description, color, index }) {
  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
      marginBottom: 20,
      gap: 8,
    },
    iconCircle: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: color + '20',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: color + '60',
    },
    label: {
      ...TYPOGRAPHY.labelSmall,
      color: color,
      fontWeight: '700',
      textAlign: 'center',
    },
    description: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.secondary,
      textAlign: 'center',
      width: 120,
    },
    arrow: {
      ...TYPOGRAPHY.h4,
      color: color + '40',
      marginTop: 4,
    },
  });

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100)}
      style={styles.container}
    >
      <View style={styles.iconCircle}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.description}>{description}</Text>
      {index < FLOW_STEPS.length - 1 && <Text style={styles.arrow}>↓</Text>}
    </Animated.View>
  );
}

function ImpactCard({ icon, value, label, description, color }) {
  const styles = StyleSheet.create({
    card: {
      backgroundColor: COLORS.surface[700],
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
      marginBottom: 12,
    },
    iconRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
    },
    iconCircle: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: color + '20',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: color + '40',
    },
    value: {
      ...TYPOGRAPHY.h4,
      color: color,
      fontWeight: '800',
    },
    label: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.text.primary,
      fontWeight: '700',
      marginBottom: 4,
    },
    description: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.secondary,
    },
  });

  return (
    <View style={styles.card}>
      <View style={styles.iconRow}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name={icon} size={16} color={color} />
        </View>
        <Text style={styles.value}>{value}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

export default function Landing() {
  const { setDemoActive } = useSimulation();

  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: COLORS.surface[900],
    },
    scrollContainer: {
      flexGrow: 1,
      backgroundColor: COLORS.surface[900],
    },
    section: {
      paddingHorizontal: 16,
      paddingVertical: 24,
    },
    heroSection: {
      paddingVertical: 40,
      gap: 20,
      alignItems: 'center',
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: COLORS.neon.green + '15',
      borderWidth: 1,
      borderColor: COLORS.neon.green + '40',
      borderRadius: 20,
    },
    badgeText: {
      ...TYPOGRAPHY.caption,
      color: COLORS.neon.green,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    badgeDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: COLORS.neon.green,
    },
    heroTitle: {
      ...TYPOGRAPHY.h2,
      color: COLORS.text.primary,
      fontWeight: '900',
      textAlign: 'center',
      lineHeight: 36,
    },
    heroSubtitle: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      textAlign: 'center',
      marginBottom: 8,
    },
    heroDescription: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.muted,
      textAlign: 'center',
      marginBottom: 20,
    },
    ctaButtons: {
      gap: 8,
      width: '100%',
    },
    sectionTitle: {
      ...TYPOGRAPHY.h4,
      color: COLORS.text.primary,
      fontWeight: '800',
      marginBottom: 16,
    },
    sectionSubtitle: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      marginBottom: 16,
      lineHeight: 20,
    },
    flowContainer: {
      alignItems: 'center',
      gap: 12,
      marginBottom: 20,
    },
    gridRow: {
      flexDirection: 'row',
      gap: 12,
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={[styles.section, styles.heroSection]}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>HACKATHON 2026 — TRACK</Text>
          </View>

          <Text style={styles.heroTitle}>
            AI-Powered Acoustic Intelligence
          </Text>

          <Text style={styles.heroSubtitle}>
            Detect. Predict. Act —{' '}
            <Text style={{ color: COLORS.neon.green, fontWeight: '700' }}>
              in Real-Time
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            Industrial-grade acoustic anomaly detection using CNN + LSTM deep
            learning, autonomous AI agents, and real-time digital twin
            visualization.
          </Text>

          <View style={styles.ctaButtons}>
            <Button
              label="START DEMO"
              onPress={() => setDemoActive(true)}
              variant="primary"
            />
            <Button
              label="LEARN MORE"
              onPress={() => {}}
              variant="secondary"
            />
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <Text style={styles.sectionSubtitle}>
            Cutting-edge technology for manufacturing excellence
          </Text>
          {FEATURES.map((feature, idx) => (
            <FeatureCard
              key={idx}
              index={idx}
              {...feature}
            />
          ))}
        </View>

        {/* AI Pipeline Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Processing Pipeline</Text>
          <Text style={styles.sectionSubtitle}>
            From acoustic capture to intelligent decision-making
          </Text>
          <View style={styles.flowContainer}>
            {FLOW_STEPS.map((step, idx) => (
              <FlowStep
                key={idx}
                index={idx}
                {...step}
              />
            ))}
          </View>
        </View>

        {/* Business Impact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Business Impact</Text>
          <Text style={styles.sectionSubtitle}>
            Proven results in real-world manufacturing environments
          </Text>
          {IMPACTS.map((impact, idx) => (
            <ImpactCard key={idx} {...impact} />
          ))}
        </View>

        {/* CTA Section */}
        <View style={[styles.section, { paddingBottom: 40 }]}>
          <View
            style={{
              backgroundColor: COLORS.surface[700],
              borderRadius: 12,
              padding: 20,
              borderWidth: 1,
              borderColor: COLORS.surface[600],
              gap: 16,
            }}
          >
            <Text
              style={{
                ...TYPOGRAPHY.h5,
                color: COLORS.text.primary,
                fontWeight: '700',
              }}
            >
              Ready to Transform Your Manufacturing?
            </Text>
            <Text
              style={{
                ...TYPOGRAPHY.bodySmall,
                color: COLORS.text.secondary,
              }}
            >
              Explore our interactive dashboard and see AcoustiAI in action.
            </Text>
            <Button
              label="START DEMO NOW"
              onPress={() => setDemoActive(true)}
              variant="primary"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
