import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { Users, Briefcase, Filter, X, ShieldCheck, ShieldAlert } from 'lucide-react-native';
import { useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function AdminUsersScreen() {
  const { talents, recruiters } = useApp();
  const [filter, setFilter] = useState<'all' | 'talent' | 'recruiter'>('all');

  const filteredUsers = filter === 'all' 
    ? [...talents, ...recruiters]
    : filter === 'talent' 
      ? talents 
      : recruiters;

  const handleSuspend = (userId: string, userName: string) => {
    Alert.alert(
      'Suspend Account',
      `Are you sure you want to suspend ${userName}?`,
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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>User Management</Text>
        <Text style={styles.subtitle}>
          {talents.length + recruiters.length} total users
        </Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <TouchableOpacity
          style={[styles.tab, filter === 'all' && styles.tabActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.tabText, filter === 'all' && styles.tabTextActive]}>
            All ({talents.length + recruiters.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, filter === 'talent' && styles.tabActive]}
          onPress={() => setFilter('talent')}
        >
          <Users size={16} color={filter === 'talent' ? Colors.primary : Colors.textMuted} />
          <Text style={[styles.tabText, filter === 'talent' && styles.tabTextActive]}>
            Talent ({talents.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, filter === 'recruiter' && styles.tabActive]}
          onPress={() => setFilter('recruiter')}
        >
          <Briefcase size={16} color={filter === 'recruiter' ? Colors.primary : Colors.textMuted} />
          <Text style={[styles.tabText, filter === 'recruiter' && styles.tabTextActive]}>
            Recruiters ({recruiters.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {filteredUsers.map(user => {
          const isRecruiter = 'company' in user;
          return (
            <View key={user.id} style={styles.userCard}>
              <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <Text style={styles.userRole}>
                  {isRecruiter ? `Recruiter • ${user.company}` : `Talent • ${user.category}`}
                </Text>
                <Text style={styles.userLocation}>{user.location}</Text>
              </View>
              <TouchableOpacity
                style={styles.suspendButton}
                onPress={() => handleSuspend(user.id, user.name)}
              >
                <X size={16} color={Colors.error} />
                <Text style={styles.suspendButtonText}>Suspend</Text>
              </TouchableOpacity>
            </View>
          );
        })}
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
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    gap: Spacing.xs,
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.background,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  userCard: {
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  userEmail: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  userRole: {
    fontSize: Typography.xs,
    color: Colors.primary,
    marginTop: Spacing.xs,
  },
  userLocation: {
    fontSize: Typography.xs,
    color: Colors.textDark,
    marginTop: Spacing.xs,
  },
  suspendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.error + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  suspendButtonText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    color: Colors.error,
  },
});
