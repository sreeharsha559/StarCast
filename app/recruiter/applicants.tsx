import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, User, CheckCircle, XCircle, Clock, MessageCircle, Send } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { ApplicationStatus } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

const statusConfig: Record<ApplicationStatus, { label: string; color: string; icon: any }> = {
  'applied': { label: 'Applied', color: Colors.info, icon: Clock },
  'under-review': { label: 'Under Review', color: Colors.warning, icon: Clock },
  'shortlisted': { label: 'Shortlisted', color: Colors.primary, icon: CheckCircle },
  'audition-invited': { label: 'Audition Invited', color: Colors.success, icon: Send },
  'selected': { label: 'Selected', color: Colors.success, icon: CheckCircle },
  'not-selected': { label: 'Not Selected', color: Colors.error, icon: XCircle },
};

export default function RecruiterApplicantsScreen() {
  const { castingId } = useLocalSearchParams<{ castingId: string }>();
  const { user } = useAuth();
  const { castingCalls, applications, talents, updateApplication } = useApp();

  const casting = castingCalls.find(c => c.id === castingId);
  const castingApplications = applications.filter(a => a.castingCallId === castingId);
  const [filter, setFilter] = useState<ApplicationStatus | 'all'>('all');

  const filteredApplications = filter === 'all' 
    ? castingApplications 
    : castingApplications.filter(a => a.status === filter);

  const handleStatusUpdate = async (applicationId: string, newStatus: ApplicationStatus) => {
    Alert.alert(
      'Update Status',
      `Change application status to ${statusConfig[newStatus].label}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Update', 
          onPress: async () => {
            await updateApplication(applicationId, newStatus);
            Alert.alert('Success', 'Application status updated');
          }
        }
      ]
    );
  };

  const handleContact = (talentId: string) => {
    router.push(`/recruiter/chat?participantId=${talentId}`);
  };

  if (!casting) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Casting call not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{casting.roleTitle}</Text>
          <Text style={styles.headerSubtitle}>{casting.projectName}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        <TouchableOpacity
          style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterChipText, filter === 'all' && styles.filterChipTextActive]}>
            All ({castingApplications.length})
          </Text>
        </TouchableOpacity>
        {(Object.keys(statusConfig) as ApplicationStatus[]).map(status => (
          <TouchableOpacity
            key={status}
            style={[styles.filterChip, filter === status && styles.filterChipActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterChipText, filter === status && styles.filterChipTextActive]}>
              {statusConfig[status].label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {filteredApplications.length === 0 ? (
          <View style={styles.emptyState}>
            <User size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No applications found</Text>
            <Text style={styles.emptyText}>
              {filter === 'all' ? 'No one has applied yet' : `No applications with status: ${statusConfig[filter]?.label}`}
            </Text>
          </View>
        ) : (
          filteredApplications.map(application => {
            const talent = talents.find(t => t.id === application.talentId);
            const statusInfo = statusConfig[application.status];

            return (
              <View key={application.id} style={styles.applicationCard}>
                <TouchableOpacity
                  style={styles.applicantHeader}
                  onPress={() => router.push(`/recruiter/talent-profile?id=${application.talentId}`)}
                >
                  <Image source={{ uri: application.talentAvatar || talent?.avatar }} style={styles.applicantAvatar} />
                  <View style={styles.applicantInfo}>
                    <Text style={styles.applicantName}>{application.talentName}</Text>
                    <Text style={styles.applicantCategory}>{talent?.category}</Text>
                    <Text style={styles.applicantLocation}>{talent?.location}</Text>
                  </View>
                </TouchableOpacity>

                <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '20' }]}>
                  {React.createElement(statusInfo.icon, { size: 16, color: statusInfo.color })}
                  <Text style={[styles.statusText, { color: statusInfo.color }]}>
                    {statusInfo.label}
                  </Text>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.contactButton}
                    onPress={() => handleContact(application.talentId)}
                  >
                    <MessageCircle size={16} color={Colors.background} />
                    <Text style={styles.contactButtonText}>Contact</Text>
                  </TouchableOpacity>
                  
                  {application.status === 'applied' && (
                    <>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.shortlistButton]}
                        onPress={() => handleStatusUpdate(application.id, 'shortlisted')}
                      >
                        <CheckCircle size={16} color={Colors.primary} />
                        <Text style={styles.statusButtonText}>Shortlist</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.rejectButton]}
                        onPress={() => handleStatusUpdate(application.id, 'not-selected')}
                      >
                        <XCircle size={16} color={Colors.error} />
                        <Text style={styles.statusButtonText}>Reject</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {application.status === 'shortlisted' && (
                    <>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.inviteButton]}
                        onPress={() => handleStatusUpdate(application.id, 'audition-invited')}
                      >
                        <Send size={16} color={Colors.background} />
                        <Text style={styles.statusButtonText}>Invite</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.rejectButton]}
                        onPress={() => handleStatusUpdate(application.id, 'not-selected')}
                      >
                        <XCircle size={16} color={Colors.error} />
                        <Text style={styles.statusButtonText}>Reject</Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {application.status === 'audition-invited' && (
                    <>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.selectButton]}
                        onPress={() => handleStatusUpdate(application.id, 'selected')}
                      >
                        <CheckCircle size={16} color={Colors.background} />
                        <Text style={styles.statusButtonText}>Select</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.statusButton, styles.rejectButton]}
                        onPress={() => handleStatusUpdate(application.id, 'not-selected')}
                      >
                        <XCircle size={16} color={Colors.error} />
                        <Text style={styles.statusButtonText}>Reject</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerCenter: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  errorText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
  filterScroll: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    backgroundColor: Colors.elevated,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  filterChipTextActive: {
    color: Colors.background,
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
  applicantHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  applicantAvatar: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  applicantInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  applicantName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  applicantCategory: {
    fontSize: Typography.sm,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  applicantLocation: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  statusText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    marginLeft: Spacing.xs,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  contactButtonText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  statusButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  statusButtonText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  shortlistButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  inviteButton: {
    backgroundColor: Colors.success,
  },
  selectButton: {
    backgroundColor: Colors.success,
  },
  rejectButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.error,
  },
});
