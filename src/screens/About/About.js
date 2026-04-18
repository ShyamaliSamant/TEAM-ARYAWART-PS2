import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Linking,
  Pressable,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';
import Card from '../../components/common/Card';

export default function About() {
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
      alignItems: 'center',
      marginBottom: 16,
      gap: 12,
    },
    logoContainer: {
      width: 60,
      height: 60,
      borderRadius: 12,
      backgroundColor: 'linear-gradient(135deg, #00ff88, #00d4ff)',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: COLORS.neon.green,
    },
    title: {
      ...TYPOGRAPHY.h4,
      color: COLORS.text.primary,
      fontWeight: '900',
      textAlign: 'center',
    },
    tagline: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      textAlign: 'center',
    },
    sectionTitle: {
      ...TYPOGRAPHY.h6,
      color: COLORS.text.primary,
      fontWeight: '700',
      marginTop: 12,
      marginBottom: 8,
    },
    text: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.text.secondary,
      lineHeight: 20,
    },
    listItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      marginBottom: 8,
    },
    bullet: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.neon.green,
      fontWeight: '700',
      marginTop: 2,
    },
    linkButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 10,
      paddingHorizontal: 12,
      backgroundColor: COLORS.surface[700],
      borderRadius: 8,
      borderWidth: 1,
      borderColor: COLORS.surface[600],
      marginBottom: 8,
    },
    linkText: {
      ...TYPOGRAPHY.bodySmall,
      color: COLORS.neon.blue,
      fontWeight: '600',
    },
    versionInfo: {
      ...TYPOGRAPHY.caption,
      color: COLORS.text.gray,
      textAlign: 'center',
      marginTop: 20,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: COLORS.surface[600],
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View entering={FadeInDown} style={styles.header}>
          <View style={styles.logoContainer}>
            <MaterialCommunityIcons
              name="lightning-bolt"
              size={32}
              color={COLORS.neon.green}
            />
          </View>
          <Text style={styles.title}>AcoustiAI</Text>
          <Text style={styles.tagline}>Smart Manufacturing Intelligence</Text>
        </Animated.View>

        {/* About */}
        <Card>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.text}>
            AcoustiAI is an AI-powered acoustic anomaly detection system designed
            for predictive maintenance in smart manufacturing environments. Using
            advanced deep learning and real-time signal processing, we detect
            equipment failures before they happen.
          </Text>
        </Card>

        {/* Technology */}
        <Card>
          <Text style={styles.sectionTitle}>Technology Stack</Text>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>CNN + LSTM deep learning model</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>Real-time audio processing (44.1kHz)</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>Digital twin visualization</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>Autonomous AI agent decision engine</Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.text}>Human-in-the-loop verification</Text>
          </View>
        </Card>

        {/* Team */}
        <Card>
          <Text style={styles.sectionTitle}>Team</Text>
          <Text style={styles.text}>
            Built by engineers and data scientists passionate about advancing
            industrial AI and predictive maintenance technologies.
          </Text>
        </Card>

        {/* Contact & Links */}
        <Card>
          <Text style={styles.sectionTitle}>Connect</Text>
          <Pressable
            style={styles.linkButton}
            onPress={() =>
              Linking.openURL('https://github.com/acoustiai')
            }
          >
            <MaterialCommunityIcons
              name="github"
              size={18}
              color={COLORS.neon.blue}
            />
            <Text style={styles.linkText}>GitHub Repository</Text>
          </Pressable>
          <Pressable
            style={styles.linkButton}
            onPress={() =>
              Linking.openURL('https://acoustiai.dev')
            }
          >
            <MaterialCommunityIcons
              name="web"
              size={18}
              color={COLORS.neon.blue}
            />
            <Text style={styles.linkText}>Official Website</Text>
          </Pressable>
        </Card>

        {/* Version */}
        <Text style={styles.versionInfo}>
          AcoustiAI Mobile v1.0.0
          {'\n'}
          © 2026 AcoustiAI Team
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
