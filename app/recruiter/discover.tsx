import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Search, Filter, MapPin, Star, Heart, MessageCircle } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { categoryLabels, TalentCategory } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function RecruiterDiscoverScreen() {
  const { user } = useAuth();
  const { talents, recruiters, toggleShortlist } = useApp();
  
  const currentRecruiter = user ? recruiters.find(r => r.id === user.id) : null;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TalentCategory | 'all'>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  const locations = Array.from(new Set(talents.map(t => t.location.split(',')[0])));

  const filteredTalents = talents.filter(talent => {
    const matchesSearch = talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         talent.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         talent.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || talent.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || talent.location.includes(selectedLocation);
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const isShortlisted = (talentId: string) => {
    return currentRecruiter?.shortlist?.includes(talentId) || false;
  };

  const handleShortlist = async (talentId: string) => {
    if (!currentRecruiter) return;
    await toggleShortlist(currentRecruiter.id, talentId);
  };

  const handleContact = (talentId: string) => {
    router.push(`/recruiter/chat?participantId=${talentId}`);
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={20} color={Colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, skill, location..."
          placeholderTextColor={Colors.textDark}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <TouchableOpacity
          style={[styles.categoryChip, selectedCategory === 'all' && styles.categoryChipActive]}
          onPress={() => setSelectedCategory('all')}
        >
          <Text style={[styles.categoryChipText, selectedCategory === 'all' && styles.categoryChipTextActive]}>
            All Categories
          </Text>
        </TouchableOpacity>
        {(Object.keys(categoryLabels) as TalentCategory[]).map(category => (
          <TouchableOpacity
            key={category}
            style={[styles.categoryChip, selectedCategory === category && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[styles.categoryChipText, selectedCategory === category && styles.categoryChipTextActive]}>
              {categoryLabels[category]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Location Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <TouchableOpacity
          style={[styles.categoryChip, selectedLocation === 'all' && styles.categoryChipActive]}
          onPress={() => setSelectedLocation('all')}
        >
          <Text style={[styles.categoryChipText, selectedLocation === 'all' && styles.categoryChipTextActive]}>
            All Locations
          </Text>
        </TouchableOpacity>
        {locations.map(location => (
          <TouchableOpacity
            key={location}
            style={[styles.categoryChip, selectedLocation === location && styles.categoryChipActive]}
            onPress={() => setSelectedLocation(location)}
          >
            <Text style={[styles.categoryChipText, selectedLocation === location && styles.categoryChipTextActive]}>
              {location}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        <Text style={styles.resultsCount}>
          {filteredTalents.length} performers found
        </Text>

        {filteredTalents.map(talent => (
          <View key={talent.id} style={styles.talentCard}>
            <TouchableOpacity
              style={styles.talentHeader}
              onPress={() => router.push(`/recruiter/talent-profile?id=${talent.id}`)}
            >
              <Image source={{ uri: talent.avatar }} style={styles.talentImage} />
              <View style={styles.talentInfo}>
                <Text style={styles.talentName}>{talent.name}</Text>
                <View style={styles.talentMeta}>
                  <MapPin size={14} color={Colors.textMuted} />
                  <Text style={styles.talentLocation}>{talent.location}</Text>
                </View>
                <Text style={styles.talentCategory}>{categoryLabels[talent.category]}</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.skillsContainer}>
              {talent.skills.slice(0, 4).map((skill, index) => (
                <View key={index} style={styles.skillChip}>
                  <Text style={styles.skillChipText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.talentStats}>
              <Text style={styles.talentStat}>{talent.followers} followers</Text>
              <Text style={styles.talentStat}>{talent.videos.length} videos</Text>
              <Text style={styles.talentStat}>{talent.experience} experience</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, styles.shortlistButton]}
                onPress={() => handleShortlist(talent.id)}
              >
                <Heart 
                  size={18} 
                  color={isShortlisted(talent.id) ? Colors.primary : Colors.textMuted}
                  fill={isShortlisted(talent.id) ? Colors.primary : 'none'}
                />
                <Text style={styles.actionButtonText}>
                  {isShortlisted(talent.id) ? 'Shortlisted' : 'Shortlist'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.contactButton]}
                onPress={() => handleContact(talent.id)}
              >
                <MessageCircle size={18} color={Colors.background} />
                <Text style={styles.contactButtonText}>Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    margin: Spacing.xl,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.md,
    color: Colors.text,
    paddingVertical: Spacing.md,
  },
  filterButton: {
    padding: Spacing.sm,
  },
  categoryScroll: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  categoryChip: {
    backgroundColor: Colors.elevated,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  categoryChipTextActive: {
    color: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  resultsCount: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  talentCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  talentHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  talentImage: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  talentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  talentName: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  talentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  talentLocation: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  talentCategory: {
    fontSize: Typography.xs,
    color: Colors.primary,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.md,
  },
  skillChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  skillChipText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  talentStats: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  talentStat: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginRight: Spacing.lg,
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
  shortlistButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  contactButton: {
    backgroundColor: Colors.primary,
  },
  contactButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
});
