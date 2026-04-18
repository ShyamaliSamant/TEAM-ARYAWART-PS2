import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  Layout,
} from 'react-native-reanimated';
import { useSimulation } from '../context/SimulationContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { STATUS_STYLE } from '../utils/constants';

export default function EventTicker() {
  const { events } = useSimulation();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10,
    },
    headerLabel: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      fontWeight: '600',
    },
    eventCount: {
      marginLeft: 'auto',
      paddingVertical: 2,
      paddingHorizontal: 8,
      borderRadius: 10,
      backgroundColor: COLORS.neon.green + '12',
      borderWidth: 1,
      borderColor: COLORS.neon.green + '30',
    },
    eventCountText: {
      ...TYPOGRAPHY.caption,
      color: COLORS.neon.green,
      fontWeight: '700',
    },
    columnHeaders: {
      flexDirection: 'row',
      gap: 12,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.neon.green + '15',
      marginBottom: 4,
    },
    columnHeader: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.lighter,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      minWidth: 60,
    },
    eventRow: {
      flexDirection: 'row',
      gap: 12,
      paddingHorizontal: 10,
      paddingVertical: 6,
      marginBottom: 2,
      borderRadius: 4,
      alignItems: 'center',
    },
    eventCell: {
      flex: 1,
      minWidth: 60,
    },
    eventTime: {
      ...TYPOGRAPHY.bodyXSmall,
      color: COLORS.text.muted,
    },
    eventScore: {
      ...TYPOGRAPHY.bodyXSmall,
      color: COLORS.text.gray,
    },
    eventStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    eventStatusDot: {
      width: 5,
      height: 5,
      borderRadius: 2.5,
    },
    eventStatusText: {
      ...TYPOGRAPHY.caption,
      fontWeight: '700',
      minWidth: 55,
    },
    eventAction: {
      ...TYPOGRAPHY.bodyXSmall,
      color: COLORS.text.gray,
      flex: 1,
    },
    emptyText: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.lighter,
      textAlign: 'center',
      paddingVertical: 20,
    },
  });

  const renderEvent = ({ item, index }) => {
    const style = STATUS_STYLE[item.status] || STATUS_STYLE.Normal;

    return (
      <Animated.View
        layout={Layout}
        entering={FadeIn}
        style={[
          styles.eventRow,
          {
            backgroundColor: index === 0 ? style.bg : 'transparent',
            borderWidth: index === 0 ? 1 : 0,
            borderColor: index === 0 ? style.color + '30' : 'transparent',
          },
        ]}
      >
        <View style={[styles.eventCell, { minWidth: 70 }]}>
          <Text style={styles.eventTime}>{item.time}</Text>
        </View>

        <View style={[styles.eventCell, { minWidth: 65 }]}>
          <Text style={styles.eventScore}>{item.score.toFixed(3)}</Text>
        </View>

        <View style={[styles.eventCell, { minWidth: 80 }]}>
          <View style={styles.eventStatus}>
            <View
              style={[
                styles.eventStatusDot,
                { backgroundColor: style.color },
              ]}
            />
            <Text style={[styles.eventStatusText, { color: style.color }]}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.eventAction} numberOfLines={1}>
            {item.action}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="clock"
          size={13}
          color={COLORS.text.gray}
        />
        <Text style={styles.headerLabel}>Event Timeline</Text>
        <View style={styles.eventCount}>
          <Text style={styles.eventCountText}>{events.length} events</Text>
        </View>
      </View>

      {/* Column Headers */}
      <View style={styles.columnHeaders}>
        <Text style={[styles.columnHeader, { minWidth: 70 }]}>TIME</Text>
        <Text style={[styles.columnHeader, { minWidth: 65 }]}>SCORE</Text>
        <Text style={[styles.columnHeader, { minWidth: 80 }]}>STATUS</Text>
        <Text style={[styles.columnHeader, { flex: 1 }]}>ACTION</Text>
      </View>

      {/* Events List */}
      {events.length > 0 ? (
        <View style={{ gap: 2 }}>
          {events.map((item, index) => (
            <React.Fragment key={`${item.time}-${index}`}>
              {renderEvent({ item, index })}
            </React.Fragment>
          ))}
        </View>
      ) : (
        <Text style={styles.emptyText}>
          No events yet. Enable Demo Mode to start.
        </Text>
      )}
    </View>
  );
}
