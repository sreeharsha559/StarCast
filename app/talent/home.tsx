import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Bell, TrendingUp, Play, Users, CheckCircle } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentHomeScreen() {
  const { user } = useAuth();
  const { talents, castingCalls, notifications } = useApp();

  const currentUser = user ? talents.find(t => t.id === user.id) : null;
  const unreadNotifications = notifications.filter(n => n.userId === user?.id && !n.read).length;
  const featuredTalents = talents.slice(0, 3);
  const trendingCastingCalls = castingCalls.slice(0, 3);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hello, {currentUser?.name?.split(' ')[0] || 'Performer'}!
          </Text>
          <Text style={styles.subtitle}>Welcome to your stage</Text>
        </View>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => router.push('/talent/notifications')}
        >
          <Bell size={24} color={Colors.text} />
          {unreadNotifications > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{unreadNotifications}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Profile Completion */}
      {currentUser && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Profile Completion</Text>
            <Text style={styles.completionText}>75%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '75%' }]} />
          </View>
          <TouchableOpacity
            style={styles.completeButton}
            onPress={() => router.push('/talent/profile')}
          >
            <Text style={styles.completeButtonText}>Complete Profile</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Users size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{currentUser?.followers || 0}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statCard}>
          <TrendingUp size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{currentUser?.profileViews || 0}</Text>
          <Text style={styles.statLabel}>Profile Views</Text>
        </View>
        <View style={styles.statCard}>
          <Play size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{currentUser?.videos?.length || 0}</Text>
          <Text style={styles.statLabel}>Videos</Text>
        </View>
      </View>

      {/* Featured Performers */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Performers</Text>
          <TouchableOpacity onPress={() => router.push('/talent/explore')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {featuredTalents.map(talent => (
            <TouchableOpacity
              key={talent.id}
              style={styles.performerCard}
              onPress={() => router.push(`/talent/talent-profile?id=${talent.id}`)}
            >
              <Image source={{ uri: talent.avatar }} style={styles.performerImage} />
              <Text style={styles.performerName}>{talent.name}</Text>
              <Text style={styles.performerCategory}>{talent.category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Trending Casting Calls */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Opportunities</Text>
          <TouchableOpacity onPress={() => router.push('/talent/auditions')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {trendingCastingCalls.map(casting => (
          <TouchableOpacity
            key={casting.id}
            style={styles.castingCard}
            onPress={() => router.push(`/talent/casting-detail?id=${casting.id}`)}
          >
            <View style={styles.castingHeader}>
              <View>
                <Text style={styles.castingTitle}>{casting.roleTitle}</Text>
                <Text style={styles.castingCompany}>{casting.company}</Text>
              </View>
              <CheckCircle size={20} color={Colors.success} />
            </View>
            <Text style={styles.castingDescription} numberOfLines={2}>
              {casting.description}
            </Text>
            <View style={styles.castingFooter}>
              <Text style={styles.castingLocation}>{casting.location}</Text>
              <Text style={styles.castingDeadline}>
                Deadline: {new Date(casting.deadline).toLocaleDateString()}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {notifications.slice(0, 3).map(notification => (
          <View key={notification.id} style={styles.activityCard}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{notification.title}</Text>
              <Text style={styles.activityMessage}>{notification.message}</Text>
              <Text style={styles.activityTime}>
                {new Date(notification.timestamp).toLocaleDateString()}
              </Text>
            </View>
          </View>
        ))}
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
  greeting: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  notificationButton: {
    position: 'relative',
    padding: Spacing.sm,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    color: Colors.text,
  },
  card: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  completionText: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  completeButton: {
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  completeButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    minWidth: 100,
  },
  statValue: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  statLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  section: {
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  seeAll: {
    fontSize: Typography.sm,
    color: Colors.primary,
  },
  performerCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.md,
    width: 140,
    overflow: 'hidden',
  },
  performerImage: {
    width: '100%',
    height: 140,
  },
  performerName: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.text,
    padding: Spacing.sm,
    paddingTop: Spacing.md,
  },
  performerCategory: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  castingCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  castingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  castingTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  castingCompany: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  castingDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  castingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  castingLocation: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  castingDeadline: {
    fontSize: Typography.xs,
    color: Colors.primary,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginTop: 6,
    marginRight: Spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  activityMessage: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  activityTime: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginTop: Spacing.xs,
  },
});
