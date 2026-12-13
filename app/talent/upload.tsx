import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Video, Upload, X, Play } from 'lucide-react-native';
import { useAuth, useApp } from '../../context';
import { TalentCategory, Video as VideoType } from '../../data';
import { categoryLabels } from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants';

export default function TalentUploadScreen() {
  const { user } = useAuth();
  const { addVideo, talents } = useApp();
  
  const currentUser = user ? talents.find(t => t.id === user.id) : null;
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>('actor');
  const [skills, setSkills] = useState('');
  const [tags, setTags] = useState('');
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const pickVideo = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access your media library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'] as any,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setVideoUri(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (!videoUri) {
      Alert.alert('Error', 'Please select a video');
      return;
    }

    if (!title || !description) {
      Alert.alert('Error', 'Please fill in title and description');
      return;
    }

    if (!currentUser) {
      Alert.alert('Error', 'User not found');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      try {
        const newVideo: VideoType = {
          id: `video_${Date.now()}`,
          talentId: currentUser.id,
          title,
          description,
          category: category as TalentCategory,
          uri: videoUri,
          skills: skills.split(',').map(s => s.trim()).filter(s => s),
          tags: tags.split(',').map(t => t.trim()).filter(t => t),
          views: 0,
          likes: 0,
          uploadedAt: new Date().toISOString(),
        };

        await addVideo(newVideo);

        Alert.alert('Success', 'Video uploaded successfully!', [
          { text: 'OK', onPress: () => {
            setTitle('');
            setDescription('');
            setSkills('');
            setTags('');
            setVideoUri(null);
          }}
        ]);
      } catch (error) {
        Alert.alert('Error', 'Failed to upload video. Please try again.');
      }

      setIsLoading(false);
    }, 1500);
  };

  const clearVideo = () => {
    setVideoUri(null);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Upload Video</Text>
      <Text style={styles.subtitle}>Add to your portfolio</Text>

      {/* Video Selection */}
      <View style={styles.section}>
        <Text style={styles.label}>Video *</Text>
        {videoUri ? (
          <View style={styles.videoPreview}>
            <View style={styles.videoPlaceholder}>
              <Play size={48} color={Colors.primary} />
              <Text style={styles.videoPreviewText}>Video Selected</Text>
            </View>
            <TouchableOpacity style={styles.clearButton} onPress={clearVideo}>
              <X size={20} color={Colors.error} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.uploadButton} onPress={pickVideo}>
            <Upload size={32} color={Colors.primary} />
            <Text style={styles.uploadButtonText}>Select Video from Gallery</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Title */}
      <View style={styles.section}>
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter video title"
          placeholderTextColor={Colors.textDark}
          value={title}
          onChangeText={setTitle}
        />
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe your performance"
          placeholderTextColor={Colors.textDark}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Category */}
      <View style={styles.section}>
        <Text style={styles.label}>Category</Text>
        <TextInput
          style={styles.input}
          placeholder="actor, singer, dancer, musician, model, comedian, voice-over, content-creator"
          placeholderTextColor={Colors.textDark}
          value={category}
          onChangeText={setCategory}
        />
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.label}>Skills (comma separated)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Acting, Dancing, Singing"
          placeholderTextColor={Colors.textDark}
          value={skills}
          onChangeText={setSkills}
        />
      </View>

      {/* Tags */}
      <View style={styles.section}>
        <Text style={styles.label}>Tags (comma separated)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., drama, theatre, performance"
          placeholderTextColor={Colors.textDark}
          value={tags}
          onChangeText={setTags}
        />
      </View>

      {/* Upload Button */}
      <TouchableOpacity
        style={[styles.uploadActionButton, isLoading && styles.buttonDisabled]}
        onPress={handleUpload}
        disabled={isLoading}
      >
        <Text style={styles.uploadActionButtonText}>
          {isLoading ? 'Uploading...' : 'Upload Video'}
        </Text>
      </TouchableOpacity>

      {/* My Videos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Videos</Text>
        {currentUser?.videos && currentUser.videos.length > 0 ? (
          currentUser.videos.map(video => (
            <View key={video.id} style={styles.myVideoCard}>
              <View style={styles.myVideoInfo}>
                <Text style={styles.myVideoTitle}>{video.title}</Text>
                <Text style={styles.myVideoMeta}>
                  {video.views} views • {video.likes} likes
                </Text>
              </View>
              <TouchableOpacity style={styles.playButton}>
                <Play size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Video size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No videos uploaded yet</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.xl,
  },
  title: {
    fontSize: Typography.xxl,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textArea: {
    height: 100,
  },
  uploadButton: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  uploadButtonText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  videoPreview: {
    position: 'relative',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  videoPlaceholder: {
    aspectRatio: 16 / 9,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  videoPreviewText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.sm,
  },
  clearButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.round,
    padding: Spacing.sm,
  },
  uploadActionButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  uploadActionButtonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  sectionTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  myVideoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  myVideoInfo: {
    flex: 1,
  },
  myVideoTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  myVideoMeta: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  playButton: {
    padding: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.round,
  },
  emptyState: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
});
