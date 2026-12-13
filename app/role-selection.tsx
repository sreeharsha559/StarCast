import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Mic, Users, Shield } from 'lucide-react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function RoleSelectionScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>I am a...</Text>
      <Text style={styles.subtitle}>Select your role to continue</Text>

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() => router.push({ pathname: '/register', params: { role: 'talent' } })}
      >
        <View style={styles.iconContainer}>
          <Mic size={40} color={Colors.primary} />
        </View>
        <Text style={styles.roleTitle}>Talent / Performer</Text>
        <Text style={styles.roleDescription}>
          Actor, Singer, Dancer, Musician, Model, Comedian, Voice-over Artist, Content Creator
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() => router.push({ pathname: '/register', params: { role: 'recruiter' } })}
      >
        <View style={styles.iconContainer}>
          <Users size={40} color={Colors.primary} />
        </View>
        <Text style={styles.roleTitle}>Production / Recruiter</Text>
        <Text style={styles.roleDescription}>
          Film Production House, Casting Director, Talent Agency, Entertainment Professional
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.roleCard}
        onPress={() => router.push('/login')}
      >
        <View style={styles.iconContainer}>
          <Shield size={40} color={Colors.primary} />
        </View>
        <Text style={styles.roleTitle}>Administrator</Text>
        <Text style={styles.roleDescription}>
          Platform moderator and admin access (Demo Login)
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back</Text>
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
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.xxl,
  },
  roleCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  roleTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  roleDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  backButton: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  backButtonText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
  },
});
