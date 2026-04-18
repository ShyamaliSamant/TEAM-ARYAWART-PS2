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
import { RISK_CONFIG } from '../utils/constants';

export default function AIIntelligencePanel() {
  const { prediction, riskLevel, score } = useSimulation();
  const risk = RISK_CONFIG[riskLevel] || RISK_CONFIG.NORMAL;

  const confidenceAnim = useSharedValue(0);

  React.useEffect(() => {
    confidenceAnim.value = withRepeat(
      withTiming(1, { duration: 500 }),
      -1,
      true
    );
  }, []);

  const animatedConfidenceStyle = useAnimatedStyle(() => {
    return {
      width: `${prediction.confidence}%`,
    };
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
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
    predictionCard: {
      backgroundColor: COLORS.surface[700],
      borderRadius: 8,
      padding: 14,
      borderWidth: 1,
      borderColor: risk.border,
      position: 'relative',
      overflow: 'hidden',
    },
    predictionTopBorder: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: risk.color,
    },
    predictionLabel: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginBottom: 8,
    },
    predictionContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    defectInfo: {
      flex: 1,
    },
    defectType: {
      ...TYPOGRAPHY.h5,
      color: risk.color,
      fontWeight: '800',
      marginBottom: 2,
    },
    defectLabel: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.muted,
    },
    confidenceInfo: {
      alignItems: 'flex-end',
    },
    confidenceValue: {
      ...TYPOGRAPHY.h5,
      color: COLORS.text.primary,
      fontWeight: '800',
      marginBottom: 2,
    },
    confidenceLabel: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.muted,
    },
    confidenceBarContainer: {
      marginTop: 10,
      height: 3,
      backgroundColor: COLORS.surface[500],
      borderRadius: 2,
      overflow: 'hidden',
    },
    confidenceBar: {
      height: '100%',
      backgroundColor: risk.color,
      borderRadius: 2,
    },
    scoreRow: {
      marginTop: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    scoreLabel: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textTransform: 'uppercase',
    },
    scoreValue: {
      ...TYPOGRAPHY.labelSmall,
      color: risk.color,
      fontWeight: '700',
    },
    riskCard: {
      backgroundColor: risk.bg,
      borderRadius: 8,
      padding: 12,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: risk.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    riskLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    riskLabel: {
      ...TYPOGRAPHY.labelSmall,
      color: COLORS.text.secondary,
      textTransform: 'uppercase',
    },
    riskValue: {
      ...TYPOGRAPHY.labelSmall,
      color: risk.color,
      fontWeight: '700',
      textTransform: 'uppercase',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="brain"
          size={16}
          color={COLORS.neon.blue}
        />
        <Text style={styles.headerTitle}>AI INTELLIGENCE</Text>
      </View>

      {/* Prediction Card */}
      <View style={styles.predictionCard}>
        <View style={styles.predictionTopBorder} />
        <Text style={styles.predictionLabel}>Prediction</Text>

        <View style={styles.predictionContent}>
          <View style={styles.defectInfo}>
            <Text style={styles.defectType}>{prediction.defect}</Text>
            <Text style={styles.defectLabel}>Defect Type</Text>
          </View>
          <View style={styles.confidenceInfo}>
            <Text style={styles.confidenceValue}>{prediction.confidence}%</Text>
            <Text style={styles.confidenceLabel}>Confidence</Text>
          </View>
        </View>

        {/* Confidence Bar */}
        <View style={styles.confidenceBarContainer}>
          <Animated.View
            style={[styles.confidenceBar, animatedConfidenceStyle]}
          />
        </View>

        {/* Raw Score */}
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreValue}>
            {prediction.rawScore.toFixed(4)}
          </Text>
        </View>
      </View>

      {/* Risk Level */}
      <View style={styles.riskCard}>
        <View style={styles.riskLeft}>
          <MaterialCommunityIcons
            name="alert"
            size={15}
            color={risk.color}
          />
          <Text style={styles.riskLabel}>Risk Level</Text>
        </View>
        <Text style={styles.riskValue}>{risk.label}</Text>
      </View>
    </View>
  );
}
