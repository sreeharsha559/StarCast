import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function RecruiterOnboardingScreen() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = () => {
    setIsLoading(true);

    setTimeout(() => {
      Alert.alert(
        'Profile Complete',
        'Your recruiter profile has been set up successfully! Verification pending.',
        [{ text: 'Continue', onPress: () => router.replace('/recruiter/dashboard') }]
      );
      setIsLoading(false);
    }, 1000);
  };

  const handleSkip = () => {
    router.replace('/recruiter/dashboard');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Welcome to STARCAST</Text>
      <Text style={styles.subtitle}>
        Your account is ready. You can now post casting calls and discover talent.
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Account Status: Pending Verification</Text>
        <Text style={styles.infoText}>
          Your recruiter account is currently pending verification. Once verified, you'll have full access to all features.
        </Text>
      </View>

      <View style={styles.features}>
        <Text style={styles.featureTitle}>What you can do:</Text>
        <Text style={styles.featureItem}>• Browse and discover talented performers</Text>
        <Text style={styles.featureItem}>• Post casting calls for your projects</Text>
        <Text style={styles.featureItem}>• Shortlist promising candidates</Text>
        <Text style={styles.featureItem}>• Contact talent directly</Text>
        <Text style={styles.featureItem}>• Review applications and portfolios</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleComplete}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Setting up...' : 'Get Started'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipButtonText}>Skip</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    padding: Spacing.xxl,
  },
  title: {
    fontSize: Typography.xxl,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginBottom: Spacing.xxl,
  },
  infoCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  infoTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.warning,
    marginBottom: Spacing.sm,
  },
  infoText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  features: {
    marginBottom: Spacing.xxl,
  },
  featureTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  featureItem: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    lineHeight: Typography.relaxed,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  skipButton: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  skipButtonText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
});
