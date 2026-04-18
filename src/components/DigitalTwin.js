import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withTiming,
  useSharedValue,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { useSimulation } from '../context/SimulationContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { TWIN_CONFIG } from '../utils/constants';

const DigitalTwinMetric = ({ label, value, unit, icon, color }) => {
  const styles = StyleSheet.create({
    metric: {
      backgroundColor: COLORS.surface[700],
      borderRadius: 8,
      padding: 10,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginBottom: 6,
    },
    label: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.muted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    valueContainer: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 3,
    },
    value: {
      ...TYPOGRAPHY.h4,
      color: color,
      fontWeight: '800',
    },
    unitText: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.muted,
    },
  });

  return (
    <View style={styles.metric}>
      <View style={styles.header}>
        <MaterialCommunityIcons name={icon} size={11} color={color} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unitText}>{unit}</Text>
      </View>
    </View>
  );
};

export default function DigitalTwin() {
  const { twinState, score, demoActive } = useSimulation();
  const cfg = TWIN_CONFIG[twinState] || TWIN_CONFIG.normal;

  const pulseAnim = useSharedValue(0);

  React.useEffect(() => {
    pulseAnim.value = withRepeat(
      withTiming(1, { duration: cfg.pulseDuration * 1000 }),
      -1,
      true
    );
  }, [twinState]);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      pulseAnim.value,
      [0, 0.5, 1],
      cfg.pulseScale,
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }],
    };
  });

  const metrics = [
    {
      label: 'Vibration',
      value: demoActive ? (score * 12.4 + 0.3).toFixed(1) : '0.3',
      unit: 'mm/s',
      icon: 'gauge',
      color: cfg.color,
    },
    {
      label: 'Temperature',
      value: demoActive ? (42 + score * 18).toFixed(1) : '42.0',
      unit: '°C',
      icon: 'thermometer',
      color: score > 0.65 ? COLORS.neon.red : COLORS.neon.blue,
    },
    {
      label: 'RPM',
      value: demoActive ? Math.round(1200 - score * 200) : '1200',
      unit: 'rpm',
      icon: 'flash',
      color: COLORS.neon.purple,
    },
    {
      label: 'Load',
      value: demoActive ? (78 - score * 25).toFixed(0) : '78',
      unit: '%',
      icon: 'cpu-64-bit',
      color: cfg.color,
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      gap: 12,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.neon.green + '15',
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    headerTitle: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.neon.blue,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    statusBadge: {
      paddingVertical: 3,
      paddingHorizontal: 10,
      borderRadius: 20,
      backgroundColor: cfg.color + '20',
      borderWidth: 1,
      borderColor: cfg.color + '40',
    },
    statusText: {
      ...TYPOGRAPHY.caption,
      color: cfg.color,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    visualization: {
      height: 140,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 16,
    },
    machine: {
      width: 100,
      height: 100,
      borderRadius: 12,
      backgroundColor: COLORS.surface[700],
      borderWidth: 2,
      borderColor: cfg.color + '60',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 6,
    },
    rotor: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 3,
      borderColor: cfg.color,
      borderTopColor: 'transparent',
    },
    rotorDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: cfg.color,
      position: 'absolute',
      top: 46,
    },
    bars: {
      flexDirection: 'row',
      gap: 3,
      marginTop: 6,
    },
    bar: {
      width: 4,
      backgroundColor: cfg.color,
      borderRadius: 2,
      opacity: 0.8,
    },
    metricsGrid: {
      flexDirection: 'row',
      gap: 8,
      flexWrap: 'wrap',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons
            name="cpu-64-bit"
            size={14}
            color={COLORS.neon.blue}
          />
          <Text style={styles.headerTitle}>DIGITAL TWIN — MACHINE #12</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{cfg.label}</Text>
        </View>
      </View>

      {/* Machine Visualization */}
      <View style={styles.visualization}>
        <Animated.View style={[styles.machine, animatedStyle]}>
          <View style={styles.rotor} />
          <View style={styles.rotorDot} />
          <View style={styles.bars}>
            {[0.4, 0.7, 1.0, 0.7, 0.4].map((h, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.bar,
                  { height: h * 20 },
                ]}
              />
            ))}
          </View>
        </Animated.View>
      </View>

      {/* Metrics Grid */}
      <View style={styles.metricsGrid}>
        {metrics.map((metric) => (
          <DigitalTwinMetric
            key={metric.label}
            {...metric}
          />
        ))}
      </View>
    </View>
  );
}
