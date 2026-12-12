import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { ApplicationStatus } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

const statusConfig: Record<ApplicationStatus, { label: string; color: string }> = {
  'applied': { label: 'Applied', color: Colors.info },
  'under-review': { label: 'Under Review', color: Colors.warning },
  'shortlisted': { label: 'Shortlisted', color: Colors.primary },
  'audition-invited': { label: 'Audition Invited', color: Colors.success },
  'selected': { label: 'Selected', color: Colors.success },
  'not-selected': { label: 'Not Selected', color: Colors.error },
};

export default function RecruiterApplicationsScreen() {
  const { user } = useAuth();
  const { castingCalls, applications } = useApp();

  const myCastingIds = castingCalls
    .filter(cc => cc.recruiterId === user?.id)
    .map(cc => cc.id);

  const myApplications = applications.filter(a => myCastingIds.includes(a.castingCallId));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>All Applications</Text>
        <Text style={styles.subtitle}>{myApplications.length} total applications</Text>
      </View>

      <ScrollView style={styles.content}>
        {myApplications.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No applications yet</Text>
            <Text style={styles.emptyText}>
              Applications will appear here when talent apply to your casting calls
            </Text>
          </View>
        ) : (
          myApplications.map(application => {
            const statusInfo = statusConfig[application.status];
            const casting = castingCalls.find(c => c.id === application.castingCallId);
            return (
              <TouchableOpacity
                key={application.id}
                style={styles.applicationCard}
                onPress={() => router.push(`/recruiter/applicants?castingId=${application.castingCallId}`)}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.talentName}>{application.talentName}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '20' }]}>
                    <Text style={[styles.statusText, { color: statusInfo.color }]}>
                      {statusInfo.label}
                    </Text>
                  </View>
                </View>
                <Text style={styles.castingTitle}>{application.castingCallTitle}</Text>
                <Text style={styles.castingProject}>{casting?.projectName}</Text>
                <Text style={styles.appliedDate}>
                  Applied: {new Date(application.appliedAt).toLocaleDateString()}
                </Text>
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
  header: {
    padding: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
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
  applicationCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  talentName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
  },
  castingTitle: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  castingProject: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  appliedDate: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginTop: Spacing.sm,
  },
});
