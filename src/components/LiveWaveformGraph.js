import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSimulation } from '../context/SimulationContext';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { lineChartConfig } from '../utils/chartConfig';

const { width: screenWidth } = Dimensions.get('window');

export default function LiveWaveformGraph() {
  const { waveform, isListening, score, riskLevel } = useSimulation();

  const strokeColor =
    riskLevel === 'CRITICAL'
      ? '#ff3366'
      : riskLevel === 'ELEVATED'
      ? '#ffdd00'
      : '#00ff88';

  const data = useMemo(() => {
    return {
      labels: waveform.map((_, i) => (i % 10 === 0 ? String(i) : '')),
      datasets: [
        {
          data: waveform.slice(-20).map((v) => parseFloat(v.toFixed(3))),
          strokeWidth: 2,
          color: () => strokeColor,
        },
      ],
    };
  }, [waveform, strokeColor]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.surface[700],
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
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
      color: COLORS.text.secondary,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    listeningBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    listeningText: {
      ...TYPOGRAPHY.labelSmall,
      color: isListening ? COLORS.neon.green : COLORS.text.muted,
      fontWeight: '700',
    },
    scoreBar: {
      marginTop: 8,
      gap: 4,
    },
    scoreLabel: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    scoreText: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textTransform: 'uppercase',
    },
    scoreValue: {
      ...TYPOGRAPHY.labelSmall,
      color: strokeColor,
      fontWeight: '700',
    },
    scoreBarBg: {
      height: 4,
      backgroundColor: COLORS.surface[500],
      borderRadius: 2,
      overflow: 'hidden',
    },
    scoreBarFill: {
      height: '100%',
      backgroundColor: strokeColor,
      borderRadius: 2,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons
            name="waveform"
            size={16}
            color={COLORS.neon.blue}
          />
          <Text style={styles.headerTitle}>Acoustic Signal — Real-time</Text>
        </View>
        <View style={styles.listeningBadge}>
          {isListening ? (
            <>
              <MaterialCommunityIcons
                name="microphone"
                size={14}
                color={COLORS.neon.green}
              />
              <Text style={styles.listeningText}>LISTENING…</Text>
            </>
          ) : (
            <>
              <MaterialCommunityIcons
                name="microphone-off"
                size={14}
                color={COLORS.text.muted}
              />
              <Text style={styles.listeningText}>MIC OFF</Text>
            </>
          )}
        </View>
      </View>

      {/* Chart */}
      <View style={{ height: 120, marginBottom: 12 }}>
        <LineChart
          data={data}
          width={screenWidth - 40}
          height={120}
          chartConfig={{
            ...lineChartConfig(strokeColor),
            formatYLabel: (v) => parseFloat(v).toFixed(1),
          }}
          bezier
          hidePointsAtIndex={[0]}
          style={{ marginLeft: -16 }}
        />
      </View>

      {/* Score Bar */}
      <View style={styles.scoreBar}>
        <View style={styles.scoreLabel}>
          <Text style={styles.scoreText}>Anomaly Score</Text>
          <Text style={styles.scoreValue}>{(score * 100).toFixed(1)}%</Text>
        </View>
        <View style={styles.scoreBarBg}>
          <View
            style={[
              styles.scoreBarFill,
              { width: `${score * 100}%` },
            ]}
          />
        </View>
      </View>
    </View>
  );
}
