import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { router } from 'expo-router';
import { Settings, Edit, MapPin, Award, Users, Eye, LogOut, Mail, Phone } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentProfileScreen() {
  const { user, logout } = useAuth();
  const { talents, updateTalentProfile } = useApp();
  
  const currentUser = user ? talents.find(t => t.id === user.id) : null;
  const [isEditing, setIsEditing] = useState(false);
  const [editBio, setEditBio] = useState(currentUser?.bio || '');
  const [editSkills, setEditSkills] = useState(currentUser?.skills?.join(', ') || '');
  const [editLanguages, setEditLanguages] = useState(currentUser?.languages?.join(', ') || '');

  const handleSave = async () => {
    if (!currentUser) return;

    try {
      await updateTalentProfile(currentUser.id, {
        bio: editBio,
        skills: editSkills.split(',').map((s: string) => s.trim()).filter((s: string) => s),
        languages: editLanguages.split(',').map((l: string) => l.trim()).filter((l: string) => l),
      });
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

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

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>User not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity onPress={() => router.push('/talent/settings')}>
          <Settings size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{currentUser.name}</Text>
        <View style={styles.locationRow}>
          <MapPin size={16} color={Colors.textMuted} />
          <Text style={styles.location}>{currentUser.location}</Text>
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{currentUser.category}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Users size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{currentUser.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Eye size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{currentUser.profileViews}</Text>
            <Text style={styles.statLabel}>Views</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Award size={20} color={Colors.primary} />
            <Text style={styles.statValue}>{currentUser.videos.length}</Text>
            <Text style={styles.statLabel}>Videos</Text>
          </View>
        </View>
      </View>

      {/* Bio Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>About</Text>
          {!isEditing && (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Edit size={18} color={Colors.primary} />
            </TouchableOpacity>
          )}
        </View>
        {isEditing ? (
          <View>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={editBio}
              onChangeText={setEditBio}
              placeholder="Write your bio..."
              placeholderTextColor={Colors.textDark}
              multiline
              numberOfLines={4}
            />
            <View style={styles.editButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setIsEditing(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <Text style={styles.bio}>{currentUser.bio || 'No bio added yet'}</Text>
        )}
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={editSkills}
            onChangeText={setEditSkills}
            placeholder="Add skills (comma separated)"
            placeholderTextColor={Colors.textDark}
          />
        ) : (
          <View style={styles.skillsContainer}>
            {currentUser.skills.map((skill: string, index: number) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{skill}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Languages */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Languages</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={editLanguages}
            onChangeText={setEditLanguages}
            placeholder="Add languages (comma separated)"
            placeholderTextColor={Colors.textDark}
          />
        ) : (
          <View style={styles.skillsContainer}>
            {currentUser.languages.map((language: string, index: number) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{language}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Experience */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experience</Text>
        <Text style={styles.experience}>{currentUser.experience}</Text>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        {currentUser.achievements.length > 0 ? (
          currentUser.achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <Award size={16} color={Colors.primary} />
              <Text style={styles.achievementText}>{achievement}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No achievements yet</Text>
        )}
      </View>

      {/* Contact Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Preferences</Text>
        <View style={styles.preferenceItem}>
          <Mail size={18} color={Colors.textMuted} />
          <Text style={styles.preferenceText}>
            Show Email: {currentUser.contactPreferences.showEmail ? 'Visible' : 'Hidden'}
          </Text>
        </View>
        <View style={styles.preferenceItem}>
          <Phone size={18} color={Colors.textMuted} />
          <Text style={styles.preferenceText}>
            Allow Messages: {currentUser.contactPreferences.allowMessages ? 'Enabled' : 'Disabled'}
          </Text>
        </View>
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
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  location: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  categoryBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.lg,
  },
  categoryText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.primary,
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
  bio: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    lineHeight: Typography.relaxed,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  editButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: Spacing.md,
  },
  cancelButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.md,
  },
  cancelButtonText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  saveButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  skillChipText: {
    fontSize: Typography.sm,
    color: Colors.text,
  },
  experience: {
    fontSize: Typography.md,
    color: Colors.text,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  achievementText: {
    fontSize: Typography.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  preferenceText: {
    fontSize: Typography.sm,
    color: Colors.text,
    marginLeft: Spacing.sm,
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
