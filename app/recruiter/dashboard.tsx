import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Users, FileText, Briefcase, CheckCircle, Clock, TrendingUp, Plus, Search, Bookmark } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterDashboardScreen() {
  const { user } = useAuth();
  const { recruiters, castingCalls, applications, talents } = useApp();

  const currentRecruiter = user ? recruiters.find(r => r.id === user.id) : null;
  const myCastingCalls = castingCalls.filter(cc => cc.recruiterId === user?.id);
  const myApplications = applications.filter(app => 
    myCastingCalls.some(cc => cc.id === app.castingCallId)
  );
  const shortlistedCount = currentRecruiter?.shortlist?.length || 0;
  const totalTalentDiscovered = talents.length;

  const pendingApplications = myApplications.filter(a => a.status === 'applied').length;
  const shortlistedApplications = myApplications.filter(a => a.status === 'shortlisted').length;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Welcome, {currentRecruiter?.name?.split(' ')[0] || 'Recruiter'}!
          </Text>
          <Text style={styles.subtitle}>{currentRecruiter?.company}</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/recruiter/profile')}>
          <Text style={styles.viewProfile}>View Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Verification Status */}
      {currentRecruiter?.verificationStatus === 'pending' && (
        <View style={[styles.statusCard, styles.pendingCard]}>
          <Clock size={20} color={Colors.warning} />
          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>Verification Pending</Text>
            <Text style={styles.statusText}>Your account is under review</Text>
          </View>
        </View>
      )}

      {currentRecruiter?.verificationStatus === 'verified' && (
        <View style={[styles.statusCard, styles.verifiedCard]}>
          <CheckCircle size={20} color={Colors.success} />
          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>Verified Account</Text>
            <Text style={styles.statusText}>Your account is verified</Text>
          </View>
        </View>
      )}

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Users size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{totalTalentDiscovered}</Text>
          <Text style={styles.statLabel}>Talent Pool</Text>
        </View>
        <View style={styles.statCard}>
          <Briefcase size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{myCastingCalls.length}</Text>
          <Text style={styles.statLabel}>Active Castings</Text>
        </View>
        <View style={styles.statCard}>
          <FileText size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{myApplications.length}</Text>
          <Text style={styles.statLabel}>Applications</Text>
        </View>
        <View style={styles.statCard}>
          <CheckCircle size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{shortlistedCount}</Text>
          <Text style={styles.statLabel}>Shortlisted</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/recruiter/post-casting')}
        >
          <Plus size={24} color={Colors.primary} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Post New Casting Call</Text>
            <Text style={styles.actionDescription}>Create a new opportunity</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/recruiter/discover')}
        >
          <Search size={24} color={Colors.primary} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Discover Talent</Text>
            <Text style={styles.actionDescription}>Browse performers</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/recruiter/shortlist')}
        >
          <Bookmark size={24} color={Colors.primary} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>View Shortlist</Text>
            <Text style={styles.actionDescription}>{shortlistedCount} saved performers</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Pending Reviews */}
      {pendingApplications > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Pending Reviews</Text>
            <TouchableOpacity onPress={() => router.push('/recruiter/applications')}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {myApplications.filter(a => a.status === 'applied').slice(0, 3).map(application => (
            <TouchableOpacity
              key={application.id}
              style={styles.applicationCard}
              onPress={() => router.push(`/recruiter/applicants?castingId=${application.castingCallId}`)}
            >
              <View style={styles.applicantInfo}>
                <Text style={styles.applicantName}>{application.talentName}</Text>
                <Text style={styles.applicantRole}>{application.castingCallTitle}</Text>
              </View>
              <Text style={styles.applicantStatus}>Applied</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Recent Casting Calls */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Casting Calls</Text>
          <TouchableOpacity onPress={() => router.push('/recruiter/post-casting')}>
            <Text style={styles.seeAll}>Manage</Text>
          </TouchableOpacity>
        </View>
        {myCastingCalls.length > 0 ? (
          myCastingCalls.slice(0, 3).map(casting => (
            <TouchableOpacity
              key={casting.id}
              style={styles.castingCard}
              onPress={() => router.push(`/recruiter/applicants?castingId=${casting.id}`)}
            >
              <Text style={styles.castingTitle}>{casting.roleTitle}</Text>
              <Text style={styles.castingProject}>{casting.projectName}</Text>
              <View style={styles.castingMeta}>
                <Text style={styles.castingApplicants}>{casting.applicants} applicants</Text>
                <Text style={styles.castingDeadline}>
                  {new Date(casting.deadline).toLocaleDateString()}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Briefcase size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No casting calls posted yet</Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push('/recruiter/post-casting')}
            >
              <Text style={styles.emptyButtonText}>Post First Casting Call</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Recommended Talent */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended Talent</Text>
          <TouchableOpacity onPress={() => router.push('/recruiter/discover')}>
            <Text style={styles.seeAll}>Explore</Text>
          </TouchableOpacity>
        </View>
        {talents.slice(0, 3).map(talent => (
          <TouchableOpacity
            key={talent.id}
            style={styles.talentCard}
            onPress={() => router.push(`/recruiter/talent-profile?id=${talent.id}`)}
          >
            <Text style={styles.talentName}>{talent.name}</Text>
            <Text style={styles.talentCategory}>{talent.category}</Text>
            <Text style={styles.talentLocation}>{talent.location}</Text>
          </TouchableOpacity>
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
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  viewProfile: {
    fontSize: Typography.sm,
    color: Colors.primary,
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  pendingCard: {
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  verifiedCard: {
    borderWidth: 1,
    borderColor: Colors.success,
  },
  statusContent: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  statusTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  statusText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  statCard: {
    width: '47%',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginRight: '3%',
    marginBottom: Spacing.lg,
  },
  statValue: {
    fontSize: Typography.xxl,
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
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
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
  actionCard: {
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  actionContent: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  actionTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  actionDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  applicationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  applicantInfo: {
    flex: 1,
  },
  applicantName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  applicantRole: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  applicantStatus: {
    fontSize: Typography.xs,
    color: Colors.info,
    backgroundColor: Colors.info + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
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
  castingDeadline: {
    fontSize: Typography.xs,
    color: Colors.primary,
  },
  emptyState: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  emptyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.md,
  },
  emptyButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  talentCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  talentName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  talentCategory: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  talentLocation: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginTop: Spacing.xs,
  },
});
