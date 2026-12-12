import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Users, Briefcase, FileText, ShieldCheck, AlertTriangle, LogOut } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function AdminDashboardScreen() {
  const { logout } = useAuth();
  const { talents, recruiters, castingCalls, applications } = useApp();

  const pendingVerifications = recruiters.filter(r => r.verificationStatus === 'pending').length;
  const totalUsers = talents.length + recruiters.length;
  const activeCastingCalls = castingCalls.length;
  const totalApplications = applications.length;

  const handleLogout = async () => {
    await logout();
    router.replace('/welcome');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <TouchableOpacity onPress={handleLogout}>
          <LogOut size={24} color={Colors.error} />
        </TouchableOpacity>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push('/admin/users')}
        >
          <Users size={32} color={Colors.primary} />
          <Text style={styles.statValue}>{totalUsers}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push('/admin/users')}
        >
          <Briefcase size={32} color={Colors.primary} />
          <Text style={styles.statValue}>{talents.length}</Text>
          <Text style={styles.statLabel}>Talent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push('/admin/users')}
        >
          <ShieldCheck size={32} color={Colors.primary} />
          <Text style={styles.statValue}>{recruiters.length}</Text>
          <Text style={styles.statLabel}>Recruiters</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push('/admin/verification')}
        >
          <AlertTriangle size={32} color={Colors.warning} />
          <Text style={styles.statValue}>{pendingVerifications}</Text>
          <Text style={styles.statLabel}>Pending Verifications</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push('/admin/moderation')}
        >
          <FileText size={32} color={Colors.primary} />
          <Text style={styles.statValue}>{activeCastingCalls}</Text>
          <Text style={styles.statLabel}>Active Castings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
        >
          <FileText size={32} color={Colors.primary} />
          <Text style={styles.statValue}>{totalApplications}</Text>
          <Text style={styles.statLabel}>Applications</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/admin/verification')}
        >
          <ShieldCheck size={24} color={Colors.warning} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Review Verifications</Text>
            <Text style={styles.actionDescription}>
              {pendingVerifications} recruiter(s) pending verification
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/admin/users')}
        >
          <Users size={24} color={Colors.primary} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Manage Users</Text>
            <Text style={styles.actionDescription}>
              View and manage all platform users
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push('/admin/moderation')}
        >
          <AlertTriangle size={24} color={Colors.error} />
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Content Moderation</Text>
            <Text style={styles.actionDescription}>
              Review reported content and accounts
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform Overview</Text>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Talent Distribution</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Actors:</Text>
            <Text style={styles.infoValue}>
              {talents.filter(t => t.category === 'actor').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Singers:</Text>
            <Text style={styles.infoValue}>
              {talents.filter(t => t.category === 'singer').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Dancers:</Text>
            <Text style={styles.infoValue}>
              {talents.filter(t => t.category === 'dancer').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Musicians:</Text>
            <Text style={styles.infoValue}>
              {talents.filter(t => t.category === 'musician').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Models:</Text>
            <Text style={styles.infoValue}>
              {talents.filter(t => t.category === 'model').length}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Recruiter Status</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Verified:</Text>
            <Text style={[styles.infoValue, { color: Colors.success }]}>
              {recruiters.filter(r => r.verificationStatus === 'verified').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Pending:</Text>
            <Text style={[styles.infoValue, { color: Colors.warning }]}>
              {recruiters.filter(r => r.verificationStatus === 'pending').length}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Rejected:</Text>
            <Text style={[styles.infoValue, { color: Colors.error }]}>
              {recruiters.filter(r => r.verificationStatus === 'rejected').length}
            </Text>
          </View>
        </View>
      </View>

      {/* Demo Notice */}
      <View style={styles.demoNotice}>
        <AlertTriangle size={20} color={Colors.warning} />
        <Text style={styles.demoNoticeText}>
          This is a demo admin panel. All actions are simulated and data is stored locally.
        </Text>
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
  title: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.text,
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
    fontSize: Typography.xxxl,
    fontWeight: Typography.bold,
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  statLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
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
  infoCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  infoTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  infoLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  infoValue: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  demoNotice: {
    flexDirection: 'row',
    backgroundColor: Colors.warning + '20',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  demoNoticeText: {
    fontSize: Typography.sm,
    color: Colors.warning,
    marginLeft: Spacing.md,
    flex: 1,
  },
});
