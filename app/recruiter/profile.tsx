import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { router } from 'expo-router';
import { Settings, MapPin, Building2, Briefcase, Mail, Phone, LogOut, Shield, ShieldCheck } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterProfileScreen() {
  const { user, logout } = useAuth();
  const { recruiters, castingCalls } = useApp();
  
  const currentRecruiter = user ? recruiters.find(r => r.id === user.id) : null;
  const myCastingCalls = castingCalls.filter(cc => cc.recruiterId === user?.id);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: async () => {
          await logout();
          router.replace('/welcome');
        }}
      ]
    );
  };

  if (!currentRecruiter) {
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
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={() => router.push('/recruiter/settings')}>
          <Settings size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image source={{ uri: currentRecruiter.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{currentRecruiter.name}</Text>
        <Text style={styles.company}>{currentRecruiter.company}</Text>
        <Text style={styles.role}>{currentRecruiter.professionalRole}</Text>

        {/* Verification Status */}
        <View style={[
          styles.verificationBadge,
          currentRecruiter.verificationStatus === 'verified' ? styles.verifiedBadge : styles.pendingBadge
        ]}>
          {currentRecruiter.verificationStatus === 'verified' ? (
            <>
              <ShieldCheck size={16} color={Colors.success} />
              <Text style={[styles.verificationText, { color: Colors.success }]}>Verified</Text>
            </>
          ) : (
            <>
              <Shield size={16} color={Colors.warning} />
              <Text style={[styles.verificationText, { color: Colors.warning }]}>Pending Verification</Text>
            </>
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Briefcase size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{myCastingCalls.length}</Text>
            <Text style={styles.statLabel}>Casting Calls</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Building2 size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{currentRecruiter.shortlist.length}</Text>
            <Text style={styles.statLabel}>Shortlisted</Text>
          </View>
        </View>
      </View>

      {/* Company Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Company Information</Text>
        <View style={styles.infoRow}>
          <Building2 size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Company:</Text>
          <Text style={styles.infoValue}>{currentRecruiter.company}</Text>
        </View>
        <View style={styles.infoRow}>
          <Briefcase size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Role:</Text>
          <Text style={styles.infoValue}>{currentRecruiter.professionalRole}</Text>
        </View>
        <View style={styles.infoRow}>
          <MapPin size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Location:</Text>
          <Text style={styles.infoValue}>{currentRecruiter.location}</Text>
        </View>
      </View>

      {/* Contact Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.infoRow}>
          <Mail size={18} color={Colors.textMuted} />
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>{currentRecruiter.email}</Text>
        </View>
        {currentRecruiter.phone && (
          <View style={styles.infoRow}>
            <Phone size={18} color={Colors.textMuted} />
            <Text style={styles.infoLabel}>Phone:</Text>
            <Text style={styles.infoValue}>{currentRecruiter.phone}</Text>
          </View>
        )}
      </View>

      {/* Company Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Company</Text>
        <Text style={styles.description}>
          {currentRecruiter.companyDescription || 'No company description provided'}
        </Text>
      </View>

      {/* Active Casting Calls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Casting Calls</Text>
        {myCastingCalls.length > 0 ? (
          myCastingCalls.slice(0, 3).map(casting => (
            <TouchableOpacity
              key={casting.id}
              style={styles.castingCard}
              onPress={() => router.push(`/recruiter/applicants?castingId=${casting.id}`)}
            >
              <Text style={styles.castingTitle}>{casting.roleTitle}</Text>
              <Text style={styles.castingProject}>{casting.projectName}</Text>
              <Text style={styles.castingApplicants}>{casting.applicants} applicants</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>No active casting calls</Text>
        )}
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={20} color={Colors.error} />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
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
  headerTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
    color: Colors.text,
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
  company: {
    fontSize: Typography.lg,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  role: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.lg,
  },
  verifiedBadge: {
    backgroundColor: Colors.success + '20',
  },
  pendingBadge: {
    backgroundColor: Colors.warning + '20',
  },
  verificationText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    marginLeft: Spacing.xs,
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  infoLabel: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginLeft: Spacing.sm,
    marginRight: Spacing.xs,
  },
  infoValue: {
    fontSize: Typography.sm,
    color: Colors.text,
  },
  description: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  castingCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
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
  castingApplicants: {
    fontSize: Typography.xs,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.elevated,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  logoutButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.error,
    marginLeft: Spacing.sm,
  },
});
