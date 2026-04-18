import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import Animated, {
  FadeIn,
  BounceIn,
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
import Button from './common/Button';

export default function CriticalAlertModal() {
  const { showCriticalAlert, dismissAlert } = useSimulation();

  const pulseAnim = useSharedValue(0);

  React.useEffect(() => {
    if (showCriticalAlert) {
      pulseAnim.value = withRepeat(
        withTiming(1, { duration: 500 }),
        -1,
        true
      );
    }
  }, [showCriticalAlert]);

  const animatedIconStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      pulseAnim.value,
      [0, 0.5, 1],
      [1, 1.15, 1],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ scale }],
    };
  });

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: COLORS.neon.red + '10',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 16,
    },
    modal: {
      backgroundColor: COLORS.surface[800],
      borderRadius: 16,
      padding: 32,
      borderWidth: 1,
      borderColor: COLORS.neon.red + '60',
      maxWidth: 420,
      width: '100%',
      shadowColor: COLORS.neon.red,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.25,
      shadowRadius: 30,
      elevation: 20,
      position: 'relative',
      overflow: 'hidden',
    },
    topBorder: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: COLORS.neon.red,
    },
    closeButton: {
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 10,
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: COLORS.neon.red + '20',
      borderWidth: 2,
      borderColor: COLORS.neon.red + '60',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginBottom: 20,
    },
    title: {
      ...TYPOGRAPHY.h5,
      color: COLORS.neon.red,
      fontWeight: '800',
      textAlign: 'center',
      marginBottom: 8,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
    },
    description: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      textAlign: 'center',
      marginBottom: 24,
    },
    statusList: {
      gap: 10,
      marginBottom: 24,
    },
    statusItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 8,
    },
    statusItemText: {
      ...TYPOGRAPHY.bodySmall,
      fontWeight: '600',
    },
    buttonGroup: {
      flexDirection: 'row',
      gap: 10,
    },
  });

  const statusItems = [
    { label: 'Machine Stopped', color: COLORS.neon.red, icon: 'cpu-64-bit' },
    {
      label: 'Technician Assigned',
      color: COLORS.neon.yellow,
      icon: 'account-check',
    },
    {
      label: 'Escalation Triggered',
      color: COLORS.neon.red,
      icon: 'alert',
    },
  ];

  return (
    <Modal
      visible={showCriticalAlert}
      transparent
      animationType="fade"
      onRequestClose={dismissAlert}
    >
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[
          styles.overlay,
          { backgroundColor: COLORS.neon.red + '15' },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={dismissAlert}
        />

        <Animated.View
          entering={BounceIn.springify()}
          style={styles.modal}
        >
          <View style={styles.topBorder} />

          <Pressable style={styles.closeButton} onPress={dismissAlert}>
            <MaterialCommunityIcons
              name="close"
              size={18}
              color={COLORS.text.gray}
            />
          </Pressable>

          <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
            <MaterialCommunityIcons
              name="alert"
              size={28}
              color={COLORS.neon.red}
            />
          </Animated.View>

          <Text style={styles.title}>CRITICAL ANOMALY</Text>
          <Text style={styles.description}>
            Severe acoustic anomaly detected in Machine #12
          </Text>

          <View style={styles.statusList}>
            {statusItems.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.statusItem,
                  {
                    backgroundColor: item.color + '12',
                    borderWidth: 1,
                    borderColor: item.color + '30',
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={14}
                  color={item.color}
                />
                <Text
                  style={[
                    styles.statusItemText,
                    { color: item.color },
                  ]}
                >
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.buttonGroup}>
            <Button
              label="DISMISS"
              onPress={dismissAlert}
              variant="secondary"
              size="md"
              style={{ flex: 1 }}
            />
            <Button
              label="VIEW DETAILS"
              onPress={() => {
                dismissAlert();
                // Navigate to details
              }}
              variant="primary"
              size="md"
              style={{ flex: 1 }}
            />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
