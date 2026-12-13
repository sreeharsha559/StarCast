import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Heart, MessageCircle, X } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { categoryLabels } from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterShortlistScreen() {
  const { user } = useAuth();
  const { talents, recruiters, toggleShortlist } = useApp();
  
  const currentRecruiter = user ? recruiters.find(r => r.id === user.id) : null;
  const shortlistedTalentIds = currentRecruiter?.shortlist || [];
  const shortlistedTalents = talents.filter(t => shortlistedTalentIds.includes(t.id));

  const handleRemove = async (talentId: string) => {
    if (!currentRecruiter) return;
    await toggleShortlist(currentRecruiter.id, talentId);
  };

  const handleContact = (talentId: string) => {
    router.push(`/recruiter/chat?participantId=${talentId}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shortlist</Text>
        <Text style={styles.headerCount}>{shortlistedTalents.length} performers</Text>
      </View>

      {shortlistedTalents.length === 0 ? (
        <View style={styles.emptyState}>
          <Heart size={48} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No shortlisted performers</Text>
          <Text style={styles.emptyText}>
            Save performers you're interested in to see them here
          </Text>
          <TouchableOpacity
            style={styles.discoverButton}
            onPress={() => router.push('/recruiter/discover')}
          >
            <Text style={styles.discoverButtonText}>Discover Talent</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView style={styles.content}>
          {shortlistedTalents.map(talent => (
            <View key={talent.id} style={styles.talentCard}>
              <TouchableOpacity
                style={styles.talentHeader}
                onPress={() => router.push(`/recruiter/talent-profile?id=${talent.id}`)}
              >
                <Image source={{ uri: talent.avatar }} style={styles.talentImage} />
                <View style={styles.talentInfo}>
                  <Text style={styles.talentName}>{talent.name}</Text>
                  <Text style={styles.talentCategory}>{categoryLabels[talent.category]}</Text>
                  <Text style={styles.talentLocation}>{talent.location}</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.skillsContainer}>
                {talent.skills.slice(0, 3).map((skill, index) => (
                  <View key={index} style={styles.skillChip}>
                    <Text style={styles.skillChipText}>{skill}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.removeButton]}
                  onPress={() => handleRemove(talent.id)}
                >
                  <X size={18} color={Colors.error} />
                  <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.contactButton]}
                  onPress={() => handleContact(talent.id)}
                >
                  <MessageCircle size={18} color={Colors.background} />
                  <Text style={styles.contactButtonText}>Contact</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  headerCount: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  emptyTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginTop: Spacing.md,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  discoverButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xl,
  },
  discoverButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
  },
  talentCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  talentHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  talentImage: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  talentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  talentName: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  talentCategory: {
    fontSize: Typography.sm,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  talentLocation: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.md,
  },
  skillChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  skillChipText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
  },
  removeButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  removeButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.error,
  },
  contactButton: {
    backgroundColor: Colors.primary,
  },
  contactButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
});
