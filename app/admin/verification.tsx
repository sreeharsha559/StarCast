import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { ShieldCheck, ShieldAlert, X, Check, Briefcase } from 'lucide-react-native';
import { useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function AdminVerificationScreen() {
  const { recruiters } = useApp();
  const pendingRecruiters = recruiters.filter(r => r.verificationStatus === 'pending');

  const handleApprove = (recruiterId: string, recruiterName: string) => {
    Alert.alert(
      'Approve Recruiter',
      `Approve ${recruiterName} as a verified recruiter?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Approve', 
          onPress: () => {
            Alert.alert('Approved', `${recruiterName} has been verified (Demo)`);
          }
        }
      ]
    );
  };

  const handleReject = (recruiterId: string, recruiterName: string) => {
    Alert.alert(
      'Reject Recruiter',
      `Reject ${recruiterName}'s verification request?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reject', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Rejected', `${recruiterName}'s verification has been rejected (Demo)`);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Recruiter Verification</Text>
        <Text style={styles.subtitle}>
          {pendingRecruiters.length} pending requests
        </Text>
      </View>

      {pendingRecruiters.length === 0 ? (
        <View style={styles.emptyState}>
          <ShieldCheck size={48} color={Colors.success} />
          <Text style={styles.emptyTitle}>All Caught Up!</Text>
          <Text style={styles.emptyText}>
            No pending verification requests at the moment
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.content}>
          {pendingRecruiters.map(recruiter => (
            <View key={recruiter.id} style={styles.recruiterCard}>
              <Image source={{ uri: recruiter.avatar }} style={styles.recruiterAvatar} />
              <View style={styles.recruiterInfo}>
                <Text style={styles.recruiterName}>{recruiter.name}</Text>
                <Text style={styles.recruiterCompany}>{recruiter.company}</Text>
                <Text style={styles.recruiterRole}>{recruiter.professionalRole}</Text>
                <Text style={styles.recruiterEmail}>{recruiter.email}</Text>
                {recruiter.phone && (
                  <Text style={styles.recruiterPhone}>{recruiter.phone}</Text>
                )}
                <Text style={styles.recruiterLocation}>{recruiter.location}</Text>
                {recruiter.companyDescription && (
                  <Text style={styles.recruiterDescription} numberOfLines={2}>
                    {recruiter.companyDescription}
                  </Text>
                )}
              </View>
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.approveButton]}
                  onPress={() => handleApprove(recruiter.id, recruiter.name)}
                >
                  <Check size={18} color={Colors.background} />
                  <Text style={styles.approveButtonText}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.rejectButton]}
                  onPress={() => handleReject(recruiter.id, recruiter.name)}
                >
                  <X size={18} color={Colors.error} />
                  <Text style={styles.rejectButtonText}>Reject</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {/* Verified Recruiters Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Verified Recruiters</Text>
        {recruiters.filter(r => r.verificationStatus === 'verified').length > 0 ? (
          recruiters.filter(r => r.verificationStatus === 'verified').map(recruiter => (
            <View key={recruiter.id} style={styles.verifiedCard}>
              <Briefcase size={20} color={Colors.success} />
              <View style={styles.verifiedInfo}>
                <Text style={styles.verifiedName}>{recruiter.name}</Text>
                <Text style={styles.verifiedCompany}>{recruiter.company}</Text>
              </View>
              <ShieldCheck size={20} color={Colors.success} />
            </View>
          ))
        ) : (
          <Text style={styles.sectionEmptyText}>No verified recruiters yet</Text>
        )}
      </View>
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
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
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  recruiterCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  recruiterAvatar: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  recruiterInfo: {
    marginBottom: Spacing.md,
  },
  recruiterName: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  recruiterCompany: {
    fontSize: Typography.md,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  recruiterRole: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  recruiterEmail: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  recruiterPhone: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  recruiterLocation: {
    fontSize: Typography.sm,
    color: Colors.textDark,
    marginTop: Spacing.xs,
  },
  recruiterDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.sm,
    lineHeight: Typography.relaxed,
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
  approveButton: {
    backgroundColor: Colors.success,
  },
  approveButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  rejectButton: {
    backgroundColor: Colors.elevated,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  rejectButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.error,
  },
  section: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  verifiedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  verifiedInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  verifiedName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  verifiedCompany: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  sectionEmptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
});
