import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth, useApp } from '../../context';
import { TalentCategory, CastingCall } from '../../data';
import { categoryLabels } from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterPostCastingScreen() {
  const { user } = useAuth();
  const { addCastingCall, castingCalls, recruiters } = useApp();
  
  const currentRecruiter = user ? recruiters.find(r => r.id === user.id) : null;
  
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

  const handlePost = async () => {
    if (!currentRecruiter) {
      Alert.alert('Error', 'Recruiter not found');
      return;
    }

    if (!projectName || !roleTitle || !description || !location || !deadline) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      try {
        const newCastingCall: CastingCall = {
          id: `casting_${Date.now()}`,
          recruiterId: currentRecruiter.id,
          recruiterName: currentRecruiter.name,
          company: currentRecruiter.company,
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
          applicants: 0,
          createdAt: new Date().toISOString(),
        };

        await addCastingCall(newCastingCall);

        Alert.alert('Success', 'Casting call posted successfully!', [
          { text: 'OK', onPress: () => {
            setProjectName('');
            setRoleTitle('');
            setDescription('');
            setAgeRange('');
            setLanguages('');
            setLocation('');
            setExperience('');
            setAuditionInstructions('');
            setDeadline('');
          }}
        ]);
      } catch (error) {
        Alert.alert('Error', 'Failed to post casting call');
      }

      setIsLoading(false);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Post Casting Call</Text>
      <Text style={styles.subtitle}>Create a new opportunity</Text>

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
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handlePost}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Posting...' : 'Post Casting Call'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* My Casting Calls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Casting Calls</Text>
        {castingCalls.filter(cc => cc.recruiterId === user?.id).length > 0 ? (
          castingCalls.filter(cc => cc.recruiterId === user?.id).map(casting => (
            <TouchableOpacity
              key={casting.id}
              style={styles.castingCard}
              onPress={() => router.push(`/recruiter/applicants?castingId=${casting.id}`)}
            >
              <Text style={styles.castingTitle}>{casting.roleTitle}</Text>
              <Text style={styles.castingProject}>{casting.projectName}</Text>
              <View style={styles.castingMeta}>
                <Text style={styles.castingApplicants}>{casting.applicants} applicants</Text>
                <Text style={styles.castingStatus}>Active</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No casting calls posted yet</Text>
          </View>
        )}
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
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  castingCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  castingTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  castingProject: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  castingMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  castingApplicants: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  castingStatus: {
    fontSize: Typography.xs,
    color: Colors.success,
  },
  emptyState: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
});
