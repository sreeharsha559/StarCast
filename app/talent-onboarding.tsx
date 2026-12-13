import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth, useApp } from '../context';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function TalentOnboardingScreen() {
  const { user } = useAuth();
  const { updateTalentProfile } = useApp();
  
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [languages, setLanguages] = useState('');
  const [experience, setExperience] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = async () => {
    if (!user) return;

    setIsLoading(true);

    setTimeout(async () => {
      try {
        await updateTalentProfile(user.id, {
          bio,
          skills: skills.split(',').map(s => s.trim()).filter(s => s),
          languages: languages.split(',').map(l => l.trim()).filter(l => l),
          experience,
        });

        Alert.alert('Profile Complete', 'Your profile has been set up successfully!', [
          { text: 'Continue', onPress: () => router.replace('/talent/home') }
        ]);
      } catch (error) {
        Alert.alert('Error', 'Failed to update profile. Please try again.');
      }

      setIsLoading(false);
    }, 1000);
  };

  const handleSkip = () => {
    router.replace('/talent/home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>Tell us more about yourself</Text>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Write a short bio about yourself"
            placeholderTextColor={Colors.textDark}
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Skills (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Acting, Dancing, Singing"
            placeholderTextColor={Colors.textDark}
            value={skills}
            onChangeText={setSkills}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Languages (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Hindi, English, Tamil"
            placeholderTextColor={Colors.textDark}
            value={languages}
            onChangeText={setLanguages}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Experience</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 5 years"
            placeholderTextColor={Colors.textDark}
            value={experience}
            onChangeText={setExperience}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleComplete}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Saving...' : 'Complete Profile'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>Skip for now</Text>
        </TouchableOpacity>
      </View>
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
  form: {
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textArea: {
    height: 100,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.md,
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
