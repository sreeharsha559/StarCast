import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Play, Users, Star } from 'lucide-react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function WelcomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>STARCAST</Text>
        <Text style={styles.tagline}>Your Talent. Your Stage. Your Opportunity.</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800' }}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.features}>
        <View style={styles.feature}>
          <View style={styles.iconContainer}>
            <Play size={32} color={Colors.primary} />
          </View>
          <Text style={styles.featureTitle}>Showcase Your Talent</Text>
          <Text style={styles.featureDescription}>
            Upload professional video portfolios and get discovered by top production houses
          </Text>
        </View>

        <View style={styles.feature}>
          <View style={styles.iconContainer}>
            <Users size={32} color={Colors.primary} />
          </View>
          <Text style={styles.featureTitle}>Connect with Industry</Text>
          <Text style={styles.featureDescription}>
            Direct access to casting directors, talent agencies, and production professionals
          </Text>
        </View>

        <View style={styles.feature}>
          <View style={styles.iconContainer}>
            <Star size={32} color={Colors.primary} />
          </View>
          <Text style={styles.featureTitle}>Land Your Dream Role</Text>
          <Text style={styles.featureDescription}>
            Browse casting calls, apply for opportunities, and track your auditions
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/role-selection')}>
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/login')}>
        <Text style={styles.secondaryButtonText}>Already have an account? Login</Text>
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
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: Typography.hero,
    fontWeight: Typography.bold,
    color: Colors.primary,
    letterSpacing: 4,
    marginBottom: Spacing.sm,
  },
  tagline: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  imageContainer: {
    marginBottom: Spacing.xxl,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 200,
  },
  features: {
    marginBottom: Spacing.xxl,
  },
  feature: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.elevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  featureTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  featureDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  primaryButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  secondaryButton: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
});
