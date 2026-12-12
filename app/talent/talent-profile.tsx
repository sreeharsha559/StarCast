import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MapPin, Award, Users, Eye, Play, Share2, X } from 'lucide-react-native';
import { useApp } from '../../context';
import { categoryLabels } from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentProfileViewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { talents } = useApp();

  const talent = talents.find(t => t.id === id);

  if (!talent) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Profile not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color={Colors.text} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Share2 size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image source={{ uri: talent.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{talent.name}</Text>
        <View style={styles.locationRow}>
          <MapPin size={16} color={Colors.textMuted} />
          <Text style={styles.location}>{talent.location}</Text>
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{categoryLabels[talent.category]}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Users size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{talent.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Eye size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{talent.profileViews}</Text>
            <Text style={styles.statLabel}>Views</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Play size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{talent.videos.length}</Text>
            <Text style={styles.statLabel}>Videos</Text>
          </View>
        </View>
      </View>

      {/* Bio */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.bio}>{talent.bio || 'No bio available'}</Text>
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          {talent.skills.map((skill, index) => (
            <View key={index} style={styles.skillChip}>
              <Text style={styles.skillChipText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Languages */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Languages</Text>
        <View style={styles.skillsContainer}>
          {talent.languages.map((language, index) => (
            <View key={index} style={styles.skillChip}>
              <Text style={styles.skillChipText}>{language}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Experience */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experience</Text>
        <Text style={styles.experience}>{talent.experience}</Text>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        {talent.achievements.length > 0 ? (
          talent.achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <Award size={16} color={Colors.primary} />
              <Text style={styles.achievementText}>{achievement}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No achievements listed</Text>
        )}
      </View>

      {/* Video Portfolio */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Video Portfolio</Text>
        {talent.videos.length > 0 ? (
          talent.videos.map(video => (
            <View key={video.id} style={styles.videoCard}>
              <View style={styles.videoThumbnail}>
                <Play size={32} color={Colors.primary} />
              </View>
              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle}>{video.title}</Text>
                <Text style={styles.videoDescription} numberOfLines={2}>
                  {video.description}
                </Text>
                <View style={styles.videoMeta}>
                  <Text style={styles.videoMetaText}>{video.views} views</Text>
                  <Text style={styles.videoMetaText}>{video.likes} likes</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Play size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No videos uploaded</Text>
          </View>
        )}
      </View>

      <View style={styles.footer} />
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
  profileCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.md,
  },
  name: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  location: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.lg,
  },
  categoryText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  section: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  bio: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  skillChipText: {
    fontSize: Typography.sm,
    color: Colors.text,
  },
  experience: {
    fontSize: Typography.md,
    color: Colors.text,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  achievementText: {
    fontSize: Typography.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  videoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  videoThumbnail: {
    width: 100,
    height: 70,
    backgroundColor: Colors.elevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoInfo: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'center',
  },
  videoTitle: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  videoDescription: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  videoMeta: {
    flexDirection: 'row',
  },
  videoMetaText: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginRight: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  footer: {
    height: 20,
  },
});
