import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AlertTriangle, Video, User, Check, X, Trash2 } from 'lucide-react-native';
import { useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function AdminModerationScreen() {
  const { talents, castingCalls } = useApp();

  // Demo reported content
  const reportedVideos = [
    { id: 'v1', talentId: 't1', talentName: 'Priya Sharma', title: 'Dramatic Monologue', reason: 'Inappropriate content' },
    { id: 'v3', talentId: 't3', talentName: 'Ananya Patel', title: 'Bharatanatyam Recital', reason: 'Copyright issue' },
  ];

  const reportedAccounts = [
    { id: 't8', name: 'Arjun Singh', role: 'Comedian', reason: 'Multiple reports' },
  ];

  const handleRemoveVideo = (videoId: string, title: string) => {
    Alert.alert(
      'Remove Video',
      `Remove "${title}" from the platform?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Video Removed', 'The video has been removed (Demo)');
          }
        }
      ]
    );
  };

  const handleSuspendAccount = (userId: string, userName: string) => {
    Alert.alert(
      'Suspend Account',
      `Suspend ${userName}'s account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Suspend', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Suspended', `${userName} has been suspended (Demo)`);
          }
        }
      ]
    );
  };

  const handleDismissReport = (itemId: string, itemTitle: string) => {
    Alert.alert(
      'Dismiss Report',
      `Dismiss the report for "${itemTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Dismiss', 
          onPress: () => {
            Alert.alert('Report Dismissed', 'The report has been dismissed (Demo)');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Content Moderation</Text>
        <Text style={styles.subtitle}>
          {reportedVideos.length + reportedAccounts.length} pending reports
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Reported Videos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reported Videos</Text>
          {reportedVideos.length > 0 ? (
            reportedVideos.map(video => (
              <View key={video.id} style={styles.reportCard}>
                <View style={styles.reportIcon}>
                  <Video size={24} color={Colors.error} />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportTitle}>{video.title}</Text>
                  <Text style={styles.reportMeta}>By {video.talentName}</Text>
                  <Text style={styles.reportReason}>Reason: {video.reason}</Text>
                </View>
                <View style={styles.reportActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.dismissButton]}
                    onPress={() => handleDismissReport(video.id, video.title)}
                  >
                    <Check size={16} color={Colors.success} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.removeButton]}
                    onPress={() => handleRemoveVideo(video.id, video.title)}
                  >
                    <Trash2 size={16} color={Colors.background} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptySection}>
              <Video size={32} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No reported videos</Text>
            </View>
          )}
        </View>

        {/* Reported Accounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reported Accounts</Text>
          {reportedAccounts.length > 0 ? (
            reportedAccounts.map(account => (
              <View key={account.id} style={styles.reportCard}>
                <View style={styles.reportIcon}>
                  <User size={24} color={Colors.error} />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportTitle}>{account.name}</Text>
                  <Text style={styles.reportMeta}>{account.role}</Text>
                  <Text style={styles.reportReason}>Reason: {account.reason}</Text>
                </View>
                <View style={styles.reportActions}>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.dismissButton]}
                    onPress={() => handleDismissReport(account.id, account.name)}
                  >
                    <Check size={16} color={Colors.success} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.actionButton, styles.suspendButton]}
                    onPress={() => handleSuspendAccount(account.id, account.name)}
                  >
                    <X size={16} color={Colors.background} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptySection}>
              <User size={32} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No reported accounts</Text>
            </View>
          )}
        </View>

        {/* Platform Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Platform Statistics</Text>
          <View style={styles.statsCard}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Videos:</Text>
              <Text style={styles.statValue}>
                {talents.reduce((acc, t) => acc + t.videos.length, 0)}
              </Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Active Casting Calls:</Text>
              <Text style={styles.statValue}>{castingCalls.length}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Applications:</Text>
              <Text style={styles.statValue}>
                {castingCalls.reduce((acc, c) => acc + c.applicants, 0)}
              </Text>
            </View>
          </View>
        </View>

        {/* Demo Notice */}
        <View style={styles.demoNotice}>
          <AlertTriangle size={20} color={Colors.warning} />
          <Text style={styles.demoNoticeText}>
            This is a demo moderation panel. All reported content is simulated for demonstration purposes.
          </Text>
        </View>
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
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  reportCard: {
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  reportIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.error + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  reportMeta: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  reportReason: {
    fontSize: Typography.xs,
    color: Colors.error,
    marginTop: Spacing.xs,
  },
  reportActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dismissButton: {
    backgroundColor: Colors.success + '20',
  },
  removeButton: {
    backgroundColor: Colors.error,
  },
  suspendButton: {
    backgroundColor: Colors.error,
  },
  emptySection: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  statsCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  statLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  statValue: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  demoNotice: {
    flexDirection: 'row',
    backgroundColor: Colors.warning + '20',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
  },
  demoNoticeText: {
    fontSize: Typography.sm,
    color: Colors.warning,
    marginLeft: Spacing.md,
    flex: 1,
  },
});
