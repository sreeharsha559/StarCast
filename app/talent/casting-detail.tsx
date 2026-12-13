import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MapPin, Calendar, Clock, User, Send, Bookmark, ArrowLeft } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { categoryLabels } from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentCastingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { castingCalls, talents, addApplication, toggleSavedCasting, applications } = useApp();

  const casting = castingCalls.find(c => c.id === id);
  const currentUser = user ? talents.find(t => t.id === user.id) : null;
  const hasApplied = applications.some(a => a.castingCallId === id && a.talentId === user?.id);
  const isSaved = currentUser?.savedCastingCalls.includes(id) || false;
  const [isApplying, setIsApplying] = useState(false);

  if (!casting) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Casting call not found</Text>
      </View>
    );
  }

  const handleApply = async () => {
    if (!currentUser) {
      Alert.alert('Error', 'Please login to apply');
      return;
    }

    if (hasApplied) {
      Alert.alert('Already Applied', 'You have already applied for this casting call');
      return;
    }

    setIsApplying(true);

    setTimeout(async () => {
      try {
        await addApplication({
          id: `app_${Date.now()}`,
          talentId: currentUser.id,
          talentName: currentUser.name,
          talentAvatar: currentUser.avatar,
          castingCallId: casting.id,
          castingCallTitle: casting.roleTitle,
          recruiterId: casting.recruiterId,
          status: 'applied',
          appliedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });

        Alert.alert('Success', 'Application submitted successfully!', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      } catch (error) {
        Alert.alert('Error', 'Failed to submit application');
      }

      setIsApplying(false);
    }, 1000);
  };

  const handleSave = async () => {
    if (!currentUser) return;
    await toggleSavedCasting(currentUser.id, casting.id);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSave}>
          <Bookmark 
            size={24} 
            color={isSaved ? Colors.primary : Colors.text} 
            fill={isSaved ? Colors.primary : 'none'}
          />
        </TouchableOpacity>
      </View>

      {/* Title Section */}
      <View style={styles.section}>
        <Text style={styles.roleTitle}>{casting.roleTitle}</Text>
        <Text style={styles.companyName}>{casting.company}</Text>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{categoryLabels[casting.requiredCategory]}</Text>
        </View>
      </View>

      {/* Project Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Project Information</Text>
        <View style={styles.infoRow}>
          <MapPin size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Location:</Text>
          <Text style={styles.infoValue}>{casting.location}</Text>
        </View>
        <View style={styles.infoRow}>
          <Calendar size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Deadline:</Text>
          <Text style={[styles.infoValue, styles.deadline]}>
            {new Date(casting.deadline).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <User size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Age Range:</Text>
          <Text style={styles.infoValue}>{casting.ageRange}</Text>
        </View>
        <View style={styles.infoRow}>
          <Clock size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Experience:</Text>
          <Text style={styles.infoValue}>{casting.experience}</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Description</Text>
        <Text style={styles.description}>{casting.description}</Text>
      </View>

      {/* Requirements */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Requirements</Text>
        <View style={styles.requirementSection}>
          <Text style={styles.requirementLabel}>Languages:</Text>
          <View style={styles.tagsContainer}>
            {casting.languages.map((lang, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Audition Instructions */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Audition Instructions</Text>
        <Text style={styles.instructions}>{casting.auditionInstructions}</Text>
      </View>

      {/* Recruiter Info */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Posted By</Text>
        <Text style={styles.recruiterName}>{casting.recruiterName}</Text>
        <Text style={styles.recruiterCompany}>{casting.company}</Text>
      </View>

      {/* Apply Button */}
      {hasApplied ? (
        <View style={[styles.appliedButton, styles.buttonDisabled]}>
          <Text style={styles.appliedButtonText}>Already Applied</Text>
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.applyButton, isApplying && styles.buttonDisabled]}
          onPress={handleApply}
          disabled={isApplying}
        >
          <Text style={styles.applyButtonText}>
            {isApplying ? 'Submitting...' : 'Apply Now'}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.footer}>
        <Text style={styles.applicantsCount}>{casting.applicants} applicants</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  errorText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
  section: {
    padding: Spacing.xl,
  },
  roleTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  companyName: {
    fontSize: Typography.lg,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  categoryBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.primary,
  },
  card: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  infoLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginLeft: Spacing.sm,
    marginRight: Spacing.xs,
  },
  infoValue: {
    fontSize: Typography.sm,
    color: Colors.text,
  },
  deadline: {
    color: Colors.primary,
  },
  description: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  requirementSection: {
    marginBottom: Spacing.sm,
  },
  requirementLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  tagText: {
    fontSize: Typography.sm,
    color: Colors.text,
  },
  instructions: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  recruiterName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  recruiterCompany: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  applyButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  applyButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  appliedButton: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  appliedButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.textMuted,
  },
  footer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  applicantsCount: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
});
