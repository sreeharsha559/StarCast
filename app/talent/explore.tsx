import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { Search, Filter, MapPin, Music, Mic, User, Smile } from 'lucide-react-native';
import { useApp } from '../../context';
import { categoryLabels, TalentCategory } from '../../data';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

const categoryIcons: Record<TalentCategory, any> = {
  actor: User,
  singer: Mic,
  dancer: Music,
  musician: Music,
  model: User,
  comedian: Smile,
  'voice-over': Mic,
  'content-creator': User,
};

export default function TalentExploreScreen() {
  const { talents, castingCalls } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TalentCategory | 'all'>('all');
  const [filterType, setFilterType] = useState<'talent' | 'casting'>('talent');

  const filteredTalents = talents.filter(talent => {
    const matchesSearch = talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         talent.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         talent.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || talent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredCastingCalls = castingCalls.filter(casting => {
    const matchesSearch = casting.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         casting.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         casting.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || casting.requiredCategory === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={20} color={Colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search performers, casting calls..."
          placeholderTextColor={Colors.textDark}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Filter Type Toggle */}
      <View style={styles.filterToggle}>
        <TouchableOpacity
          style={[styles.toggleButton, filterType === 'talent' && styles.toggleButtonActive]}
          onPress={() => setFilterType('talent')}
        >
          <Text style={[styles.toggleButtonText, filterType === 'talent' && styles.toggleButtonTextActive]}>
            Discover Talent
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, filterType === 'casting' && styles.toggleButtonActive]}
          onPress={() => setFilterType('casting')}
        >
          <Text style={[styles.toggleButtonText, filterType === 'casting' && styles.toggleButtonTextActive]}>
            Casting Calls
          </Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <TouchableOpacity
          style={[styles.categoryChip, selectedCategory === 'all' && styles.categoryChipActive]}
          onPress={() => setSelectedCategory('all')}
        >
          <Text style={[styles.categoryChipText, selectedCategory === 'all' && styles.categoryChipTextActive]}>
            All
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

      <ScrollView style={styles.content}>
        {filterType === 'talent' ? (
          <>
            <Text style={styles.resultsCount}>
              {filteredTalents.length} performers found
            </Text>
            {filteredTalents.map(talent => (
              <TouchableOpacity
                key={talent.id}
                style={styles.talentCard}
                onPress={() => router.push(`/talent/talent-profile?id=${talent.id}`)}
              >
                <Image source={{ uri: talent.avatar }} style={styles.talentImage} />
                <View style={styles.talentInfo}>
                  <Text style={styles.talentName}>{talent.name}</Text>
                  <View style={styles.talentMeta}>
                    <MapPin size={14} color={Colors.textMuted} />
                    <Text style={styles.talentLocation}>{talent.location}</Text>
                  </View>
                  <View style={styles.talentMeta}>
                    {React.createElement(categoryIcons[talent.category] || User, {
                      size: 14,
                      color: Colors.textMuted,
                    })}
                    <Text style={styles.talentCategory}>{categoryLabels[talent.category]}</Text>
                  </View>
                  <View style={styles.skillsContainer}>
                    {talent.skills.slice(0, 3).map((skill, index) => (
                      <View key={index} style={styles.skillChip}>
                        <Text style={styles.skillChipText}>{skill}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={styles.talentStats}>
                    <Text style={styles.talentStat}>{talent.followers} followers</Text>
                    <Text style={styles.talentStat}>{talent.videos.length} videos</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </>
        ) : (
          <>
            <Text style={styles.resultsCount}>
              {filteredCastingCalls.length} opportunities found
            </Text>
            {filteredCastingCalls.map(casting => (
              <TouchableOpacity
                key={casting.id}
                style={styles.castingCard}
                onPress={() => router.push(`/talent/casting-detail?id=${casting.id}`)}
              >
                <View style={styles.castingHeader}>
                  <View>
                    <Text style={styles.castingTitle}>{casting.roleTitle}</Text>
                    <Text style={styles.castingCompany}>{casting.company}</Text>
                  </View>
                  <View style={[styles.categoryBadge, { backgroundColor: Colors.primary }]}>
                    <Text style={styles.categoryBadgeText}>{categoryLabels[casting.requiredCategory]}</Text>
                  </View>
                </View>
                <Text style={styles.castingDescription} numberOfLines={2}>
                  {casting.description}
                </Text>
                <View style={styles.castingMeta}>
                  <View style={styles.metaItem}>
                    <MapPin size={14} color={Colors.textMuted} />
                    <Text style={styles.metaText}>{casting.location}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaText}>{casting.applicants} applicants</Text>
                  </View>
                </View>
                <View style={styles.castingFooter}>
                  <Text style={styles.deadlineText}>
                    Deadline: {new Date(casting.deadline).toLocaleDateString()}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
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
  filterToggle: {
    flexDirection: 'row',
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
  },
  toggleButtonActive: {
    backgroundColor: Colors.primary,
  },
  toggleButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.textMuted,
  },
  toggleButtonTextActive: {
    color: Colors.background,
  },
  categoryScroll: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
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
    flexDirection: 'row',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  talentImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  talentInfo: {
    flex: 1,
  },
  talentName: {
    fontSize: Typography.md,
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
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: Spacing.xs,
  },
  skillChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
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
    marginTop: Spacing.xs,
  },
  talentStat: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginRight: Spacing.md,
  },
  castingCard: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  castingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  castingTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.text,
  },
  castingCompany: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    color: Colors.background,
  },
  castingDescription: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  castingMeta: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  metaText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  castingFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
  },
  deadlineText: {
    fontSize: Typography.xs,
    color: Colors.primary,
  },
});
