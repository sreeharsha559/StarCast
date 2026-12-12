import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Bookmark, CheckCircle, Clock, XCircle, Calendar } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { ApplicationStatus } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

const statusConfig: Record<ApplicationStatus, { label: string; color: string; icon: any }> = {
  'applied': { label: 'Applied', color: Colors.info, icon: Clock },
  'under-review': { label: 'Under Review', color: Colors.warning, icon: Clock },
  'shortlisted': { label: 'Shortlisted', color: Colors.primary, icon: CheckCircle },
  'audition-invited': { label: 'Audition Invited', color: Colors.success, icon: Calendar },
  'selected': { label: 'Selected', color: Colors.success, icon: CheckCircle },
  'not-selected': { label: 'Not Selected', color: Colors.error, icon: XCircle },
};

export default function TalentAuditionsScreen() {
  const { user } = useAuth();
  const { castingCalls, applications, talents, toggleSavedCasting } = useApp();
  
  const currentUser = user ? talents.find(t => t.id === user.id) : null;
  const [filter, setFilter] = useState<'all' | 'saved' | 'applied'>('all');

  const userApplications = applications.filter(app => app.talentId === user?.id);
  const savedCastingIds = currentUser?.savedCastingCalls || [];
  const savedCastings = castingCalls.filter(cc => savedCastingIds.includes(cc.id));

  const displayCastings = filter === 'saved' 
    ? savedCastings 
    : filter === 'applied' 
      ? castingCalls.filter(cc => userApplications.some(app => app.castingCallId === cc.id))
      : castingCalls;

  return (
    <View style={styles.container}>
      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <TouchableOpacity
          style={[styles.tab, filter === 'all' && styles.tabActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.tabText, filter === 'all' && styles.tabTextActive]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, filter === 'saved' && styles.tabActive]}
          onPress={() => setFilter('saved')}
        >
          <Text style={[styles.tabText, filter === 'saved' && styles.tabTextActive]}>Saved</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, filter === 'applied' && styles.tabActive]}
          onPress={() => setFilter('applied')}
        >
          <Text style={[styles.tabText, filter === 'applied' && styles.tabTextActive]}>Applied</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {displayCastings.length === 0 ? (
          <View style={styles.emptyState}>
            <Calendar size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No casting calls found</Text>
            <Text style={styles.emptyText}>
              {filter === 'saved' ? 'Save casting calls to see them here' : 
               filter === 'applied' ? 'Apply to casting calls to track them here' :
               'No casting calls available at the moment'}
            </Text>
          </View>
        ) : (
          displayCastings.map(casting => {
            const application = userApplications.find(app => app.castingCallId === casting.id);
            const isSaved = savedCastingIds.includes(casting.id);
            const status = application?.status;
            const statusInfo = status ? statusConfig[status] : null;

            return (
              <TouchableOpacity
                key={casting.id}
                style={styles.castingCard}
                onPress={() => router.push(`/talent/casting-detail?id=${casting.id}`)}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.headerLeft}>
                    <Text style={styles.roleTitle}>{casting.roleTitle}</Text>
                    <Text style={styles.companyName}>{casting.company}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.bookmarkButton}
                    onPress={() => currentUser && toggleSavedCasting(currentUser.id, casting.id)}
                  >
                    <Bookmark 
                      size={20} 
                      color={isSaved ? Colors.primary : Colors.textMuted} 
                      fill={isSaved ? Colors.primary : 'none'}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.description} numberOfLines={2}>
                  {casting.description}
                </Text>

                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Location:</Text>
                    <Text style={styles.metaValue}>{casting.location}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Age:</Text>
                    <Text style={styles.metaValue}>{casting.ageRange}</Text>
                  </View>
                </View>

                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Experience:</Text>
                    <Text style={styles.metaValue}>{casting.experience}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Deadline:</Text>
                    <Text style={[styles.metaValue, styles.deadline]}>
                      {new Date(casting.deadline).toLocaleDateString()}
                    </Text>
                  </View>
                </View>

                {statusInfo && (
                  <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '20' }]}>
                    {React.createElement(statusInfo.icon, { size: 16, color: statusInfo.color })}
                    <Text style={[styles.statusText, { color: statusInfo.color }]}>
                      {statusInfo.label}
                    </Text>
                  </View>
                )}

                <View style={styles.footer}>
                  <Text style={styles.applicants}>{casting.applicants} applicants</Text>
                  {!application && (
                    <TouchableOpacity
                      style={styles.applyButton}
                      onPress={() => router.push(`/talent/casting-detail?id=${casting.id}`)}
                    >
                      <Text style={styles.applyButtonText}>Apply Now</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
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
    paddingHorizontal: Spacing.xl,
  },
  castingCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  roleTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  companyName: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  bookmarkButton: {
    padding: Spacing.sm,
  },
  description: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
    lineHeight: Typography.relaxed,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row',
  },
  metaLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginRight: Spacing.xs,
  },
  metaValue: {
    fontSize: Typography.xs,
    color: Colors.text,
  },
  deadline: {
    color: Colors.primary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.sm,
  },
  statusText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    marginLeft: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  applicants: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  applyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  applyButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
});
