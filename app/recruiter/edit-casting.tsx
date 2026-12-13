import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuth, useApp } from '../../context';
import { TalentCategory, CastingCall } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterEditCastingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { castingCalls, updateCastingCall, deleteCastingCall } = useApp();

  const casting = castingCalls.find(c => c.id === id);
  
  const [projectName, setProjectName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requiredCategory, setRequiredCategory] = useState<string>('actor');
  const [ageRange, setAgeRange] = useState('');
  const [languages, setLanguages] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [auditionInstructions, setAuditionInstructions] = useState('');
  const [deadline, setDeadline] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (casting) {
      setProjectName(casting.projectName);
      setRoleTitle(casting.roleTitle);
      setDescription(casting.description);
      setRequiredCategory(casting.requiredCategory);
      setAgeRange(casting.ageRange);
      setLanguages(casting.languages.join(', '));
      setLocation(casting.location);
      setExperience(casting.experience);
      setAuditionInstructions(casting.auditionInstructions);
      setDeadline(casting.deadline);
    }
  }, [casting]);

  const handleUpdate = async () => {
    if (!casting) return;

    if (!projectName || !roleTitle || !description || !location || !deadline) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      try {
        await updateCastingCall(casting.id, {
          projectName,
          roleTitle,
          description,
          requiredCategory: requiredCategory as TalentCategory,
          ageRange,
          languages: languages.split(',').map(l => l.trim()).filter(l => l),
          location,
          experience,
          auditionInstructions,
          deadline,
        });

        Alert.alert('Success', 'Casting call updated successfully!', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      } catch (error) {
        Alert.alert('Error', 'Failed to update casting call');
      }

      setIsLoading(false);
    }, 1000);
  };

  const handleDelete = () => {
    if (!casting) return;

    Alert.alert(
      'Delete Casting Call',
      'Are you sure you want to delete this casting call? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await deleteCastingCall(casting.id);
            Alert.alert('Deleted', 'Casting call has been deleted', [
              { text: 'OK', onPress: () => router.back() }
            ]);
          }
        }
      ]
    );
  };

  if (!casting) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Casting call not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Casting Call</Text>
      <Text style={styles.subtitle}>Update casting details</Text>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Project Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter project name"
            placeholderTextColor={Colors.textDark}
            value={projectName}
            onChangeText={setProjectName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Role Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Lead Actor - Male"
            placeholderTextColor={Colors.textDark}
            value={roleTitle}
            onChangeText={setRoleTitle}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe the role and project"
            placeholderTextColor={Colors.textDark}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Required Category</Text>
          <TextInput
            style={styles.input}
            placeholder="actor, singer, dancer, musician, model, comedian, voice-over, content-creator"
            placeholderTextColor={Colors.textDark}
            value={requiredCategory}
            onChangeText={setRequiredCategory}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Age Range</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 25-35 years"
            placeholderTextColor={Colors.textDark}
            value={ageRange}
            onChangeText={setAgeRange}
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
          <Text style={styles.label}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="City, State"
            placeholderTextColor={Colors.textDark}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Experience Required</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 3+ years"
            placeholderTextColor={Colors.textDark}
            value={experience}
            onChangeText={setExperience}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Audition Instructions</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Instructions for audition"
            placeholderTextColor={Colors.textDark}
            value={auditionInstructions}
            onChangeText={setAuditionInstructions}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Application Deadline *</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={Colors.textDark}
            value={deadline}
            onChangeText={setDeadline}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, styles.updateButton, isLoading && styles.buttonDisabled]}
          onPress={handleUpdate}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Updating...' : 'Update Casting Call'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.deleteButtonText}>Delete Casting Call</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.xl,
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
    marginBottom: Spacing.xl,
  },
  errorText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.xxl,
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
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  updateButton: {
    backgroundColor: Colors.primary,
  },
  buttonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  deleteButton: {
    backgroundColor: Colors.elevated,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  deleteButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.error,
  },
});
